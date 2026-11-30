import { checkpoints, demoRoutes, helpDesk, routeKey, translations as t } from '../data/hospitalData.js'
import { containsPhrase, matchFollowUp, normalizeQuestion } from './followUpMatcher.js'

const urgent = [
  'emergency', 'urgent help', 'chest pain', 'heart attack', 'cannot breathe', 'can t breathe',
  'not breathing', 'trouble breathing', 'heavy bleeding', 'bleeding heavily', 'unconscious', 'fainted',
  'seene mein dard', 'saans nahi', 'behosh', 'साँस नहीं', 'सांस नहीं', 'बेहोश', 'सीने में दर्द',
  'इमरजेंसी', 'छाती में दर्द', 'છાતીમાં દુખાવો', 'શ્વાસ નથી', 'બેભાન', 'ઇમરજન્સી',
]
const clinical = [
  'should i take', 'can i take', 'which medicine', 'stop taking', 'stop my medicine', 'dose',
  'what medicine', 'how much medicine', 'side effects', 'can i eat', 'can i drink', 'fasting',
  'before my test', 'before a blood test', 'before the blood test', 'which doctor', 'what doctor',
  'what is wrong', 'diagnose', 'treatment', 'symptoms', 'i have a fever', 'fever', 'rash', 'pain',
  'dawa band', 'dawai band', 'kaunsi dawa', 'dawa loon', 'dawa lu', 'kha sakta', 'kha sakti',
  'khana kha', 'khali pet', 'kaunsa doctor', 'kaunse doctor', 'kaun sa doctor', 'kaun se doctor',
  'दवा बंद', 'कौन सी दवा', 'दवा ले', 'दवा लूँ', 'खा सकता', 'खा सकती', 'खाली पेट', 'कौन सा डॉक्टर',
  'किस डॉक्टर', 'इलाज', 'लक्षण', 'बुखार', 'दर्द', 'દવા બંધ', 'કઈ દવા', 'ખાઈ શકું', 'ખાલી પેટ',
  'કયા ડૉક્ટર', 'કયો ડૉક્ટર', 'સારવાર', 'લક્ષણ', 'તાવ', 'દુખાવો',
]
const hours = ['hour', 'hours', 'when', 'what time', 'open', 'close', 'kab', 'kitne baje', 'कब', 'कितने बजे', 'समय', 'ક્યારે', 'કેટલા વાગ્યે', 'સમય']
const floors = ['floor', 'block', 'wing', 'manzil', 'maal', 'मंजिल', 'मंज़िल', 'फ्लोर', 'मंज़िल पर', 'માળ', 'ફ્લોર']
const stepFree = ['step free', 'no stairs', 'cannot use stairs', 'can t use stairs', 'without stairs', 'wheelchair', 'seedhiyan nahi', 'सीढ़ियाँ नहीं', 'सीढ़ियां नहीं', 'बिना सीढ़ी', 'व्हीलचेयर', 'વ્હીલચેર', 'સીડી વગર', 'સીડી નથી']
const locationCheck = ['where am i', 'am i here', 'i am now at', 'i am now by', 'i am at', 'i m at', 'i ve reached', 'i have reached', 'i got to', 'main ab kahan', 'main kahan hoon', 'aa gaya', 'aa gayi', 'yahi counter', 'मैं अब कहाँ', 'मैं कहाँ', 'आ गया', 'आ गई', 'यही काउंटर', 'હું ક્યાં છું', 'હું પહોંચી', 'હું પહોંચ્યો', 'આ જ કાઉન્ટર']
const booking = ['book appointment', 'book an appointment', 'schedule an appointment', 'appointment book', 'अपॉइंटमेंट बुक', 'એપોઇન્ટમેન્ટ બુક']
const help = ['help desk', 'helpdesk', 'staff member', 'human help', 'मदद', 'सहायता', 'મદદ', 'હેલ્પ ડેસ્ક']
const afterConsultation = ['after seeing the doctor', 'i saw the doctor', 'doctor ko dikha diya', 'डॉक्टर को दिखा दिया', 'ડૉક્ટરને બતાવી દીધું']

export function interpretQuestion(question, directory, previous) {
  const normalized = normalizeQuestion(question)
  const has = (phrases) => phrases.some((phrase) => containsPhrase(normalized, phrase))
  if (has(urgent)) return { type: 'urgent' }
  if (has(clinical)) return { type: 'clinical' }
  if (has(locationCheck)) return { type: 'location' }
  if (has(booking)) return { type: 'booking' }
  if (has(help)) return { type: 'help' }
  if (has(afterConsultation)) return { type: 'process' }

  const followUp = matchFollowUp(question)
  const matches = directory.destinations.filter(({ aliases, name }) => has([...aliases, ...Object.values(name)]))
  const preferences = { stepFree: has(stepFree) }
  const type = preferences.stepFree ? 'route' : has(hours) ? 'hours' : has(floors) ? 'directory' : 'route'

  if (followUp === 'next' && matches.length) return { type: 'process' }
  if (matches.length > 1) return { type: 'clarify', choices: matches.map(({ id }) => id), choiceType: type, ...preferences }
  if (matches.length === 1) return { type, destination: matches[0].id, ...preferences }
  if (followUp === 'repeat' && previous) return previous
  if (followUp === 'next' && previous?.type === 'route') return { ...previous, type: 'next' }
  if ((followUp === 'directions' || preferences.stepFree) && previous?.destination) {
    return { ...previous, type: 'route', stepFree: preferences.stepFree || previous.stepFree }
  }
  if (has([...hours, ...stepFree]) || followUp === 'directions') {
    return { type: 'clarify', choices: directory.destinations.map(({ id }) => id), choiceType: type, ...preferences }
  }
  return { type: followUp === 'next' ? 'process' : 'unknown' }
}

function answer(id, title, text, language, options = {}) {
  const destination = title[language]
  const response = text[language]
  const { steps = [], ...rest } = options
  return {
    id,
    destination,
    response,
    steps: steps.map((step) => step[language]),
    spoken: [destination + (language === 'hi' ? '।' : '.'), response, ...steps.map((step) => step[language])].join(' '),
    ...rest,
  }
}

const unavailable = t('This demo route is unavailable. Ask nearby staff or visit the help desk by the main entrance.', 'यह डेमो रास्ता उपलब्ध नहीं है। पास के कर्मचारी से पूछें या मुख्य प्रवेश द्वार के पास सहायता डेस्क पर जाएँ।', 'આ ડેમો માર્ગ ઉપલબ્ધ નથી. નજીકના કર્મચારીને પૂછો અથવા મુખ્ય પ્રવેશદ્વાર પાસેના હેલ્પ ડેસ્ક પર જાઓ.')
const genericFallback = t('I don’t have confirmed information for that question. Ask nearby staff or visit the help desk by the main entrance.', 'इस सवाल की पुष्टि की हुई जानकारी मेरे पास नहीं है। पास के कर्मचारी से पूछें या मुख्य प्रवेश द्वार के पास सहायता डेस्क पर जाएँ।', 'આ પ્રશ્ન માટે મારી પાસે પુષ્ટિ કરેલી માહિતી નથી. નજીકના કર્મચારીને પૂછો અથવા મુખ્ય પ્રવેશદ્વાર પાસેના હેલ્પ ડેસ્ક પર જાઓ.')
const handoffs = {
  urgent: t('Alert nearby hospital staff immediately and ask for urgent help.', 'तुरंत पास के अस्पताल कर्मचारी को बताकर मदद माँगें।', 'તરત જ નજીકના હોસ્પિટલ કર્મચારીને જાણ કરો અને તાત્કાલિક મદદ માગો.'),
  clinical: t('Ask your clinical team or nearby hospital staff for guidance. For test instructions, contact the team that ordered the test.', 'अपनी चिकित्सा टीम या पास के अस्पताल कर्मचारी से पूछें। जाँच के निर्देश के लिए जाँच लिखने वाली टीम से संपर्क करें।', 'તમારી સારવાર ટીમ અથવા નજીકના હોસ્પિટલ કર્મચારીને પૂછો. તપાસની સૂચના માટે તપાસ લખનાર ટીમને પૂછો.'),
  booking: t('Ask the hospital help desk about booking. This guide only gives location and service information.', 'अपॉइंटमेंट के लिए सहायता डेस्क पर पूछें। यह गाइड जगह और सेवाओं की जानकारी देता है।', 'એપોઇન્ટમેન્ટ માટે હેલ્પ ડેસ્ક પર પૂછો. આ માર્ગદર્શિકા સ્થળ અને સેવાઓની માહિતી આપે છે.'),
  process: genericFallback,
  unknown: genericFallback,
  help: helpDesk.location,
}

export function getAnswer(request, { directory, checkpoint, confirmed, language }) {
  const { type } = request
  const makeAnswer = (id, title, text, options) => answer(id, title, text, language, options)
  const start = checkpoints.find(({ id }) => id === checkpoint)

  if (Object.hasOwn(handoffs, type)) {
    const title = type === 'urgent' ? t('Get help now', 'अभी मदद लें', 'હમણાં મદદ મેળવો') : helpDesk.name
    return makeAnswer(type, title, handoffs[type])
  }
  if (type === 'offline') {
    return makeAnswer(type, helpDesk.name, t(
      'Current routes are unavailable. Ask nearby staff or use the demo directory below.',
      'अभी रास्तों की पुष्टि नहीं हो सकी। पास के कर्मचारी से पूछें या नीचे डेमो सूची देखें।',
      'હાલના માર્ગોની પુષ્ટિ થઈ શકી નથી. નજીકના કર્મચારીને પૂછો અથવા નીચે ડેમો સૂચિ જુઓ.',
    ))
  }
  if (type === 'location') {
    return makeAnswer(type, t('Starting point', 'शुरुआती जगह', 'શરૂઆતનું સ્થળ'), start
      ? t(
        `Your last selected checkpoint was ${start.name.en}. If you’ve moved, choose or scan your current checkpoint.`,
        `आपकी पिछली चुनी हुई जगह ${start.name.hi} थी। अगर आप आगे बढ़ गए हैं, तो नई जगह चुनें या उसका क्यूआर कोड स्कैन करें।`,
        `તમે છેલ્લે ${start.name.gu} પસંદ કર્યું હતું. જો તમે આગળ ગયા હો તો હાલનું સ્થળ પસંદ કરો અથવા તેનો ક્યૂઆર કોડ સ્કેન કરો.`,
      )
      : t('Choose a starting point or scan a checkpoint QR code.', 'शुरुआती जगह चुनें या उसका क्यूआर कोड स्कैन करें।', 'શરૂઆતનું સ્થળ પસંદ કરો અથવા તેનો ક્યૂઆર કોડ સ્કેન કરો.'))
  }
  if (type === 'clarify') {
    return makeAnswer(type, t('Which destination?', 'कौन सी जगह?', 'કયું સ્થળ?'), t(
      'Choose the destination you mean.', 'वह जगह चुनें जहाँ आप जाना चाहते हैं।', 'તમારે જ્યાં જવું છે તે સ્થળ પસંદ કરો.',
    ), { choices: request.choices })
  }

  const destination = directory.destinations.find(({ id }) => id === request.destination)
  if (!destination) return makeAnswer('unknown', helpDesk.name, genericFallback)
  if (type === 'hours') {
    if (!destination.hours[language]) return makeAnswer('hours-unknown', destination.name, genericFallback)
    return makeAnswer(type, destination.name, destination.hours)
  }
  if (type === 'directory') return makeAnswer(type, destination.name, destination.location)

  if (!start || !confirmed) {
    return makeAnswer('confirm', destination.name, start
      ? t(
        `Are you still at ${start.name.en}? Confirm below or change your starting point.`,
        `क्या आप अभी भी ${start.name.hi} पर हैं? नीचे पुष्टि करें या जगह बदलें।`,
        `શું તમે હજુ ${start.name.gu} પર છો? નીચે ખાતરી કરો અથવા શરૂઆતનું સ્થળ બદલો.`,
      )
      : t('Choose a starting point to get directions.', 'रास्ता जानने के लिए शुरुआती जगह चुनें।', 'માર્ગ જાણવા માટે શરૂઆતનું સ્થળ પસંદ કરો.'))
  }
  const key = routeKey(checkpoint, destination.id)
  const route = demoRoutes[key]
  if (!route || directory.unavailableRoutes.includes(key)) {
    return makeAnswer('unavailable', destination.name, unavailable)
  }
  if (request.stepFree && !route.stepFree) {
    return makeAnswer('step-free-unknown', destination.name, t(
      'No step-free route is verified from this checkpoint. Ask nearby staff or visit the help desk by the main entrance.',
      'इस जगह से बिना सीढ़ी वाला रास्ता सत्यापित नहीं है। पास के कर्मचारी से पूछें या मुख्य प्रवेश द्वार के पास सहायता डेस्क पर जाएँ।',
      'આ સ્થળથી સીડી વગરનો માર્ગ ખરાઈ કરેલો નથી. નજીકના કર્મચારીને પૂછો અથવા મુખ્ય પ્રવેશદ્વાર પાસેના હેલ્પ ડેસ્ક પર જાઓ.',
    ))
  }
  if (type === 'next') return makeAnswer(type, destination.name, destination.next)
  const from = t(`Starting at ${start.name.en}.`, `शुरुआत: ${start.name.hi}।`, `શરૂઆત: ${start.name.gu}.`)
  const index = request.stepIndex || 0
  const steps = request.simple ? route.steps.slice(index, index + 1) : route.steps
  return makeAnswer('route', destination.name, from, {
    steps,
    stepNumber: index + 1,
    canSimplify: route.steps.length > 1 && !request.simple,
    hasNextStep: request.simple && index + 1 < route.steps.length,
  })
}
