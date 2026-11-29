import { fallbackAnswer, followUpWithoutContext, hospitalLocations } from '../data/hospitalData.js'
import { normalizeQuestion } from './intentMatcher.js'

const followUpPatterns = [
  {
    type: 'repeat',
    phrases: [
      'mujhe samajh nahi aaya',
      'samajh nahi aaya',
      'मुझे समझ नहीं आया',
      'समझ नहीं आया',
      'dobara batao',
      'दोबारा बताओ',
      'फिर से बताओ',
      'i did not understand',
      'i didn t understand',
      'please repeat',
      'repeat that',
      'repeat the answer',
      'say it again',
      'explain again',
    ],
  },
  {
    type: 'directions',
    phrases: [
      'wahan kaise jana hai',
      'waha kaise jana hai',
      'wahaan kaise jaana hai',
      'wahan kaise pahuchna hai',
      'वहाँ कैसे जाना है',
      'वहां कैसे जाना है',
      'how do i get there',
      'how can i get there',
      'how to get there',
      'how do i go there',
      'how do i reach there',
      'directions to it',
    ],
  },
  {
    type: 'next',
    phrases: [
      'what next',
      'next step',
      'then what',
      'what should i do next',
      'what do i do now',
      'what now',
      'uske baad kya',
      'uske baad',
      'uske baad kya karna hai',
      'iske baad kya',
      'phir kya',
      'fir kya',
      'phir kya karna hai',
      'ab kya',
      'aur uske baad',
      'aage kya',
      'इसके बाद क्या',
      'फिर क्या',
      'अब क्या',
      'और उसके बाद',
      'आगे क्या',
    ],
  },
]

const languages = ['en', 'hi', 'gu']

function createAnswer(id, destinationByLanguage, responseByLanguage, language) {
  const selectedLanguage = destinationByLanguage[language] ? language : 'en'
  return {
    id,
    destination: destinationByLanguage[selectedLanguage],
    response: responseByLanguage[selectedLanguage],
    destinationByLanguage,
    responseByLanguage,
    spoken: Object.fromEntries(languages.map((key) => [
      key,
      `${destinationByLanguage[key]}${key === 'hi' ? '। ' : '. '}${responseByLanguage[key]}`,
    ])),
  }
}

function withoutContextAnswer(language) {
  return createAnswer(
    followUpWithoutContext.id,
    followUpWithoutContext.destination,
    followUpWithoutContext.response,
    language,
  )
}

export function matchFollowUp(question) {
  const normalized = normalizeQuestion(question)
  return followUpPatterns.find(({ phrases }) =>
    phrases.some((phrase) => normalized.includes(normalizeQuestion(phrase))),
  )?.type || null
}

export function resolveFollowUp(question, context, language = 'en') {
  const type = matchFollowUp(question)
  if (!type) return null

  if (!context?.intentId) {
    return { answer: withoutContextAnswer(language), context: null }
  }

  const location = hospitalLocations.find(({ id }) => id === context.intentId)
  if (!location) {
    return { answer: withoutContextAnswer(language), context: null }
  }

  const currentStep = Number.isInteger(context.currentStep) ? context.currentStep : 0
  const nextContext = {
    intentId: location.id,
    currentStep,
    lastResponseType: context.lastResponseType || 'directions',
  }
  if (nextContext.lastResponseType === 'fallback') {
    return {
      answer: createAnswer(fallbackAnswer.id, fallbackAnswer.destination, fallbackAnswer.response, language),
      context: nextContext,
    }
  }

  if (type === 'next') {
    if (currentStep > 0 || !location.nextStep) {
      nextContext.lastResponseType = 'fallback'
      return {
        answer: createAnswer(fallbackAnswer.id, fallbackAnswer.destination, fallbackAnswer.response, language),
        context: nextContext,
      }
    }

    nextContext.currentStep = 1
    nextContext.lastResponseType = 'nextStep'
    return {
      answer: createAnswer(location.id, location.destination, location.nextStep, language),
      context: nextContext,
    }
  }

  if (type === 'directions') {
    nextContext.lastResponseType = 'directions'
    return {
      answer: createAnswer(location.id, location.destination, location.simpleResponse || location.response, language),
      context: nextContext,
    }
  }

  const repeatResponse = nextContext.lastResponseType === 'nextStep' && location.nextStep
    ? location.nextStep
    : location.simpleResponse || location.response
  return {
    answer: createAnswer(location.id, location.destination, repeatResponse, language),
    context: nextContext,
  }
}
