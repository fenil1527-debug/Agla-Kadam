export const translations = (en, hi, gu) => ({ en, hi, gu })
const t = translations

const locations = [
  {
    id: 'registration',
    aliases: ['registration', 'register', 'रजिस्ट्रेशन', 'पंजीकरण', 'નોંધણી'],
    name: t('Registration counter', 'पंजीकरण काउंटर', 'નોંધણી કાઉન્ટર'),
    location: t('Ground floor, beside the main entrance.', 'भूतल पर, मुख्य प्रवेश द्वार के पास।', 'ભોંયતળિયે, મુખ્ય પ્રવેશદ્વાર પાસે.'),
    step: t('Follow the signs for the main entrance. The counter is beside the entrance.', 'मुख्य प्रवेश द्वार के संकेत देखें। काउंटर द्वार के पास है।', 'મુખ્ય પ્રવેશદ્વારનાં ચિહ્નો અનુસરો. કાઉન્ટર પ્રવેશદ્વાર પાસે છે.'),
    hours: t('Monday to Saturday, 8 am to 4 pm.', 'सोमवार से शनिवार, सुबह 8 से शाम 4 बजे तक।', 'સોમવારથી શનિવાર, સવારે 8થી સાંજે 4 વાગ્યા સુધી.'),
    next: t('After registering, ask the counter team where to go next.', 'पंजीकरण के बाद, काउंटर पर पूछें कि आगे कहाँ जाना है।', 'નોંધણી પછી કાઉન્ટર પર પૂછો કે આગળ ક્યાં જવું.'),
  },
  {
    id: 'opd',
    aliases: ['opd', 'outpatient', 'consultation', 'doctor', 'ओपीडी', 'डॉक्टर', 'ઓપીડી', 'ડૉક્ટર'],
    name: t('OPD', 'ओपीडी', 'ઓપીડી'),
    location: t('First floor, past the central lift.', 'पहली मंज़िल पर, बीच की लिफ़्ट के आगे।', 'પહેલા માળે, મધ્યની લિફ્ટની આગળ.'),
    step: t('Take the central lift to the first floor. Follow the OPD signs past the lift.', 'बीच की लिफ़्ट से पहली मंज़िल पर जाएँ। लिफ़्ट से आगे ओपीडी के संकेत देखें।', 'મધ્યની લિફ્ટથી પહેલા માળે જાઓ. લિફ્ટની આગળ ઓપીડીનાં ચિહ્નો અનુસરો.'),
    next: t('Check your appointment slip for the room number or ask the OPD desk.', 'कमरे का नंबर पर्ची पर देखें या ओपीडी डेस्क पर पूछें।', 'રૂમ નંબર તમારી સ્લિપમાં જુઓ અથવા ઓપીડી ડેસ્ક પર પૂછો.'),
  },
  {
    id: 'laboratory',
    aliases: ['sample collection', 'blood sample', 'blood test', 'blood testing', 'laboratory', 'lab', 'pathology', 'khoon ka sample', 'khun ka sample', 'khoon ka namuna', 'खून का सैंपल', 'खून का नमूना', 'खून की जांच', 'रक्त जांच', 'ब्लड टेस्ट', 'लैब', 'લોહીનો નમૂનો', 'લોહીની તપાસ', 'બ્લડ ટેસ્ટ', 'લેબ'],
    name: t('Sample collection lab', 'नमूना संग्रह लैब', 'નમૂના સંગ્રહ લેબ'),
    location: t('Ground floor, next to the diagnostic wing.', 'भूतल पर, जाँच विंग के पास।', 'ભોંયતળિયે, તપાસ વિભાગ પાસે.'),
    step: t('Follow the diagnostic wing signs. The sample collection desk is beside the wing entrance.', 'जाँच विंग के संकेत देखें। नमूना संग्रह डेस्क विंग के प्रवेश द्वार के पास है।', 'તપાસ વિભાગનાં ચિહ્નો અનુસરો. નમૂના સંગ્રહ ડેસ્ક વિભાગના પ્રવેશદ્વાર પાસે છે.'),
    next: t('Show your test form at the sample collection desk.', 'नमूना संग्रह डेस्क पर अपना जाँच फ़ॉर्म दिखाएँ।', 'નમૂના સંગ્રહ ડેસ્ક પર તમારું તપાસ ફોર્મ બતાવો.'),
  },
  {
    id: 'billing',
    aliases: ['billing', 'bill', 'payment', 'pay', 'fees', 'बिलिंग', 'बिल', 'ચુકવણી', 'બિલિંગ'],
    name: t('Billing counter', 'बिलिंग काउंटर', 'બિલિંગ કાઉન્ટર'),
    location: t('Ground floor, across from registration.', 'भूतल पर, पंजीकरण काउंटर के सामने।', 'ભોંયતળિયે, નોંધણી કાઉન્ટરની સામે.'),
    step: t('Follow the registration signs. Billing is across from the registration counter.', 'पंजीकरण के संकेत देखें। बिलिंग पंजीकरण काउंटर के सामने है।', 'નોંધણીનાં ચિહ્નો અનુસરો. બિલિંગ નોંધણી કાઉન્ટરની સામે છે.'),
    hours: t('Monday to Saturday, 8 am to 5 pm.', 'सोमवार से शनिवार, सुबह 8 से शाम 5 बजे तक।', 'સોમવારથી શનિવાર, સવારે 8થી સાંજે 5 વાગ્યા સુધી.'),
    next: t('Keep your visit slip ready for the billing counter.', 'बिलिंग काउंटर के लिए अपनी पर्ची तैयार रखें।', 'બિલિંગ કાઉન્ટર માટે તમારી સ્લિપ તૈયાર રાખો.'),
  },
  {
    id: 'radiology',
    aliases: ['x ray', 'xray', 'radiology', 'एक्स रे', 'એક્સ રે'],
    name: t('X-ray department', 'एक्स-रे विभाग', 'એક્સ-રે વિભાગ'),
    location: t('Ground floor, inside the diagnostic wing.', 'भूतल पर, जाँच विंग के अंदर।', 'ભોંયતળિયે, તપાસ વિભાગની અંદર.'),
    step: t('Enter the diagnostic wing and follow the X-ray signs to the check-in desk.', 'जाँच विंग में जाएँ और एक्स-रे के संकेत देखकर डेस्क तक पहुँचें।', 'તપાસ વિભાગમાં જાઓ અને એક્સ-રેનાં ચિહ્નો અનુસરીને ડેસ્ક સુધી પહોંચો.'),
    next: t('Check in at the X-ray desk.', 'एक्स-रे डेस्क पर अपना नाम दर्ज कराएँ।', 'એક્સ-રે ડેસ્ક પર નોંધણી કરાવો.'),
  },
]

export const helpDesk = {
  name: t('Hospital help desk', 'अस्पताल सहायता डेस्क', 'હોસ્પિટલ હેલ્પ ડેસ્ક'),
  location: t(
    'The help desk is on the ground floor, beside the main entrance.',
    'सहायता डेस्क भूतल पर मुख्य प्रवेश द्वार के पास है।',
    'હેલ્પ ડેસ્ક ભોંયતળિયે મુખ્ય પ્રવેશદ્વાર પાસે છે.',
  ),
}

export const checkpoints = [
  {
    id: 'entrance',
    name: t('Main entrance', 'मुख्य प्रवेश द्वार', 'મુખ્ય પ્રવેશદ્વાર'),
    approach: t('From the entrance, follow the main corridor to the central lift lobby.', 'प्रवेश द्वार से मुख्य गलियारे से होकर बीच की लिफ़्ट की लॉबी तक जाएँ।', 'પ્રવેશદ્વારથી મુખ્ય કોરિડોર થઈને મધ્યની લિફ્ટની લોબી સુધી જાઓ.'),
  },
  {
    id: 'registration',
    name: locations[0].name,
    approach: t('From registration, follow the signs for the central lift lobby.', 'पंजीकरण से बीच की लिफ़्ट की लॉबी के संकेत देखें।', 'નોંધણીથી મધ્યની લિફ્ટની લોબીનાં ચિહ્નો અનુસરો.'),
  },
  {
    id: 'lift-lobby',
    name: t('Ground-floor lift lobby', 'भूतल पर लिफ़्ट की लॉबी', 'ભોંયતળિયે લિફ્ટની લોબી'),
  },
  {
    id: 'billing',
    name: locations[3].name,
    approach: t('From billing, follow the main corridor to the central lift lobby.', 'बिलिंग से मुख्य गलियारे से होकर बीच की लिफ़्ट की लॉबी तक जाएँ।', 'બિલિંગથી મુખ્ય કોરિડોર થઈને મધ્યની લિફ્ટની લોબી સુધી જાઓ.'),
  },
]

const alreadyThere = t('You are at this destination.', 'आप इसी जगह पर हैं।', 'તમે આ સ્થળે જ છો.')
const directSteps = {
  'entrance:registration': t('Find the registration counter beside the entrance on this floor.', 'इसी मंज़िल पर प्रवेश द्वार के पास पंजीकरण काउंटर है।', 'આ જ માળે પ્રવેશદ્વાર પાસે નોંધણી કાઉન્ટર છે.'),
  'entrance:billing': t('Find registration beside the entrance. Billing is across from it.', 'प्रवेश द्वार के पास पंजीकरण काउंटर देखें। बिलिंग उसके सामने है।', 'પ્રવેશદ્વાર પાસે નોંધણી કાઉન્ટર જુઓ. બિલિંગ તેની સામે છે.'),
  'registration:billing': t('Cross the lobby to the billing counter opposite registration.', 'लॉबी पार करके पंजीकरण के सामने बिलिंग काउंटर तक जाएँ।', 'લોબી પાર કરીને નોંધણીની સામે બિલિંગ કાઉન્ટર સુધી જાઓ.'),
  'billing:registration': t('Cross the lobby to the registration counter opposite billing.', 'लॉबी पार करके बिलिंग के सामने पंजीकरण काउंटर तक जाएँ।', 'લોબી પાર કરીને બિલિંગની સામે નોંધણી કાઉન્ટર સુધી જાઓ.'),
}

export const routeKey = (checkpoint, destination) => `${checkpoint}:${destination}`

export const demoRoutes = Object.fromEntries(checkpoints.flatMap((checkpoint) =>
  locations.map((destination) => {
    const id = routeKey(checkpoint.id, destination.id)
    const direct = checkpoint.id === destination.id ? alreadyThere : directSteps[id]
    return [id, {
      steps: direct ? [direct] : [checkpoint.approach, destination.step].filter(Boolean),
      stepFree: destination.id !== 'radiology',
    }]
  }),
))

export const demoDirectory = {
  version: 0,
  destinations: locations.map(({ id, aliases, name, location, hours, next }) => ({
    id, aliases, name, location, hours: hours ?? t('', '', ''), next,
  })),
  unavailableRoutes: [],
  notice: t('', '', ''),
  verification: { owner: 'Agla-Kadam demo team', verifier: 'Agla-Kadam demo team', date: '2026-11-30' },
}
