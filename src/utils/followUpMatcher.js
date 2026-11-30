export function normalizeQuestion(text) {
  return text.toLowerCase().normalize('NFKC')
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ')
    .trim()
}

export function containsPhrase(normalized, phrase) {
  return ` ${normalized} `.includes(` ${normalizeQuestion(phrase)} `)
}

const followUpPatterns = [
  {
    type: 'repeat',
    phrases: [
      'mujhe samajh nahi aaya',
      'samajh nahi aaya',
      'मुझे समझ नहीं आया',
      'समझ नहीं आया',
      'dobara batao',
      'dobara bolo',
      'दोबारा बोलो',
      'ફરી કહો',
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
      'ત્યાં કેવી રીતે જવું',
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
      'હવે શું',
    ],
  },
]

export function matchFollowUp(question) {
  const normalized = normalizeQuestion(question)
  return followUpPatterns.find(({ phrases }) =>
    phrases.some((phrase) => containsPhrase(normalized, phrase)),
  )?.type || null
}
