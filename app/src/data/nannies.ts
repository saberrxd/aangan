// Sample nannies for the prototype build. Every name, number and date is made up.
import type { Txt } from '@/lib/places';

export type Check = [kind: 'id' | 'police' | 'aid' | 'ref', status: 'v' | 't' | 'r' | 'p', detail?: [day: number, month: number] | number];
export type Nanny = { id: string; name: string; ini: string; pin: string; yrs: number; langs: string[]; mode: 'out' | 'in' | 'either'; sal: [number, number]; nb: boolean; fams: number; ph: string; checks: Check[]; says: [keyof typeof SAYS, number][]; quote?: Txt; qwho?: Txt; bio: Txt };

export const LANGS: Record<string, Txt> = {
 kn: {
  en: "Kannada",
  hi: "कन्नड़"
 },
 hi: {
  en: "Hindi",
  hi: "हिन्दी"
 },
 en: {
  en: "English",
  hi: "अंग्रेज़ी"
 },
 ta: {
  en: "Tamil",
  hi: "तमिल"
 },
 te: {
  en: "Telugu",
  hi: "तेलुगु"
 },
 ml: {
  en: "Malayalam",
  hi: "मलयालम"
 },
 ur: {
  en: "Urdu",
  hi: "उर्दू"
 }
};

export const SAYS = {
 calm: {
  en: "Settles babies calmly",
  hi: "बच्चों को शांति से सुलाती हैं"
 },
 msg: {
  en: "Keeps you posted through the day",
  hi: "दिन भर खबर देती रहती हैं"
 },
 food: {
  en: "Cooks fresh food for the child",
  hi: "बच्चे के लिए ताज़ा खाना बनाती हैं"
 },
 play: {
  en: "Plays and reads with toddlers",
  hi: "छोटे बच्चों के साथ खेलती और पढ़ती हैं"
 },
 time: {
  en: "Always on time",
  hi: "हमेशा समय पर आती हैं"
 }
} satisfies Record<string, Txt>;

export const NANNIES: Nanny[] = [
 {
  id: "lakshmi",
  name: "Lakshmi M.",
  ini: "LM",
  pin: "560102",
  yrs: 9,
  langs: [
   "kn",
   "hi",
   "ta"
  ],
  mode: "out",
  sal: [
   16000,
   18000
  ],
  nb: true,
  fams: 3,
  ph: "+91 98450 31276",
  checks: [
   [
    "id",
    "v",
    [
     12,
     5
    ]
   ],
   [
    "police",
    "v",
    [
     28,
     5
    ]
   ],
   [
    "aid",
    "t",
    [
     20,
     5
    ]
   ],
   [
    "ref",
    "r",
    3
   ]
  ],
  says: [
   [
    "calm",
    3
   ],
   [
    "msg",
    2
   ],
   [
    "food",
    1
   ]
  ],
  quote: {
   en: "“Our daughter was asleep by one every afternoon, with no crying at all.”",
   hi: "“हमारी बेटी हर दोपहर एक बजे तक बिना रोए सो जाती थी।”"
  },
  qwho: {
   en: "A family she worked with for 4 years, called in June.",
   hi: "जिस परिवार के साथ उन्होंने 4 साल काम किया, जून में बात हुई।"
  },
  bio: {
   en: "I have looked after babies since 2017, most recently twins in HSR for four years. I keep a simple diary of feeds and naps for parents.",
   hi: "मैं 2017 से छोटे बच्चों की देखभाल कर रही हूँ, पिछले चार साल एचएसआर में जुड़वां बच्चों की। मैं माता-पिता के लिए दूध और नींद की छोटी डायरी रखती हूँ।"
  }
 },
 {
  id: "sunita",
  name: "Sunita R.",
  ini: "SR",
  pin: "560102",
  yrs: 12,
  langs: [
   "hi",
   "te"
  ],
  mode: "in",
  sal: [
   18000,
   22000
  ],
  nb: true,
  fams: 4,
  ph: "+91 99860 47120",
  checks: [
   [
    "id",
    "v",
    [
     2,
     4
    ]
   ],
   [
    "police",
    "v",
    [
     21,
     4
    ]
   ],
   [
    "aid",
    "t",
    [
     9,
     5
    ]
   ],
   [
    "ref",
    "r",
    4
   ]
  ],
  says: [
   [
    "calm",
    5
   ],
   [
    "time",
    4
   ]
  ],
  quote: {
   en: "“She handled night feeds for our newborn so we could sleep. We trusted her completely.”",
   hi: "“वे हमारे नवजात को रात में दूध पिलाती थीं ताकि हम सो सकें। हमें उन पर पूरा भरोसा था।”"
  },
  qwho: {
   en: "A family she lived with for 3 years, called in April.",
   hi: "जिस परिवार के साथ वे 3 साल रहीं, अप्रैल में बात हुई।"
  },
  bio: {
   en: "Twelve years as a live-in nanny, mostly with newborns. I am comfortable with night feeds and baby massage.",
   hi: "बारह साल से साथ रहकर नैनी का काम, ज़्यादातर नवजात बच्चों के साथ। रात में दूध पिलाना और बच्चे की मालिश मुझे आती है।"
  }
 },
 {
  id: "farzana",
  name: "Farzana K.",
  ini: "FK",
  pin: "560034",
  yrs: 6,
  langs: [
   "hi",
   "ur",
   "en"
  ],
  mode: "either",
  sal: [
   15000,
   17000
  ],
  nb: false,
  fams: 2,
  ph: "+91 97401 88235",
  checks: [
   [
    "id",
    "v",
    [
     3,
     6
    ]
   ],
   [
    "police",
    "v",
    [
     19,
     6
    ]
   ],
   [
    "aid",
    "t",
    [
     2,
     7
    ]
   ],
   [
    "ref",
    "r",
    2
   ]
  ],
  says: [
   [
    "play",
    2
   ],
   [
    "time",
    2
   ]
  ],
  quote: {
   en: "“He started asking for books every evening because of her.”",
   hi: "“उनकी वजह से वह हर शाम किताबें मांगने लगा।”"
  },
  qwho: {
   en: "A family she worked with for 2 years, called in July.",
   hi: "जिस परिवार के साथ उन्होंने 2 साल काम किया, जुलाई में बात हुई।"
  },
  bio: {
   en: "I worked with two families in Koramangala, with toddlers from one to four. I like reading picture books with children in English and Hindi.",
   hi: "मैंने कोरमंगला में दो परिवारों के साथ एक से चार साल के बच्चों की देखभाल की। मुझे बच्चों के साथ अंग्रेज़ी और हिन्दी में चित्र वाली किताबें पढ़ना पसंद है।"
  }
 },
 {
  id: "mary",
  name: "Mary J.",
  ini: "MJ",
  pin: "560038",
  yrs: 7,
  langs: [
   "ml",
   "en",
   "hi"
  ],
  mode: "out",
  sal: [
   16000,
   19000
  ],
  nb: true,
  fams: 3,
  ph: "+91 98804 12657",
  checks: [
   [
    "id",
    "v",
    [
     14,
     6
    ]
   ],
   [
    "police",
    "v",
    [
     30,
     6
    ]
   ],
   [
    "aid",
    "t",
    [
     11,
     6
    ]
   ],
   [
    "ref",
    "r",
    2
   ]
  ],
  says: [
   [
    "msg",
    3
   ],
   [
    "play",
    1
   ]
  ],
  quote: {
   en: "“We got a photo and a short note after every nap. It made going back to work easier.”",
   hi: "“हर झपकी के बाद फ़ोटो और छोटा संदेश आता था। इससे काम पर लौटना आसान हुआ।”"
  },
  qwho: {
   en: "A family she worked with for 3 years, called in June.",
   hi: "जिस परिवार के साथ उन्होंने 3 साल काम किया, जून में बात हुई।"
  },
  bio: {
   en: "Seven years with families in Indiranagar and Domlur. I trained in infant first aid this year and I am happy to cook simple meals for the child.",
   hi: "इंदिरानगर और डोमलूर में परिवारों के साथ सात साल। इस साल शिशु प्राथमिक चिकित्सा सीखी, और बच्चे के लिए सादा खाना बना सकती हूँ।"
  }
 },
 {
  id: "deepa",
  name: "Deepa S.",
  ini: "DS",
  pin: "560038",
  yrs: 2,
  langs: [
   "kn",
   "en"
  ],
  mode: "out",
  sal: [
   13000,
   15000
  ],
  nb: false,
  fams: 1,
  ph: "+91 90084 55319",
  checks: [
   [
    "id",
    "v",
    [
     22,
     7
    ]
   ],
   [
    "police",
    "p"
   ],
   [
    "aid",
    "p"
   ],
   [
    "ref",
    "r",
    1
   ]
  ],
  says: [],
  bio: {
   en: "I looked after my neighbour’s son for two years while finishing my studies. I want to work with toddlers full time.",
   hi: "पढ़ाई के साथ मैंने दो साल पड़ोसी के बेटे की देखभाल की। अब मैं छोटे बच्चों के साथ पूरे समय काम करना चाहती हूँ।"
  }
 }
];

export const nanny = (id: string) => NANNIES.find((n) => n.id === id);
/** How established a family report is: 1 early signal, 2 emerging pattern, 3 established. */
export const stage = (families: number) => (families >= 5 ? 3 : families >= 2 ? 2 : 1);
