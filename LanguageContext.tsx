/**
 * Language context — provides app-wide language selection (English / Hindi)
 * and the translation strings for the currently selected language.
 *
 * @format
 */

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { BackgroundKey, MoodKey, OccasionKey } from './SelectionOptions';

export type Language = 'en' | 'hi';

export interface Translation {
  languageTitle: string;
  languagePrompt: string;
  languageEnglish: string;
  languageHindi: string;
  continue: string;
  changeImage: string;
  changeText: string;
  textColor: string;
  regenerate: string;
  share: string;
  shareTitle: string;
  shareFailed: string;
  profile: string;
  settings: string;
  fontSize: string;
  fontType: string;
  selectionTitle: string;
  selectionPrompt: string;
  occasionField: string;
  moodField: string;
  backgroundField: string;
  generate: string;
  occasionLabels: Record<OccasionKey, string>;
  moodLabels: Record<MoodKey, string>;
  backgroundLabels: Record<BackgroundKey, string>;
  occasionTexts: Record<Exclude<OccasionKey, 'general'>, string[]>;
  moodTexts: Record<Exclude<MoodKey, 'any'>, string[]>;
  texts: string[];
}

export const translations: Record<Language, Translation> = {
  en: {
    languageTitle: 'Choose Your Language',
    languagePrompt: 'Select a language to continue',
    languageEnglish: 'English',
    languageHindi: 'Hindi',
    continue: 'Continue',
    changeImage: 'Change Image',
    changeText: 'Change Text',
    textColor: 'Text Color',
    regenerate: 'Regenerate',
    share: 'Share',
    shareTitle: 'Check this out',
    shareFailed: 'Share failed',
    profile: 'Profile',
    settings: 'Settings',
    fontSize: 'Font Size',
    fontType: 'Font Type',
    selectionTitle: 'Set the Mood',
    selectionPrompt: 'Pick an occasion, mood and background to get started',
    occasionField: 'Occasion',
    moodField: 'Mood',
    backgroundField: 'Background',
    generate: 'Generate',
    occasionLabels: {
      general: 'General',
      goodMorning: 'Good Morning',
      goodAfternoon: 'Good Afternoon',
      goodEvening: 'Good Evening',
      goodNight: 'Good Night',
      diwali: 'Diwali',
      holi: 'Holi',
      christmas: 'Christmas',
      newYear: 'New Year',
      birthday: 'Birthday',
      eid: 'Eid',
    },
    moodLabels: {
      any: 'Any',
      happy: 'Happy',
      romantic: 'Romantic',
      energetic: 'Energetic',
      calm: 'Calm',
      motivational: 'Motivational',
      funny: 'Funny',
    },
    backgroundLabels: {
      default: 'Default',
      nature: 'Nature',
      city: 'City Lights',
      beach: 'Beach',
      abstract: 'Abstract',
      minimal: 'Minimalist',
      festiveLights: 'Festive Lights',
      nightSky: 'Night Sky',
      sunset: 'Sunset Glow',
    },
    occasionTexts: {
      goodMorning: [
        'Rise and shine — today is full of possibilities.',
        'Good morning! May your coffee be strong and your day be productive.',
        'Every morning is a fresh page — write something good today.',
      ],
      goodAfternoon: [
        'Good afternoon! Keep the momentum going.',
        "Halfway through the day — you're doing great.",
        'A little sunshine to power through your afternoon.',
      ],
      goodEvening: [
        'Good evening — time to slow down and unwind.',
        "As the sun sets, let today's worries go with it.",
        'Wishing you a peaceful and pleasant evening.',
      ],
      goodNight: [
        'Good night — may your dreams be sweet and your sleep be deep.',
        'Rest well, the stars are watching over you tonight.',
        'Close your eyes, let today go, and dream big for tomorrow.',
      ],
      diwali: [
        'May your Diwali sparkle with joy and light.',
        'Wishing you a Diwali full of happiness and prosperity.',
        'Let the lamps of Diwali light up your life.',
      ],
      holi: [
        'Splash into a Holi full of colors and laughter.',
        'May your life be as colorful as Holi.',
        "Here's to a Holi filled with joy and friends.",
      ],
      christmas: [
        'Wishing you a Christmas full of warmth and cheer.',
        'May the magic of Christmas fill your heart.',
        'Merry Christmas — may your days be bright.',
      ],
      newYear: [
        'Cheers to new beginnings and brighter days.',
        'May this new year bring endless possibilities.',
        "New year, new adventures — let's go.",
      ],
      birthday: [
        'Wishing you a birthday as amazing as you are.',
        'Another year older, another year bolder.',
        'May your birthday be filled with love and laughter.',
      ],
      eid: [
        'Eid Mubarak — may your days be filled with blessings.',
        'Wishing you peace, joy, and happiness this Eid.',
        'May this Eid bring joy and prosperity to your life.',
      ],
    },
    moodTexts: {
      happy: [
        'Happiness looks good on you.',
        'Choose joy, every single day.',
        'Smile — it suits you.',
      ],
      romantic: [
        'Every love story is beautiful, but ours is my favorite.',
        'You + me = forever.',
        'Falling for you, again and again.',
      ],
      energetic: [
        'Chase the light, not the noise.',
        'Full speed ahead, no brakes today.',
        'Energy is contagious — spread it.',
      ],
      calm: [
        'Breathe in peace, breathe out stress.',
        'Slow down, this moment is worth it.',
        'Find calm in the chaos.',
      ],
      motivational: [
        'Small steps still move you forward.',
        'The best view comes after the hardest climb.',
        'Dream big, start small, act now.',
      ],
      funny: [
        "I'm not lazy, I'm on energy-saving mode.",
        'Powered by coffee and bad decisions.',
        'Warning: may randomly burst into dance.',
      ],
    },
    texts: [
      'Adventure awaits around every corner.',
      'Stay curious, stay wild.',
      'Every moment is a fresh beginning.',
      'Chase the light, not the noise.',
      'Wander often, wonder always.',
      'Small steps still move you forward.',
      'Collect moments, not things.',
      'The best view comes after the hardest climb.',
      'Let the good times roll.',
      'Find joy in the ordinary.',
    ],
  },
  hi: {
    languageTitle: 'अपनी भाषा चुनें',
    languagePrompt: 'जारी रखने के लिए एक भाषा चुनें',
    languageEnglish: 'अंग्रेज़ी',
    languageHindi: 'हिन्दी',
    continue: 'जारी रखें',
    changeImage: 'छवि बदलें',
    changeText: 'टेक्स्ट बदलें',
    textColor: 'टेक्स्ट रंग',
    regenerate: 'फिर से बनाएं',
    share: 'साझा करें',
    shareTitle: 'इसे देखें',
    shareFailed: 'साझा करना विफल रहा',
    profile: 'प्रोफ़ाइल',
    settings: 'सेटिंग्स',
    fontSize: 'फ़ॉन्ट आकार',
    fontType: 'फ़ॉन्ट प्रकार',
    selectionTitle: 'माहौल सेट करें',
    selectionPrompt: 'शुरू करने के लिए अवसर, मूड और बैकग्राउंड चुनें',
    occasionField: 'अवसर',
    moodField: 'मूड',
    backgroundField: 'बैकग्राउंड',
    generate: 'जनरेट करें',
    occasionLabels: {
      general: 'सामान्य',
      goodMorning: 'सुप्रभात',
      goodAfternoon: 'शुभ दोपहर',
      goodEvening: 'शुभ संध्या',
      goodNight: 'शुभ रात्रि',
      diwali: 'दिवाली',
      holi: 'होली',
      christmas: 'क्रिसमस',
      newYear: 'नव वर्ष',
      birthday: 'जन्मदिन',
      eid: 'ईद',
    },
    moodLabels: {
      any: 'कोई भी',
      happy: 'खुशहाल',
      romantic: 'रोमांटिक',
      energetic: 'ऊर्जावान',
      calm: 'शांत',
      motivational: 'प्रेरक',
      funny: 'मज़ेदार',
    },
    backgroundLabels: {
      default: 'डिफ़ॉल्ट',
      nature: 'प्रकृति',
      city: 'शहर की रोशनी',
      beach: 'समुद्र तट',
      abstract: 'अमूर्त',
      minimal: 'मिनिमलिस्ट',
      festiveLights: 'त्योहारी रोशनी',
      nightSky: 'रात का आसमान',
      sunset: 'सूर्यास्त की चमक',
    },
    occasionTexts: {
      goodMorning: [
        'उठिए और चमकिए — आज ढेर सारी संभावनाएं हैं।',
        'सुप्रभात! आपकी कॉफी मज़बूत और दिन शानदार हो।',
        'हर सुबह एक नया पन्ना है — आज कुछ अच्छा लिखिए।',
      ],
      goodAfternoon: [
        'शुभ दोपहर! अपनी रफ़्तार बनाए रखिए।',
        'दिन आधा हो गया — आप बहुत बढ़िया कर रहे हैं।',
        'आपकी दोपहर को रोशन करने के लिए थोड़ी धूप।',
      ],
      goodEvening: [
        'शुभ संध्या — अब थोड़ा धीमे होने और आराम करने का समय है।',
        'सूरज ढलने के साथ आज की चिंताएं भी ढल जाएं।',
        'आपकी शाम सुकून भरी और सुहानी हो।',
      ],
      goodNight: [
        'शुभ रात्रि — आपके सपने मीठे और नींद गहरी हो।',
        'चैन से सोइए, तारे आज रात आपकी रखवाली करेंगे।',
        'आंखें बंद कीजिए, आज को जाने दीजिए, कल के लिए बड़े सपने देखिए।',
      ],
      diwali: [
        'आपकी दिवाली रोशनी और खुशियों से जगमगाए।',
        'दिवाली की ढेर सारी शुभकामनाएं, खुशहाली और समृद्धि हो।',
        'दिवाली के दीये आपकी ज़िंदगी रोशन करें।',
      ],
      holi: [
        'रंगों और हंसी से भरी होली की शुभकामनाएं।',
        'आपकी ज़िंदगी होली जैसी रंगीन हो।',
        'दोस्तों और खुशियों से भरी होली मुबारक हो।',
      ],
      christmas: [
        'आपका क्रिसमस खुशियों और गर्मजोशी से भरा हो।',
        'क्रिसमस का जादू आपके दिल को खुशियों से भर दे।',
        'मेरी क्रिसमस — आपके दिन रोशन हों।',
      ],
      newYear: [
        'नई शुरुआत और उजले दिनों की शुभकामनाएं।',
        'यह नया साल अनगिनत संभावनाएं लेकर आए।',
        'नया साल, नए सफर — चलिए शुरू करते हैं।',
      ],
      birthday: [
        'आपका जन्मदिन आप जितना ही खास हो।',
        'एक साल और बड़े, एक साल और बेहतर।',
        'आपका जन्मदिन प्यार और हंसी से भरा हो।',
      ],
      eid: [
        'ईद मुबारक — आपके दिन बरकतों से भरे हों।',
        'इस ईद पर आपको सुकून, खुशी और आनंद मिले।',
        'यह ईद आपकी ज़िंदगी में खुशहाली लाए।',
      ],
    },
    moodTexts: {
      happy: [
        'खुशी आप पर खूब जंचती है।',
        'हर दिन खुशी चुनें।',
        'मुस्कुराइए — यह आप पर सजता है।',
      ],
      romantic: [
        'हर प्रेम कहानी खूबसूरत होती है, पर हमारी सबसे प्यारी है।',
        'तुम + मैं = हमेशा के लिए।',
        'बार-बार तुम्हारे प्यार में पड़ना अच्छा लगता है।',
      ],
      energetic: [
        'शोर नहीं, रोशनी का पीछा करें।',
        'आज पूरी रफ़्तार से, बिना रुके।',
        'ऊर्जा फैलती है — इसे बांटिए।',
      ],
      calm: [
        'सुकून में सांस लें, तनाव को छोड़ दें।',
        'धीरे चलिए, यह पल जीने लायक है।',
        'उथल-पुथल में भी सुकून खोजिए।',
      ],
      motivational: [
        'छोटे कदम भी आपको आगे बढ़ाते हैं।',
        'सबसे कठिन चढ़ाई के बाद ही सबसे अच्छा नज़ारा मिलता है।',
        'बड़ा सपना देखें, छोटी शुरुआत करें, अभी कदम बढ़ाएं।',
      ],
      funny: [
        'मैं आलसी नहीं, एनर्जी-सेविंग मोड में हूं।',
        'कॉफी और गलत फैसलों से चलता हूं।',
        'चेतावनी: कभी भी डांस शुरू कर सकता हूं।',
      ],
    },
    texts: [
      'हर मोड़ पर एक नया रोमांच इंतज़ार कर रहा है।',
      'जिज्ञासु बने रहें, बेपरवाह बने रहें।',
      'हर पल एक नई शुरुआत है।',
      'शोर नहीं, रोशनी का पीछा करें।',
      'अक्सर भटकें, हमेशा आश्चर्यचकित हों।',
      'छोटे कदम भी आपको आगे बढ़ाते हैं।',
      'चीज़ें नहीं, पल इकट्ठा करें।',
      'सबसे कठिन चढ़ाई के बाद ही सबसे अच्छा नज़ारा मिलता है।',
      'अच्छे पलों का आनंद लें।',
      'सामान्य में खुशी खोजें।',
    ],
  },
};

interface LanguageContextValue {
  language: Language | null;
  setLanguage: (language: Language) => void;
  t: Translation;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language | null>(null);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: translations[language ?? 'en'],
    }),
    [language],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
