import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getAnswer } from './intentMatcher.js'
import { matchFollowUp, resolveFollowUp } from './followUpMatcher.js'

test('detects English, Hindi, and Hinglish follow-up phrases', () => {
  const cases = [
    ['what next', 'next'],
    ['next step', 'next'],
    ['then what', 'next'],
    ['uske baad kya', 'next'],
    ['फिर क्या', 'next'],
    ['phir kya', 'next'],
    ['ab kya', 'next'],
    ['aur uske baad?', 'next'],
    ['wahan kaise jana hai?', 'directions'],
    ['how do I get there?', 'directions'],
    ['mujhe samajh nahi aaya', 'repeat'],
    ['I did not understand', 'repeat'],
    ['dobara batao', 'repeat'],
    ['say it again', 'repeat'],
  ]

  for (const [question, expectedType] of cases) {
    assert.equal(matchFollowUp(question), expectedType, question)
  }
  assert.equal(matchFollowUp('Where is registration?'), null)
})

test('returns a verified next step from the previous registration intent', () => {
  const previousContext = {
    intentId: 'registration',
    currentStep: 0,
    lastResponseType: 'directions',
  }
  const result = resolveFollowUp('uske baad kya', previousContext, 'hi')

  assert.equal(result.answer.id, 'registration')
  assert.equal(result.answer.response, 'पंजीकरण के बाद, काउंटर पर आगे कहाँ जाना है पूछें।')
  assert.equal(result.context.intentId, 'registration')
  assert.equal(result.context.currentStep, 1)
  assert.equal(result.context.lastResponseType, 'nextStep')
  assert.ok(result.answer.spoken.hi.includes(result.answer.response))
})

test('asks for a destination or directs to the help desk without relevant context', () => {
  const result = resolveFollowUp('what next', null, 'en')

  assert.equal(result.answer.id, 'follow-up-without-context')
  assert.match(result.answer.response, /Tell me where you need to go/)
  assert.match(result.answer.response, /hospital help desk/)
  assert.equal(result.context, null)
})

test('repeats the previous answer using simpler verified wording', () => {
  const result = resolveFollowUp('Mujhe samajh nahi aaya', {
    intentId: 'radiology',
    currentStep: 0,
    lastResponseType: 'directions',
  }, 'en')

  assert.equal(result.answer.response, 'X-ray is on the ground floor in the diagnostic wing by the main corridor. Check in at the desk outside.')
  assert.equal(result.context.currentStep, 0)
})

test('uses the previous intent for a directions follow-up in the selected language', () => {
  const result = resolveFollowUp('Wahan kaise jana hai?', {
    intentId: 'radiology',
    currentStep: 0,
    lastResponseType: 'directions',
  }, 'gu')

  assert.equal(result.answer.id, 'radiology')
  assert.match(result.answer.response, /ભોંયતળિયે/)
  assert.equal(result.context.lastResponseType, 'directions')
})

test('repeats the last next-step answer and safely stops when no next step remains', () => {
  const afterRegistration = {
    intentId: 'registration',
    currentStep: 1,
    lastResponseType: 'nextStep',
  }
  const repeated = resolveFollowUp('dobara batao', afterRegistration, 'en')
  const next = resolveFollowUp('aur uske baad?', afterRegistration, 'en')
  const repeatedFallback = resolveFollowUp('repeat that', next.context, 'en')

  assert.equal(repeated.answer.response, 'After registering, ask the counter team where to go next.')
  assert.equal(next.answer.id, 'unknown')
  assert.match(next.answer.response, /help desk near the main entrance/)
  assert.equal(next.context.lastResponseType, 'fallback')
  assert.equal(repeatedFallback.answer.response, next.answer.response)
})

test('uses the safe help-desk fallback when the prior intent has no next-step data', () => {
  const result = resolveFollowUp('then what', {
    intentId: 'help-desk',
    currentStep: 0,
    lastResponseType: 'directions',
  }, 'gu')

  assert.equal(result.answer.id, 'unknown')
  assert.match(result.answer.response, /હેલ્પ ડેસ્ક/)
})

test('keeps ordinary intent matching unchanged', () => {
  assert.equal(getAnswer('Where is X-ray?', 'en').id, 'radiology')
  assert.equal(getAnswer('Blood test kahan hoga?', 'hi').id, 'laboratory')
  assert.equal(resolveFollowUp('Registration kaha hai?', null, 'en'), null)
})
