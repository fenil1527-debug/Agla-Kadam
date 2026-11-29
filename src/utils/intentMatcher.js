import { fallbackAnswer, hospitalLocations } from '../data/hospitalData.js'

export function normalizeQuestion(text) {
  return text
    .toLocaleLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function getAnswer(question, language = 'en') {
  const normalizedQuestion = normalizeQuestion(question)
  const location = hospitalLocations.find(({ aliases }) =>
    aliases.some((alias) => normalizedQuestion.includes(normalizeQuestion(alias))),
  )
  const match = location || fallbackAnswer
  return {
    id: match.id,
    destination: match.destination[language] || match.destination.en,
    response: match.response[language] || match.response.en,
    destinationByLanguage: match.destination,
    responseByLanguage: match.response,
    spoken: {
      en: `${match.destination.en}. ${match.response.en}`,
      hi: `${match.destination.hi}। ${match.response.hi}`,
      gu: `${match.destination.gu}. ${match.response.gu}`,
    },
  }
}
