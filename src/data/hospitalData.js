export const demoHospitalDataNotice = 'All locations and directions in this file are DEMO DATA only.'

export const hospitalLocations = [
  {
    id: 'registration',
    aliases: ['registration', 'register', 'registration counter', 'रजिस्ट्रेशन', 'पंजीकरण', 'નોંધણી'],
    destination: { en: 'Registration counter', hi: 'पंजीकरण काउंटर', gu: 'નોંધણી કાઉન્ટર' },
    response: {
      en: 'It’s on the ground floor, beside the main entrance. Please register here first, then ask the counter team where to go next.',
      hi: 'यह भूतल पर, मुख्य प्रवेश द्वार के पास है। पहले यहाँ पंजीकरण करें, फिर काउंटर पर आगे की जानकारी लें।',
      gu: 'તે ભોંયતળિયે, મુખ્ય પ્રવેશદ્વારની બાજુમાં છે. પહેલાં અહીં નોંધણી કરો, પછી કાઉન્ટર પર આગળની માહિતી પૂછો.',
    },
    simpleResponse: {
      en: 'Registration is on the ground floor by the main entrance. Register there first, then ask the counter team where to go next.',
      hi: 'पंजीकरण मुख्य प्रवेश द्वार के पास भूतल पर है। पहले वहाँ पंजीकरण करें, फिर काउंटर पर आगे कहाँ जाना है पूछें।',
      gu: 'નોંધણી મુખ્ય પ્રવેશદ્વાર પાસે ભોંયતળિયે છે. પહેલાં ત્યાં નોંધણી કરો, પછી કાઉન્ટર પર આગળ ક્યાં જવું તે પૂછો.',
    },
    nextStep: {
      en: 'After registering, ask the counter team where to go next.',
      hi: 'पंजीकरण के बाद, काउंटर पर आगे कहाँ जाना है पूछें।',
      gu: 'નોંધણી કર્યા પછી, આગળ ક્યાં જવું તે કાઉન્ટર પર પૂછો.',
    },
  },
  {
    id: 'opd',
    aliases: ['opd', 'outpatient', 'doctor', 'consultation', 'डॉक्टर', 'ओपीडी', 'ડૉક્ટર', 'ઓપીડી'],
    destination: { en: 'OPD', hi: 'ओपीडी', gu: 'ઓપીડી' },
    response: {
      en: 'The OPD is on the first floor, past the central lift. Check your appointment slip for the room number.',
      hi: 'ओपीडी पहली मंज़िल पर, बीच की लिफ्ट के आगे है। कमरे के नंबर के लिए अपनी अपॉइंटमेंट पर्ची देखें।',
      gu: 'ઓપીડી પહેલા માળે, મધ્યની લિફ્ટની આગળ છે. રૂમ નંબર માટે તમારી એપોઇન્ટમેન્ટ સ્લિપ જુઓ.',
    },
    simpleResponse: {
      en: 'OPD is on the first floor past the central lift. Check your appointment slip for the room number.',
      hi: 'ओपीडी पहली मंज़िल पर बीच की लिफ्ट के आगे है। कमरे का नंबर अपनी अपॉइंटमेंट पर्ची पर देखें।',
      gu: 'ઓપીડી પહેલા માળે મધ્યની લિફ્ટની આગળ છે. રૂમ નંબર તમારી એપોઇન્ટમેન્ટ સ્લિપ પર જુઓ.',
    },
    nextStep: {
      en: 'Check your appointment slip for the room number.',
      hi: 'कमरे के नंबर के लिए अपनी अपॉइंटमेंट पर्ची देखें।',
      gu: 'રૂમ નંબર માટે તમારી એપોઇન્ટમેન્ટ સ્લિપ જુઓ.',
    },
  },
  {
    id: 'radiology',
    aliases: ['x-ray', 'x ray', 'xray', 'radiology', 'एक्स रे', 'એક્સ રે'],
    destination: { en: 'X-ray department', hi: 'एक्स-रे विभाग', gu: 'એક્સ-રે વિભાગ' },
    response: {
      en: 'It’s on the ground floor, in the diagnostic wing beside the main corridor. Please check in at the desk outside.',
      hi: 'यह भूतल पर, मुख्य गलियारे के पास डायग्नोस्टिक विंग में है। कृपया बाहर के डेस्क पर पहले रिपोर्ट करें।',
      gu: 'તે ભોંયતળિયે, મુખ્ય કોરિડોરની બાજુના ડાયગ્નોસ્ટિક વિંગમાં છે. કૃપા કરીને બહારના ડેસ્ક પર પહેલાં નોંધણી કરો.',
    },
    simpleResponse: {
      en: 'X-ray is on the ground floor in the diagnostic wing by the main corridor. Check in at the desk outside.',
      hi: 'एक्स-रे भूतल पर मुख्य गलियारे के पास डायग्नोस्टिक विंग में है। बाहर के डेस्क पर रिपोर्ट करें।',
      gu: 'એક્સ-રે ભોંયતળિયે મુખ્ય કોરિડોર પાસેના ડાયગ્નોસ્ટિક વિંગમાં છે. બહારના ડેસ્ક પર નોંધણી કરો.',
    },
    nextStep: {
      en: 'Check in at the desk outside.',
      hi: 'बाहर के डेस्क पर रिपोर्ट करें।',
      gu: 'બહારના ડેસ્ક પર નોંધણી કરો.',
    },
  },
  {
    id: 'laboratory',
    aliases: ['blood test', 'blood testing', 'blood test lab', 'laboratory', 'lab', 'pathology', 'खून की जांच', 'रक्त जांच', 'ब्लड टेस्ट', 'લોહીની તપાસ', 'બ્લડ ટેસ્ટ'],
    destination: { en: 'Blood testing laboratory', hi: 'रक्त जाँच प्रयोगशाला', gu: 'લોહીની તપાસની લેબોરેટરી' },
    response: {
      en: 'The laboratory is on the ground floor, next to the diagnostic wing. Bring your test form and check in at the lab desk.',
      hi: 'प्रयोगशाला भूतल पर, डायग्नोस्टिक विंग के पास है। अपना टेस्ट फॉर्म लेकर लैब डेस्क पर जाएँ।',
      gu: 'લેબોરેટરી ભોંયતળિયે, ડાયગ્નોસ્ટિક વિંગની બાજુમાં છે. તમારું ટેસ્ટ ફોર્મ લઈને લેબ ડેસ્ક પર જાઓ.',
    },
    simpleResponse: {
      en: 'The lab is on the ground floor next to the diagnostic wing. Take your test form to the lab desk to check in.',
      hi: 'लैब भूतल पर डायग्नोस्टिक विंग के पास है। अपना टेस्ट फॉर्म लेकर लैब डेस्क पर जाएँ।',
      gu: 'લેબોરેટરી ભોંયતળિયે ડાયગ્નોસ્ટિક વિંગની બાજુમાં છે. તમારું ટેસ્ટ ફોર્મ લઈને લેબ ડેસ્ક પર જાઓ.',
    },
    nextStep: {
      en: 'Bring your test form and check in at the lab desk.',
      hi: 'अपना टेस्ट फॉर्म लेकर लैब डेस्क पर जाएँ।',
      gu: 'તમારું ટેસ્ટ ફોર્મ લઈને લેબ ડેસ્ક પર જાઓ.',
    },
  },
  {
    id: 'billing',
    aliases: ['billing', 'bill', 'payment', 'pay', 'fees', 'बिलिंग', 'बिल', 'ચુકવણી', 'બિલિંગ'],
    destination: { en: 'Billing counter', hi: 'बिलिंग काउंटर', gu: 'બિલિંગ કાઉન્ટર' },
    response: {
      en: 'The billing counter is on the ground floor, across from the registration counter. Keep your visit slip handy.',
      hi: 'बिलिंग काउंटर भूतल पर, पंजीकरण काउंटर के सामने है। अपनी विज़िट पर्ची साथ रखें।',
      gu: 'બિલિંગ કાઉન્ટર ભોંયતળિયે, નોંધણી કાઉન્ટરની સામે છે. તમારી મુલાકાતની સ્લિપ સાથે રાખો.',
    },
    simpleResponse: {
      en: 'Billing is on the ground floor across from registration. Keep your visit slip with you.',
      hi: 'बिलिंग भूतल पर पंजीकरण के सामने है। अपनी विज़िट पर्ची साथ रखें।',
      gu: 'બિલિંગ ભોંયતળિયે નોંધણી કાઉન્ટરની સામે છે. તમારી મુલાકાતની સ્લિપ સાથે રાખો.',
    },
    nextStep: {
      en: 'Keep your visit slip handy.',
      hi: 'अपनी विज़िट पर्ची साथ रखें।',
      gu: 'તમારી મુલાકાતની સ્લિપ સાથે રાખો.',
    },
  },
  {
    id: 'pharmacy',
    aliases: ['pharmacy', 'medicine', 'medicines', 'chemist', 'दवा', 'फार्मेसी', 'દવા', 'ફાર્મસી'],
    destination: { en: 'Pharmacy', hi: 'फार्मेसी', gu: 'ફાર્મસી' },
    response: {
      en: 'The pharmacy is on the ground floor, near the main exit. Please bring your prescription to the counter.',
      hi: 'फार्मेसी भूतल पर, मुख्य निकास के पास है। कृपया अपना प्रिस्क्रिप्शन काउंटर पर दिखाएँ।',
      gu: 'ફાર્મસી ભોંયતળિયે, મુખ્ય બહાર નીકળવાના દરવાજા પાસે છે. કૃપા કરીને તમારું પ્રિસ્ક્રિપ્શન કાઉન્ટર પર બતાવો.',
    },
    simpleResponse: {
      en: 'Pharmacy is on the ground floor near the main exit. Take your prescription to the counter.',
      hi: 'फार्मेसी भूतल पर मुख्य निकास के पास है। अपना प्रिस्क्रिप्शन काउंटर पर दिखाएँ।',
      gu: 'ફાર્મસી ભોંયતળિયે મુખ્ય બહાર નીકળવાના દરવાજા પાસે છે. તમારું પ્રિસ્ક્રિપ્શન કાઉન્ટર પર બતાવો.',
    },
    nextStep: {
      en: 'Bring your prescription to the counter.',
      hi: 'अपना प्रिस्क्रिप्शन काउंटर पर दिखाएँ।',
      gu: 'તમારું પ્રિસ્ક્રિપ્શન કાઉન્ટર પર બતાવો.',
    },
  },
  {
    id: 'help-desk',
    aliases: ['help desk', 'helpdesk', 'help', 'assistance', 'staff', 'मदद', 'सहायता', 'હેલ્પ ડેસ્ક', 'મદદ'],
    destination: { en: 'Hospital help desk', hi: 'अस्पताल सहायता डेस्क', gu: 'હોસ્પિટલ હેલ્પ ડેસ્ક' },
    response: {
      en: 'The help desk is near the main entrance on the ground floor. The hospital team can guide you from there.',
      hi: 'सहायता डेस्क भूतल पर, मुख्य प्रवेश द्वार के पास है। वहाँ अस्पताल की टीम आपकी मदद कर सकती है।',
      gu: 'હેલ્પ ડેસ્ક ભોંયતળિયે, મુખ્ય પ્રવેશદ્વાર પાસે છે. ત્યાંથી હોસ્પિટલની ટીમ તમને માર્ગદર્શન આપી શકે છે.',
    },
    simpleResponse: {
      en: 'The help desk is near the main entrance on the ground floor. Staff can guide you there.',
      hi: 'सहायता डेस्क मुख्य प्रवेश द्वार के पास भूतल पर है। वहाँ कर्मचारी आपकी मदद करेंगे।',
      gu: 'હેલ્પ ડેસ્ક મુખ્ય પ્રવેશદ્વાર પાસે ભોંયતળિયે છે. ત્યાંના કર્મચારીઓ તમને માર્ગદર્શન આપશે.',
    },
  },
]

export const fallbackAnswer = {
  id: 'unknown',
  destination: {
    en: 'Let’s find someone who can help',
    hi: 'आइए, मदद के लिए किसी से पूछें',
    gu: 'ચાલો, મદદ માટે કોઈને પૂછીએ',
  },
  response: {
    en: "I can't confirm that location yet. Please visit the hospital help desk near the main entrance so staff can guide you.",
    hi: 'मैं अभी उस जगह की पुष्टि नहीं कर सकता। कृपया मुख्य प्रवेश द्वार के पास अस्पताल सहायता डेस्क पर जाएँ। वहाँ कर्मचारी आपकी मदद करेंगे।',
    gu: 'હું અત્યારે તે સ્થળની પુષ્ટિ કરી શકતો નથી. કૃપા કરીને મુખ્ય પ્રવેશદ્વાર પાસેના હેલ્પ ડેસ્ક પર જાઓ, ત્યાંના કર્મચારીઓ તમને માર્ગદર્શન આપશે.',
  },
}

export const followUpWithoutContext = {
  id: 'follow-up-without-context',
  destination: {
    en: 'Where would you like to go?',
    hi: 'आप कहाँ जाना चाहते हैं?',
    gu: 'તમારે ક્યાં જવું છે?',
  },
  response: {
    en: 'I do not have a previous destination to guide you from. Tell me where you need to go, or ask the hospital help desk near the main entrance.',
    hi: 'मेरे पास पहले की कोई मंज़िल नहीं है जिससे मैं आपको आगे बता सकूँ। बताइए आपको कहाँ जाना है, या मुख्य प्रवेश द्वार के पास सहायता डेस्क से पूछें।',
    gu: 'તમને આગળ માર્ગદર્શન આપવા માટે મારી પાસે અગાઉનું કોઈ સ્થળ નથી. તમારે ક્યાં જવું છે તે કહો, અથવા મુખ્ય પ્રવેશદ્વાર પાસેના હેલ્પ ડેસ્કને પૂછો.',
  },
}
