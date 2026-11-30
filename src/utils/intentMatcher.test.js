import assert from 'node:assert/strict'
import { test } from 'node:test'
import { demoDirectory } from '../data/hospitalData.js'
import { matchFollowUp } from './followUpMatcher.js'
import { getAnswer, interpretQuestion } from './intentMatcher.js'

function ask(question, settings = {}) {
  const options = { directory: demoDirectory, checkpoint: 'entrance', confirmed: true, language: 'en', ...settings }
  return getAnswer(interpretQuestion(question, options.directory, options.previous), options)
}

test('detects English, Hindi, Hinglish, and Gujarati follow-ups', () => {
  for (const [question, type] of [
    ['what next', 'next'], ['फिर क्या', 'next'], ['uske baad kya', 'next'], ['હવે શું', 'next'],
    ['wahan kaise jana hai?', 'directions'], ['how do I get there?', 'directions'],
    ['mujhe samajh nahi aaya', 'repeat'], ['दोबारा बोलो', 'repeat'], ['ફરી કહો', 'repeat'],
  ]) assert.equal(matchFollowUp(question), type, question)
  assert.equal(matchFollowUp('Where is registration?'), null)
})

test('matches everyday aliases with script-specific characters and whole words', () => {
  for (const [question, language] of [
    ['Khoon ka sample dene wali jagah?', 'en'],
    ['खून का सैंपल कहाँ देना है?', 'hi'],
    ['લોહીનો નમૂનો ક્યાં આપવો?', 'gu'],
  ]) {
    const result = ask(question, { language })
    assert.equal(result.id, 'route')
    assert.equal(result.destination, demoDirectory.destinations.find(({ id }) => id === 'laboratory').name[language])
  }
  assert.equal(ask('Where is the collaboration room?').id, 'unknown')
})

test('resolves the same destination differently from confirmed checkpoints', () => {
  assert.equal(ask('Registration kahan hai?', { checkpoint: '' }).id, 'confirm')
  assert.match(ask('Registration kahan hai?', { confirmed: false }).response, /still at Main entrance/)
  const entrance = ask('Registration kahan hai?')
  const billing = ask('Registration kahan hai?', { checkpoint: 'billing' })
  assert.match(entrance.steps[0], /beside the entrance/)
  assert.match(billing.steps[0], /opposite billing/)
  assert.match(ask('Main lift ke paas aa gaya. Ab?', { checkpoint: 'billing' }).response, /last selected checkpoint was Billing counter/)
})

test('asks for clarification instead of choosing the first match', () => {
  assert.deepEqual(ask('Where are registration and billing?').choices, ['registration', 'billing'])
  assert.equal(ask('Counter kab khulta hai?').id, 'clarify')
})

test('uses directory and hours records without requiring a checkpoint', () => {
  assert.match(ask('Sample collection kis floor par hai?', { checkpoint: '' }).response, /Ground floor/)
  assert.match(ask('When does billing open?', { checkpoint: '' }).response, /8 am to 5 pm/)
  assert.equal(ask('When does the lab open?', { checkpoint: '' }).id, 'hours-unknown')
})

test('refers medical and urgent questions to staff before routing or follow-ups', () => {
  for (const question of [
    'Blood test se pehle kha sakta hoon?', 'Test se pehle dawa band karun?', 'Mujhe kaunsa doctor chahiye?',
    'ब्लड टेस्ट से पहले दवा बंद करूँ?', 'લેબમાં જવા પહેલાં ખાઈ શકું?',
  ]) {
    const result = ask(question)
    assert.equal(result.id, 'clinical', question)
    assert.equal(result.steps.length, 0)
    assert.match(result.response, /clinical team/)
  }
  const urgent = ask('I have chest pain. Where is the lab?')
  assert.equal(urgent.id, 'urgent')
  assert.match(urgent.response, /immediately/)
  assert.equal(urgent.steps.length, 0)
  assert.equal(ask('Appointment book kar do.').id, 'booking')
})

test('only gives step-free directions for marked routes and honors route closures', () => {
  assert.match(ask('I cannot use stairs. Where is the OPD?').steps.at(-1), /lift to the first floor/)
  assert.equal(ask('Can I get to X-ray without stairs?').id, 'step-free-unknown')

  const directory = { ...demoDirectory, unavailableRoutes: ['entrance:billing'] }
  assert.equal(ask('Where is billing?', { directory }).id, 'unavailable')
  assert.equal(ask('Where is billing?', { directory, checkpoint: 'registration' }).id, 'route')
})

test('repeats or advances only approved prior directions and service instructions', () => {
  const previous = interpretQuestion('How do I get to registration?', demoDirectory)
  assert.equal(ask('Dobara bolo.', { previous }).id, 'route')
  const next = ask('What next?', { previous, language: 'hi' })
  assert.equal(next.id, 'next')
  assert.match(next.response, /काउंटर/)
  assert.equal(ask('What next?', { previous: { ...previous, type: 'next' } }).id, 'process')
  assert.equal(ask('Doctor ko dikha diya. Ab kya karun?', { previous }).id, 'process')
})
