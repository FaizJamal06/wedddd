/**
 * Everything couple-specific lives here (plus content/guests.csv and /public/assets).
 * Swap this file to make a new wedding. Types: content/types.ts.
 * Translations are placeholders: have a native speaker review hi / ta / ar before sending.
 */
import type { Wedding } from './types';

const kesarBagh = { en: 'Kesar Bagh, Udaipur', hi: 'केसर बाग़, उदयपुर', ta: 'கேசர் பாக், உதய்பூர்', ar: 'كيسر باغ، أودايبور' };
const udaipur = { en: 'Udaipur, Rajasthan', hi: 'उदयपुर, राजस्थान', ta: 'உதய்பூர், ராஜஸ்தான்', ar: 'أودايبور، راجستان' };

export const wedding: Wedding = {
  site: {
    url: 'https://kept-for-two.example',
    title: { en: 'Aarav & Meera · February 2027', hi: 'आरव और मीरा · फ़रवरी 2027', ta: 'ஆரவ் & மீரா · பிப்ரவரி 2027', ar: 'آراف وميرا · فبراير 2027' },
    description: {
      en: "You're invited to our wedding in Udaipur, 18–21 February 2027. Tap to open.",
      hi: '18–21 फ़रवरी 2027, उदयपुर में हमारी शादी में आपका स्वागत है। खोलने के लिए छुएँ।',
      ta: '18–21 பிப்ரவரி 2027, உதய்பூரில் எங்கள் திருமணத்திற்கு உங்களை அழைக்கிறோம். திறக்க தொடவும்.',
      ar: 'ندعوكم إلى زفافنا في أودايبور، 18–21 فبراير 2027. اضغطوا للفتح.',
    },
  },
  timezone: 'Asia/Kolkata',
  defaultLang: 'en',
  languages: ['en', 'hi', 'ta', 'ar'],

  couple: {
    partner1: {
      name: { en: 'Aarav', hi: 'आरव', ta: 'ஆரவ்', ar: 'آراف' },
      parents: {
        en: 'Son of Kavita & Rajiv Malhotra',
        hi: 'श्रीमती कविता एवं श्री राजीव मल्होत्रा के सुपुत्र',
        ta: 'கவிதா & ராஜீவ் மல்ஹோத்ரா அவர்களின் மகன்',
        ar: 'نجل كافيتا وراجيف مالهوترا',
      },
    },
    partner2: {
      name: { en: 'Meera', hi: 'मीरा', ta: 'மீரா', ar: 'ميرا' },
      parents: {
        en: 'Daughter of Lakshmi & Suresh Rao',
        hi: 'श्रीमती लक्ष्मी एवं श्री सुरेश राव की सुपुत्री',
        ta: 'லட்சுமி & சுரேஷ் ராவ் அவர்களின் மகள்',
        ar: 'كريمة لاكشمي وسوريش راو',
      },
    },
    initials: ['A', 'M'],
  },

  mainEventKey: 'wedding',
  saveTheDate: { city: { en: 'Udaipur', hi: 'उदयपुर', ta: 'உதய்பூர்', ar: 'أودايبور' }, sentOn: '2026-11-01' },

  story: [
    {
      slot: 'story.ch1',
      title: { en: 'The library queue', hi: 'लाइब्रेरी की कतार', ta: 'நூலக வரிசை', ar: 'طابور المكتبة' },
      when: { en: 'Pune · 2019', hi: 'पुणे · 2019', ta: 'புனே · 2019', ar: 'بونه · 2019' },
      caption: {
        en: 'Two people, one copy of the same book. He let her have it. She returned it with a note in the margin.',
        hi: 'दो लोग, एक ही किताब की एक प्रति। उसने किताब उसे दे दी। उसने हाशिये पर एक नोट लिखकर लौटा दी।',
        ta: 'இருவர், ஒரே புத்தகத்தின் ஒரே பிரதி. அவன் அதை அவளுக்கு விட்டுக்கொடுத்தான். அவள் ஓரத்தில் ஒரு குறிப்புடன் திருப்பித் தந்தாள்.',
        ar: 'شخصان ونسخة واحدة من الكتاب نفسه. تركه لها، فأعادته ومعه ملاحظة في الهامش.',
      },
    },
    {
      slot: 'story.ch2',
      title: { en: 'First trip', hi: 'पहली यात्रा', ta: 'முதல் பயணம்', ar: 'الرحلة الأولى' },
      when: { en: 'Hampi · 2021', hi: 'हम्पी · 2021', ta: 'ஹம்பி · 2021', ar: 'هامبي · 2021' },
      caption: {
        en: 'Boulders, bad maps and a sunrise we almost missed.',
        hi: 'चट्टानें, ग़लत नक्शे और एक सूर्योदय जो लगभग छूट ही गया था।',
        ta: 'பாறைகள், தவறான வரைபடங்கள், கிட்டத்தட்ட தவறவிட்ட ஒரு சூரிய உதயம்.',
        ar: 'صخور، وخرائط خاطئة، وشروق كدنا أن يفوتنا.',
      },
    },
    {
      slot: 'story.ch3',
      title: { en: 'The question', hi: 'वह सवाल', ta: 'அந்தக் கேள்வி', ar: 'السؤال' },
      when: { en: 'Udaipur · 2025', hi: 'उदयपुर · 2025', ta: 'உதய்பூர் · 2025', ar: 'أودايبور · 2025' },
      caption: {
        en: 'On a rooftop over the lake, he forgot the speech and asked anyway.',
        hi: 'झील के ऊपर एक छत पर, वह अपना भाषण भूल गया और फिर भी पूछ लिया।',
        ta: 'ஏரியின் மேலே ஒரு மாடியில், அவன் பேச்சை மறந்தான், இருந்தும் கேட்டுவிட்டான்.',
        ar: 'على سطحٍ يطلّ على البحيرة، نسي خطابه وسألها على أي حال.',
      },
    },
    {
      slot: 'story.ch4',
      title: { en: 'Today', hi: 'आज', ta: 'இன்று', ar: 'اليوم' },
      when: { en: 'February 2027', hi: 'फ़रवरी 2027', ta: 'பிப்ரவரி 2027', ar: 'فبراير 2027' },
      caption: {
        en: 'Two families, one garden, and you.',
        hi: 'दो परिवार, एक बग़ीचा, और आप।',
        ta: 'இரண்டு குடும்பங்கள், ஒரு தோட்டம், நீங்களும்.',
        ar: 'عائلتان، وحديقة واحدة، وأنتم.',
      },
    },
  ],

  events: [
    {
      key: 'mehendi',
      palette: 'mehendi',
      name: { en: 'Mehendi', hi: 'मेहंदी', ta: 'மெஹந்தி', ar: 'حفل الحناء' },
      start: '2027-02-18T16:00:00+05:30',
      end: '2027-02-18T19:00:00+05:30',
      venue: { name: { en: 'The Orchard, Kesar Bagh', hi: 'बग़ीचा, केसर बाग़', ta: 'பழத்தோட்டம், கேசர் பாக்', ar: 'البستان، كيسر باغ' }, address: udaipur, lat: 24.5854, lng: 73.6829 },
      dressCode: {
        note: {
          en: 'Greens and florals. Comfortable for sitting on cushions.',
          hi: 'हरे और फूलों वाले रंग। गद्दों पर बैठने लायक आरामदायक कपड़े।',
          ta: 'பச்சை மற்றும் பூ வடிவங்கள். மெத்தைகளில் அமர வசதியான உடை.',
          ar: 'الأخضر والنقوش الزهرية. ملابس مريحة للجلوس على الوسائد.',
        },
        swatches: [{ c: '#4F5E2A', fabric: 'cotton' }, { c: '#9BAF6A', fabric: 'silk' }, { c: '#E8C07A', fabric: 'brocade' }],
      },
    },
    {
      key: 'haldi',
      palette: 'haldi',
      name: { en: 'Haldi', hi: 'हल्दी', ta: 'ஹல்தி', ar: 'حفل الكركم' },
      start: '2027-02-19T10:00:00+05:30',
      end: '2027-02-19T12:30:00+05:30',
      venue: { name: { en: 'The Courtyard, Kesar Bagh', hi: 'आँगन, केसर बाग़', ta: 'முற்றம், கேசர் பாக்', ar: 'الفناء، كيسر باغ' }, address: udaipur, lat: 24.5854, lng: 73.6829 },
      dressCode: {
        note: {
          en: "Yellow, and clothes you don't mind staining.",
          hi: 'पीला रंग, और ऐसे कपड़े जिन पर दाग़ लगने की चिंता न हो।',
          ta: 'மஞ்சள் நிறம், கறை பட்டாலும் பரவாயில்லாத உடை.',
          ar: 'الأصفر، وملابس لا تمانعون أن تتلطّخ.',
        },
        swatches: [{ c: '#D99A1E', fabric: 'silk' }, { c: '#F2D06B', fabric: 'cotton' }, { c: '#FFF4D6', fabric: 'cotton' }],
      },
    },
    {
      key: 'sangeet',
      palette: 'sangeet',
      name: { en: 'Sangeet', hi: 'संगीत', ta: 'சங்கீத்', ar: 'ليلة السنغيت' },
      start: '2027-02-19T19:30:00+05:30',
      end: '2027-02-19T23:30:00+05:30',
      venue: { name: { en: 'Lakeside Terrace, Kesar Bagh', hi: 'झील किनारे की छत, केसर बाग़', ta: 'ஏரிக்கரை மாடம், கேசர் பாக்', ar: 'شرفة البحيرة، كيسر باغ' }, address: udaipur, lat: 24.5858, lng: 73.6822 },
      dressCode: {
        note: {
          en: 'Jewel tones and shoes you can dance in.',
          hi: 'गहरे रत्न जैसे रंग और नाचने लायक जूते।',
          ta: 'ரத்தின நிறங்கள், நடனமாடக்கூடிய காலணிகள்.',
          ar: 'ألوان الجواهر وأحذية تصلح للرقص.',
        },
        swatches: [{ c: '#A3285F', fabric: 'silk' }, { c: '#1E5E6B', fabric: 'silk' }, { c: '#C8A04A', fabric: 'brocade' }],
      },
    },
    {
      key: 'wedding',
      palette: 'wedding',
      name: { en: 'Wedding', hi: 'विवाह', ta: 'திருமணம்', ar: 'حفل الزفاف' },
      start: '2027-02-20T17:30:00+05:30',
      end: '2027-02-20T22:30:00+05:30',
      venue: { name: { en: 'The Mandap Lawn, Kesar Bagh', hi: 'मंडप लॉन, केसर बाग़', ta: 'மண்டப புல்வெளி, கேசர் பாக்', ar: 'حديقة المنداب، كيسر باغ' }, address: udaipur, lat: 24.5851, lng: 73.6834 },
      dressCode: {
        note: {
          en: 'Traditional: reds, golds and ivory.',
          hi: 'पारंपरिक: लाल, सुनहरा और हाथीदाँत रंग।',
          ta: 'பாரம்பரியம்: சிவப்பு, தங்கம், தந்த நிறம்.',
          ar: 'تقليدي: الأحمر والذهبي والعاجي.',
        },
        swatches: [{ c: '#8E1C1C', fabric: 'brocade' }, { c: '#B89B5E', fabric: 'silk' }, { c: '#F3EBDD', fabric: 'silk' }],
      },
    },
    {
      key: 'reception',
      palette: 'reception',
      name: { en: 'Reception', hi: 'रिसेप्शन', ta: 'வரவேற்பு', ar: 'حفل الاستقبال' },
      start: '2027-02-21T20:00:00+05:30',
      end: '2027-02-21T23:30:00+05:30',
      venue: { name: { en: 'Ghat Pavilion, Udaipur', hi: 'घाट मंडप, उदयपुर', ta: 'காட் மண்டபம், உதய்பூர்', ar: 'جناح الغات، أودايبور' }, address: udaipur, lat: 24.5764, lng: 73.6835 },
      dressCode: {
        note: {
          en: 'Evening wear: midnight, champagne, black.',
          hi: 'शाम की पोशाक: गहरा नीला, शैंपेन, काला।',
          ta: 'மாலை உடை: நள்ளிரவு நீலம், ஷாம்பெயின், கருப்பு.',
          ar: 'ملابس سهرة: الأزرق الداكن، الشمبانيا، الأسود.',
        },
        swatches: [{ c: '#1B2340', fabric: 'silk' }, { c: '#E8D9B5', fabric: 'brocade' }, { c: '#111111', fabric: 'silk' }],
      },
    },
  ],

  travel: {
    arrivals: [
      { label: { en: 'Udaipur airport', hi: 'उदयपुर हवाई अड्डा', ta: 'உதய்பூர் விமான நிலையம்', ar: 'مطار أودايبور' }, lat: 24.6177, lng: 73.8961 },
      { label: { en: 'Udaipur City station', hi: 'उदयपुर सिटी स्टेशन', ta: 'உதய்பூர் சிட்டி நிலையம்', ar: 'محطة أودايبور سيتي' }, lat: 24.5714, lng: 73.6915 },
    ],
    stay: {
      en: 'Rooms are held for you at Kesar Bagh and two guesthouses a short walk away. Mention our names when you book.',
      hi: 'केसर बाग़ और पास के दो गेस्टहाउस में आपके लिए कमरे रखे गए हैं। बुकिंग करते समय हमारा नाम बताएँ।',
      ta: 'கேசர் பாக் மற்றும் அருகிலுள்ள இரண்டு விருந்தினர் இல்லங்களில் உங்களுக்காக அறைகள் ஒதுக்கப்பட்டுள்ளன. முன்பதிவின்போது எங்கள் பெயரைக் குறிப்பிடுங்கள்.',
      ar: 'حجزنا لكم غرفًا في كيسر باغ وفي دارَي ضيافة قريبتين. اذكروا اسمينا عند الحجز.',
    },
    parking: {
      en: 'Free parking at the north gate. Valet on the wedding and reception nights.',
      hi: 'उत्तरी द्वार पर मुफ़्त पार्किंग। विवाह और रिसेप्शन की रात वैले सेवा।',
      ta: 'வடக்கு வாயிலில் இலவச வாகன நிறுத்தம். திருமணம், வரவேற்பு இரவுகளில் வேலே சேவை.',
      ar: 'مواقف مجانية عند البوابة الشمالية، وخدمة صفّ السيارات ليلتَي الزفاف والاستقبال.',
    },
    shuttle: {
      line: { en: 'Kesar Bagh shuttle', hi: 'केसर बाग़ शटल', ta: 'கேசர் பாக் ஷட்டில்', ar: 'حافلة كيسر باغ' },
      from: { en: 'Airport', hi: 'हवाई अड्डा', ta: 'விமான நிலையம்', ar: 'المطار' },
      fromAlt: { en: 'or City station', hi: 'या सिटी स्टेशन', ta: 'அல்லது சிட்டி நிலையம்', ar: 'أو محطة المدينة' },
      to: { en: 'Kesar Bagh', hi: 'केसर बाग़', ta: 'கேசர் பாக்', ar: 'كيسر باغ' },
      toAlt: { en: 'Udaipur', hi: 'उदयपुर', ta: 'உதய்பூர்', ar: 'أودايبور' },
      dates: { en: '18 & 19 Feb', hi: '18 और 19 फ़रवरी', ta: 'பிப். 18, 19', ar: '18 و19 فبراير' },
      runs: { en: 'Hourly, 9 am – 9 pm', hi: 'हर घंटे, सुबह 9 – रात 9', ta: 'மணிக்கு ஒருமுறை, காலை 9 – இரவு 9', ar: 'كل ساعة، 9 ص – 9 م' },
      pickup: {
        en: 'Arrivals hall: look for the marigold sign',
        hi: 'आगमन हॉल: गेंदे के फूल वाला बोर्ड देखें',
        ta: 'வருகை மண்டபம்: சாமந்திப்பூ பலகையைத் தேடுங்கள்',
        ar: 'صالة الوصول: ابحثوا عن لافتة القطيفة',
      },
      admit: { en: 'Everyone on your invitation', hi: 'आपके निमंत्रण में शामिल सभी', ta: 'உங்கள் அழைப்பில் உள்ள அனைவரும்', ar: 'كل المذكورين في دعوتكم' },
    },
    hotel: {
      name: { en: 'Kesar Bagh', hi: 'केसर बाग़', ta: 'கேசர் பாக்', ar: 'كيسر باغ' },
      code: 'AARAV-MEERA',
      held: { en: 'Rooms held until 10 January', hi: 'कमरे 10 जनवरी तक आरक्षित हैं', ta: 'ஜனவரி 10 வரை அறைகள் ஒதுக்கப்பட்டுள்ளன', ar: 'الغرف محجوزة حتى 10 يناير' },
    },
  },

  faq: [
    {
      q: { en: 'Can we bring the kids?', hi: 'क्या बच्चे साथ आ सकते हैं?', ta: 'குழந்தைகளை அழைத்து வரலாமா?', ar: 'هل يمكننا إحضار الأطفال؟' },
      a: {
        en: "Yes, please. There's a quiet room and a sitter during the evening events.",
        hi: 'ज़रूर। शाम के कार्यक्रमों में एक शांत कमरा और देखभाल करने वाली रहेंगी।',
        ta: 'நிச்சயமாக. மாலை நிகழ்வுகளின்போது அமைதியான அறையும் பராமரிப்பாளரும் இருப்பார்கள்.',
        ar: 'بكل سرور. ستتوفر غرفة هادئة ومربّية خلال الفعاليات المسائية.',
      },
    },
    {
      q: { en: 'Can I bring a plus-one?', hi: 'क्या मैं किसी को साथ ला सकता/सकती हूँ?', ta: 'என்னுடன் ஒருவரை அழைத்து வரலாமா?', ar: 'هل يمكنني إحضار مرافق؟' },
      a: {
        en: "Your invitation lists everyone we've planned for. Message us if something's changed.",
        hi: 'आपके निमंत्रण में वे सभी नाम हैं जिनके लिए हमने तैयारी की है। कुछ बदला हो तो हमें संदेश भेजें।',
        ta: 'நாங்கள் திட்டமிட்ட அனைவரும் உங்கள் அழைப்பில் உள்ளனர். ஏதாவது மாறியிருந்தால் எங்களுக்குச் செய்தி அனுப்புங்கள்.',
        ar: 'تشمل دعوتكم كل من خططنا لاستقبالهم. راسلونا إن تغيّر شيء.',
      },
    },
    {
      q: { en: 'Can we take photos?', hi: 'क्या हम तस्वीरें ले सकते हैं?', ta: 'புகைப்படம் எடுக்கலாமா?', ar: 'هل يمكننا التقاط الصور؟' },
      a: {
        en: 'During the pheras, please keep phones away. Our photographers have you covered. Everywhere else, go ahead.',
        hi: 'फेरों के दौरान कृपया फ़ोन दूर रखें, हमारे फ़ोटोग्राफ़र सब सँभाल लेंगे। बाक़ी हर जगह खुलकर लीजिए।',
        ta: 'சப்தபதியின்போது தயவுசெய்து கைப்பேசிகளை ஒதுக்கி வையுங்கள்; எங்கள் புகைப்படக் கலைஞர்கள் பார்த்துக்கொள்வார்கள். மற்ற நேரங்களில் தாராளமாக எடுங்கள்.',
        ar: 'خلال طقوس الفيرا نرجو إبعاد الهواتف، فمصوّرونا سيتكفّلون بذلك. وفي بقية الأوقات صوّروا كما تشاؤون.',
      },
    },
    {
      q: { en: 'What will the weather be like?', hi: 'मौसम कैसा रहेगा?', ta: 'வானிலை எப்படி இருக்கும்?', ar: 'كيف سيكون الطقس؟' },
      a: {
        en: 'Warm days around 27°C and cool nights near 12°C. Bring a shawl for the evenings.',
        hi: 'दिन में लगभग 27°C की गर्माहट और रात में 12°C के आसपास ठंडक। शाम के लिए शॉल साथ रखें।',
        ta: 'பகலில் சுமார் 27°C வெப்பம், இரவில் 12°C அளவில் குளிர். மாலைக்கு ஒரு சால்வை கொண்டு வாருங்கள்.',
        ar: 'أيام دافئة بنحو 27°م وليالٍ باردة قرب 12°م. أحضروا شالًا للأمسيات.',
      },
    },
  ],

  blessings: {
    intro: {
      en: "Your presence is the gift. If you'd like to bless us with more, a note in our wedding book means the world.",
      hi: 'आपकी उपस्थिति ही हमारा उपहार है। यदि आप और आशीर्वाद देना चाहें, तो हमारी विवाह-पुस्तिका में एक संदेश हमारे लिए अनमोल होगा।',
      ta: 'உங்கள் வருகையே எங்களுக்குப் பரிசு. மேலும் வாழ்த்த விரும்பினால், எங்கள் திருமணப் புத்தகத்தில் ஒரு குறிப்பு எங்களுக்கு மிகப் பெரியது.',
      ar: 'حضوركم هو الهدية. وإن أردتم أن تباركونا أكثر، فكلمة في دفتر زفافنا تعني لنا الكثير.',
    },
    seeds: [
      {
        en: 'May your home always smell of jasmine and fresh rotis. — Nani',
        hi: 'तुम्हारा घर हमेशा चमेली और ताज़ी रोटियों की ख़ुशबू से महकता रहे। — नानी',
        ta: 'உங்கள் வீடு எப்போதும் மல்லிகையும் சூடான ரொட்டியும் மணக்கட்டும். — பாட்டி',
        ar: 'عسى أن يفوح بيتكما دائمًا بالياسمين والخبز الطازج. — الجدّة',
      },
      {
        en: 'Argue about small things, agree on the big ones. — Rao uncle',
        hi: 'छोटी बातों पर बहस करना, बड़ी बातों पर एक रहना। — राव अंकल',
        ta: 'சிறியவற்றில் வாதிடுங்கள், பெரியவற்றில் ஒன்றுபடுங்கள். — ராவ் மாமா',
        ar: 'اختلفا في الصغائر، واتفقا في الكبائر. — العمّ راو',
      },
      { en: 'Finally! — the whole library', hi: 'आख़िरकार! — पूरी लाइब्रेरी', ta: 'ஒருவழியாக! — முழு நூலகமும்', ar: 'أخيرًا! — المكتبة بأكملها' },
    ],
  },

  rsvp: {
    kind: 'mock',
    deadline: '2027-01-15',
    maxParty: 8,
    diets: [
      { en: 'Vegetarian', hi: 'शाकाहारी', ta: 'சைவம்', ar: 'نباتي' },
      { en: 'Vegan', hi: 'वीगन', ta: 'வீகன்', ar: 'نباتي صرف' },
      { en: 'Jain', hi: 'जैन', ta: 'ஜைன உணவு', ar: 'جاين' },
      { en: 'Gluten-free', hi: 'ग्लूटेन-मुक्त', ta: 'குளூட்டன் இல்லாதது', ar: 'خالٍ من الغلوتين' },
    ],
  },
  music: { src: '/assets/audio/theme.mp3' },

  strings: {
    tapToOpen: { en: 'Tap to open', hi: 'खोलने के लिए छुएँ', ta: 'திறக்க தொடவும்', ar: 'اضغط للفتح' },
    skipIntro: { en: 'Skip intro', hi: 'परिचय छोड़ें', ta: 'அறிமுகத்தைத் தவிர்', ar: 'تخطَّ المقدمة' },
    gettingMarried: { en: "We're getting married", hi: 'हम शादी कर रहे हैं', ta: 'நாங்கள் திருமணம் செய்துகொள்கிறோம்', ar: 'سنتزوّج' },
    scroll: { en: 'Scroll', hi: 'नीचे देखें', ta: 'கீழே உருட்டவும்', ar: 'مرّر للأسفل' },
    nameJoin: { en: '&', ar: 'و' },
    dear: { en: 'Dear {name},', hi: 'प्रिय {name},', ta: 'அன்புள்ள {name},', ar: 'أعزّاءنا {name}،' },
    dearFallback: { en: 'friends and family', hi: 'परिवारजन और मित्रगण', ta: 'குடும்பத்தினரே, நண்பர்களே', ar: 'الأهل والأصدقاء' },
    welcomeBody: {
      en: "you're part of our story. Come walk through the day with us.",
      hi: 'आप हमारी कहानी का हिस्सा हैं। आइए, इस दिन को हमारे साथ जिएँ।',
      ta: 'நீங்கள் எங்கள் கதையின் ஒரு பகுதி. இந்த நாளை எங்களுடன் கடந்து செல்ல வாருங்கள்.',
      ar: 'أنتم جزء من قصتنا. تعالوا نمشِ معًا في هذا اليوم.',
    },
    storyTitle: { en: 'Our story', hi: 'हमारी कहानी', ta: 'எங்கள் கதை', ar: 'قصتنا' },
    saveTheDate: { en: 'Save the date', hi: 'तारीख़ याद रखें', ta: 'தேதியைக் குறித்துக்கொள்ளுங்கள்', ar: 'احفظوا التاريخ' },
    scratchHint: { en: 'Scratch the foil to reveal', hi: 'पन्नी खुरचकर देखें', ta: 'தகட்டைச் சுரண்டிப் பாருங்கள்', ar: 'اكشط الورق الذهبي لتكتشف' },
    reveal: { en: 'Reveal the date', hi: 'तारीख़ देखें', ta: 'தேதியைக் காட்டு', ar: 'اكشف التاريخ' },
    countdownTitle: { en: 'Counting down to the vows', hi: 'फेरों तक की उल्टी गिनती', ta: 'திருமண நாள் வரை', ar: 'العدّ التنازلي حتى الزفاف' },
    days: { en: 'Days', hi: 'दिन', ta: 'நாட்கள்', ar: 'أيام' },
    hours: { en: 'Hours', hi: 'घंटे', ta: 'மணி', ar: 'ساعات' },
    minutes: { en: 'Minutes', hi: 'मिनट', ta: 'நிமிடம்', ar: 'دقائق' },
    seconds: { en: 'Seconds', hi: 'सेकंड', ta: 'வினாடி', ar: 'ثوانٍ' },
    countdownAria: {
      en: '{d} days, {h} hours and {m} minutes to go',
      hi: '{d} दिन, {h} घंटे और {m} मिनट बाकी',
      ta: 'இன்னும் {d} நாட்கள், {h} மணி, {m} நிமிடங்கள்',
      ar: 'تبقّى {d} يومًا و{h} ساعة و{m} دقيقة',
    },
    todayWeCelebrate: { en: 'Today we celebrate', hi: 'आज हमारा उत्सव है', ta: 'இன்று நம் கொண்டாட்டம்', ar: 'اليوم نحتفل' },
    thankYou: {
      en: 'Thank you for celebrating with us',
      hi: 'हमारे साथ जश्न मनाने के लिए धन्यवाद',
      ta: 'எங்களுடன் கொண்டாடியதற்கு நன்றி',
      ar: 'شكرًا لاحتفالكم معنا',
    },
    cdFar: {
      en: 'Plenty of time to plan your outfits.',
      hi: 'पोशाकें तय करने के लिए अभी काफ़ी समय है।',
      ta: 'உடைகளைத் திட்டமிட இன்னும் நிறைய நேரம் இருக்கிறது.',
      ar: 'ما زال أمامكم متّسع من الوقت لاختيار أزيائكم.',
    },
    cdMonths: { en: 'The marigolds are on order.', hi: 'गेंदे के फूलों का ऑर्डर जा चुका है।', ta: 'சாமந்திப் பூக்களுக்கு ஆர்டர் கொடுத்தாயிற்று.', ar: 'أزهار القطيفة في الطريق.' },
    cdWeeks: { en: 'Only a few weeks now. Time to pack!', hi: 'बस कुछ ही हफ़्ते बाकी हैं। अब सामान बाँधिए!', ta: 'இன்னும் சில வாரங்களே. பெட்டியைக் கட்டுங்கள்!', ar: 'بضعة أسابيع فقط. حان وقت حزم الحقائب!' },
    cdSleeps: { en: 'Just a few sleeps to go.', hi: 'बस कुछ ही रातें और।', ta: 'இன்னும் சில இரவுகளே.', ar: 'لم يتبقَّ سوى بضع ليالٍ.' },
    cdSoon: { en: 'Almost time. See you very soon!', hi: 'अब बस थोड़ा सा इंतज़ार। जल्द मिलते हैं!', ta: 'இன்னும் கொஞ்ச நேரம்தான். விரைவில் சந்திப்போம்!', ar: 'اقترب الموعد. نلقاكم قريبًا جدًا!' },
    celebrationsTitle: { en: 'The celebrations', hi: 'उत्सव', ta: 'கொண்டாட்டங்கள்', ar: 'الاحتفالات' },
    dressCode: { en: 'Dress code', hi: 'पहनावा', ta: 'உடை நெறி', ar: 'قواعد اللباس' },
    venueTitle: { en: 'The venue', hi: 'स्थान', ta: 'இடம்', ar: 'المكان' },
    openMaps: { en: 'Open in Google Maps', hi: 'Google Maps में खोलें', ta: 'Google Maps-இல் திற', ar: 'افتح في خرائط Google' },
    showLiveMap: { en: 'Show live map', hi: 'लाइव नक्शा दिखाएँ', ta: 'நேரடி வரைபடம் காட்டு', ar: 'اعرض الخريطة' },
    travelTitle: { en: 'Travel & stay', hi: 'यात्रा और ठहरना', ta: 'பயணம் & தங்குமிடம்', ar: 'السفر والإقامة' },
    stay: { en: 'Where to stay', hi: 'कहाँ ठहरें', ta: 'எங்கே தங்குவது', ar: 'أين تقيمون' },
    parking: { en: 'Parking', hi: 'पार्किंग', ta: 'வாகன நிறுத்தம்', ar: 'المواقف' },
    faqTitle: { en: 'Good to know', hi: 'जानने योग्य बातें', ta: 'தெரிந்துகொள்ள வேண்டியவை', ar: 'معلومات مفيدة' },
    boardingPass: { en: 'Boarding pass', hi: 'बोर्डिंग पास', ta: 'போர்டிங் பாஸ்', ar: 'بطاقة الصعود' },
    from: { en: 'From', hi: 'कहाँ से', ta: 'புறப்படும் இடம்', ar: 'من' },
    to: { en: 'To', hi: 'कहाँ तक', ta: 'சேருமிடம்', ar: 'إلى' },
    dates: { en: 'Dates', hi: 'तारीख़ें', ta: 'தேதிகள்', ar: 'التواريخ' },
    runs: { en: 'Runs', hi: 'समय', ta: 'நேரம்', ar: 'المواعيد' },
    pickup: { en: 'Pickup', hi: 'पिकअप', ta: 'ஏறும் இடம்', ar: 'نقطة الانطلاق' },
    admit: { en: 'Admit', hi: 'प्रवेश', ta: 'அனுமதி', ar: 'الركّاب' },
    bookingCode: { en: 'Booking code', hi: 'बुकिंग कोड', ta: 'முன்பதிவுக் குறியீடு', ar: 'رمز الحجز' },
    blessingsTitle: { en: 'Gifts & blessings', hi: 'उपहार और आशीर्वाद', ta: 'பரிசுகள் & ஆசீர்வாதங்கள்', ar: 'الهدايا والدعوات' },
    rsvpTitle: { en: 'Will you join us?', hi: 'क्या आप आएँगे?', ta: 'நீங்கள் வருவீர்களா?', ar: 'هل ستنضمون إلينا؟' },
    finaleLine: {
      en: "We can't wait to celebrate with you.",
      hi: 'आपके साथ जश्न मनाने का हमें बेसब्री से इंतज़ार है।',
      ta: 'உங்களுடன் கொண்டாட ஆவலுடன் காத்திருக்கிறோம்.',
      ar: 'لا نطيق الانتظار للاحتفال معكم.',
    },
    share: { en: 'Share the invitation', hi: 'निमंत्रण साझा करें', ta: 'அழைப்பைப் பகிர்', ar: 'شارك الدعوة' },
    rsvpBy: { en: 'Kindly reply by {date}', hi: 'कृपया {date} तक उत्तर दें', ta: '{date}க்குள் பதில் அளியுங்கள்', ar: 'نرجو الردّ قبل {date}' },
    yourName: { en: 'Your name', hi: 'आपका नाम', ta: 'உங்கள் பெயர்', ar: 'اسمكم' },
    yourReply: { en: 'Your reply', hi: 'आपका उत्तर', ta: 'உங்கள் பதில்', ar: 'ردّكم' },
    accept: { en: 'Joyfully accepts', hi: 'सहर्ष स्वीकार', ta: 'மகிழ்வுடன் வருகிறோம்', ar: 'نقبل بكل سرور' },
    decline: { en: 'Regretfully declines', hi: 'खेद सहित असमर्थ', ta: 'வருந்துகிறோம், வர இயலாது', ar: 'نعتذر بكل أسف' },
    whichEvents: { en: 'Which celebrations?', hi: 'किन समारोहों में?', ta: 'எந்தக் கொண்டாட்டங்களுக்கு?', ar: 'أيّ الاحتفالات؟' },
    party: { en: 'Guests, including you', hi: 'अतिथि, आपको मिलाकर', ta: 'உங்களையும் சேர்த்து விருந்தினர்', ar: 'عدد الضيوف، معكم' },
    fewer: { en: 'One guest fewer', hi: 'एक अतिथि कम', ta: 'ஒரு விருந்தினர் குறைவு', ar: 'ضيف أقل' },
    more: { en: 'One guest more', hi: 'एक अतिथि और', ta: 'ஒரு விருந்தினர் கூடுதல்', ar: 'ضيف إضافي' },
    dietary: { en: 'Dietary needs', hi: 'खान-पान की ज़रूरतें', ta: 'உணவுத் தேவைகள்', ar: 'احتياجات غذائية' },
    dietOther: { en: 'Anything else we should know?', hi: 'कुछ और जो हमें जानना चाहिए?', ta: 'நாங்கள் அறிய வேண்டியது வேறு ஏதேனும்?', ar: 'هل هناك ما يجب أن نعرفه أيضًا؟' },
    note: { en: 'A note for the couple', hi: 'नवदंपति के लिए संदेश', ta: 'மணமக்களுக்கு ஒரு குறிப்பு', ar: 'كلمة للعروسين' },
    send: { en: 'Seal & send', hi: 'मुहर लगाकर भेजें', ta: 'முத்திரையிட்டு அனுப்பு', ar: 'اختم وأرسل' },
    errName: { en: 'Please tell us your name.', hi: 'कृपया अपना नाम बताएँ।', ta: 'உங்கள் பெயரைச் சொல்லுங்கள்.', ar: 'يُرجى كتابة اسمكم.' },
    errReply: { en: 'Please let us know if you can come.', hi: 'कृपया बताएँ कि आप आ पाएँगे या नहीं।', ta: 'நீங்கள் வருவீர்களா என்று சொல்லுங்கள்.', ar: 'يُرجى إخبارنا إن كنتم ستحضرون.' },
    errEvents: { en: 'Choose at least one celebration.', hi: 'कम से कम एक समारोह चुनें।', ta: 'குறைந்தது ஒரு கொண்டாட்டத்தைத் தேர்ந்தெடுங்கள்.', ar: 'اختاروا احتفالًا واحدًا على الأقل.' },
    sending: { en: 'Sealing your reply…', hi: 'आपका उत्तर मुहरबंद हो रहा है…', ta: 'உங்கள் பதில் முத்திரையிடப்படுகிறது…', ar: 'جارٍ ختم ردّكم…' },
    received: { en: 'Received with love, {name}.', hi: 'प्यार सहित प्राप्त हुआ, {name}।', ta: 'அன்புடன் பெற்றுக்கொண்டோம், {name}.', ar: 'وصلنا ردّكم بكل محبة، {name}.' },
    sendFailed: { en: "Couldn't send. Try again.", hi: 'भेजा नहीं जा सका। फिर से कोशिश करें।', ta: 'அனுப்ப முடியவில்லை. மீண்டும் முயலுங்கள்.', ar: 'تعذّر الإرسال. حاولوا مرة أخرى.' },
    musicOn: { en: 'Play music', hi: 'संगीत चलाएँ', ta: 'இசையை இயக்கு', ar: 'شغّل الموسيقى' },
    musicOff: { en: 'Pause music', hi: 'संगीत रोकें', ta: 'இசையை நிறுத்து', ar: 'أوقف الموسيقى' },
    language: { en: 'Language', hi: 'भाषा', ta: 'மொழி', ar: 'اللغة' },
  },
};
