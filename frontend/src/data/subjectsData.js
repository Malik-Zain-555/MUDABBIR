// Mock data for the Subjects page (#18).
//
// Every record uses the exact v5 Oracle column names from
// database/02_mudabbir_schema_v5.sql (camelCase, as in the Logical Design), so
// the FastAPI routes can return the same shapes later. Components only use the
// async getters at the bottom of this file; wiring the API means changing the
// getter bodies to fetch(...) and nothing else.
//
// Quran text (`ayaat`) is copied from database/data/ayat.csv and translation.csv
// (Urdu = Jalandhry, translator 4; English = Saheeh International, translator 1).
// The Angels and Risalat ayaat and the Angels questions come from the team's
// sheets in docs/subject-specific-ayaat-and-tests/.

// ---------------------------------------------------------------------------
// UI copy
// ---------------------------------------------------------------------------

export const subjectsUi = {
  pageTitle: "Quranic Subjects",
  pageIntro:
    "Study the Quran one subject at a time: read the related ayaat, an AI-generated summary, and test what you have learned.",
  allCategories: "All",
  categoryFilterLabel: "Filter subjects by category",
  ayaatCount: (n) => `${n} ${n === 1 ? "ayah" : "ayaat"}`,
  openSubject: "Explore subject",
  emptyList: "No subjects in this category yet.",
  loading: "Loading…",
  backToList: "All subjects",
  notFoundTitle: "Subject not found",
  notFoundBody: "We couldn't find that subject. It may have been removed or the link may be wrong.",
  defineBy: "Defined by",
  descriptionTitle: "Basic Description",
  descriptionBadge: "AI-generated intro",
  ayaatTitle: "Related Ayaat",
  ayaatHint: "Sorted by relevance to this subject.",
  relevance: (score) => `${score}% relevant`,
  ayaatEmpty:"No approved ayaat for this subject yet.",
  readInReader: "Read more in the Quran reader",
  summaryTitle: "Subject Summary",
  summaryBadge: "AI generated",
  summaryEmpty: "The summary for this subject has not been generated yet.",
  summaryLanguages: [
    { key: "summaryEng", label: "EN", name: "English", lang: "en", dir: "ltr" },
    { key: "summaryUrdu", label: "UR", name: "Urdu", lang: "ur", dir: "rtl" },
    { key: "summaryText", label: "AR", name: "Arabic", lang: "ar", dir: "rtl" },
  ],
  readMore: "Read more",
  readLess: "Show less",
  quizTitle: (name) => `Test your understanding of ${name}`,
  quizIntro: (n) => `${n} multiple-choice ${n === 1 ? "question" : "questions"} from the related ayaat. Nothing is saved.`,
  quizEmpty: "Questions for this subject are being prepared.",
  quizStart: "Start the test",
  quizProgress: (i, n) => `Question ${i} of ${n}`,
  quizCorrect: "Correct!",
  quizIncorrect: "Not quite. The correct answer is highlighted.",
  quizNext: "Next question",
  quizFinish: "See my score",
  quizScore: (s, n) => `You scored ${s} out of ${n}`,
  quizRetry: "Try again",
};

// ---------------------------------------------------------------------------
// USERS (public fields only; never password or email)
// ---------------------------------------------------------------------------

export const scholars = [
  { userId: 101, userName: "Dr. Hafsa Rehman", photoURL: null, role: "SCHOLAR" },
  { userId: 102, userName: "Mufti Usman Tariq", photoURL: null, role: "SCHOLAR" },
  { userId: 103, userName: "Ustadh Bilal Ahmed", photoURL: null, role: "SCHOLAR" },
];

// ---------------------------------------------------------------------------
// SUBJECTS_CATEGORIES
// ---------------------------------------------------------------------------

export const subjectsCategories = [
  { categoryId: 1, categoryName: "Iman (Beliefs)", scholarId: 101, definitionDate: "2026-11-02" },
  { categoryId: 2, categoryName: "Akhlaq (Character)", scholarId: 102, definitionDate: "2026-11-04" },
  { categoryId: 3, categoryName: "Family and Society", scholarId: 103, definitionDate: "2026-11-06" },
];

// ---------------------------------------------------------------------------
// SUBJECTS
// ---------------------------------------------------------------------------

export const subjects = [
  {
    subjectId: 1,
    scholarId: 101,
    subjectName: "الآخرة",
    subjectNameEng: "Al-Akhirah (The Hereafter)",
    categoryId: 1,
    description:
      "Al-Akhirah is the life after death: the Day of Resurrection, the reckoning, and the final home in Paradise or the Fire. The Quran returns to it again and again, contrasting the short, distracting life of this world with the lasting life to come. It reminds every person that death is certain, that no deed is too small to be weighed, and that people were not created without purpose. Studying this subject helps a believer see daily choices in the light of their final return to Allah.",
    definitionDate: "2026-11-10",
  },
  {
    subjectId: 2,
    scholarId: 101,
    subjectName: "الملائكة",
    subjectNameEng: "Al-Mala'ikah (The Angels)",
    categoryId: 1,
    description:
      "Angels are a creation of Allah who carry out His commands without disobedience. Belief in them is a pillar of faith. The Quran names Jibreel and Mikael, describes angels as messengers with wings, and tells of the angels who record every word a person speaks. This subject gathers the ayaat that describe who the angels are, what they do, and why believing in them matters.",
    definitionDate: "2026-11-11",
  },
  {
    subjectId: 3,
    scholarId: 103,
    subjectName: "الرسالة",
    subjectNameEng: "Ar-Risalah (Prophethood)",
    categoryId: 1,
    description:
      "Risalah is Allah's way of guiding humanity through chosen messengers. The Quran explains the role of a messenger, the trust of conveying revelation, and the position of the Prophet Muhammad ﷺ as the messenger to all mankind and a mercy to the worlds. This subject looks at what the Quran says about the duties, humanity and mission of the messengers.",
    definitionDate: "2026-11-12",
  },
  {
    subjectId: 4,
    scholarId: 102,
    subjectName: "الصبر",
    subjectNameEng: "As-Sabr (Patience)",
    categoryId: 2,
    description:
      "Sabr is steadfastness: holding firm in obedience, away from sin, and through hardship. The Quran pairs patience with prayer as a source of help, promises that Allah is with the patient, and gives good news to those who say \"to Allah we belong and to Him we return\" when difficulty strikes.",
    definitionDate: "2026-11-14",
  },
  {
    subjectId: 5,
    scholarId: 102,
    subjectName: "الشكر",
    subjectNameEng: "Ash-Shukr (Gratitude)",
    categoryId: 2,
    description:
      "Shukr is recognising Allah's favours and responding with praise, obedience and good use of what He has given. The Quran promises increase for the grateful, reminds that gratitude benefits the one who is grateful, and notes that few of Allah's servants are truly thankful.",
    definitionDate: "2026-11-15",
  },
  {
    subjectId: 6,
    scholarId: 103,
    subjectName: "بر الوالدين",
    subjectNameEng: "Birr al-Walidayn (Kindness to Parents)",
    categoryId: 3,
    description:
      "Right after the command to worship Allah alone, the Quran commands good treatment of parents. It describes the hardship a mother bears, forbids even a word of irritation towards parents in their old age, and teaches a dua of mercy for them, while making clear that obedience to them never extends to associating partners with Allah.",
    definitionDate: "2026-11-17",
  },
  {
    subjectId: 7,
    scholarId: 103,
    subjectName: "العدل",
    subjectNameEng: "Al-Adl (Justice)",
    categoryId: 3,
    description:
      "Adl means giving every person their due. The Quran commands justice in judgement and testimony, even against oneself and one's relatives, and even towards people one dislikes. Messengers were sent with the Book and the balance so that people would uphold justice.",
    definitionDate: "2026-11-18",
  },
];

// ---------------------------------------------------------------------------
// SUBJECT_AYAAT (approvedBy and approvedAt are both set or both null)
// ---------------------------------------------------------------------------

const approved = (subjectId, ayatId, relevanceScore, approvedBy = 101) => ({
  subjectId,
  ayatId,
  relevanceScore,
  approvedBy,
  approvedAt: "2026-11-20T10:00:00Z",
});

export const subjectAyaat = [
  // 1. Al-Akhirah
  approved(1, 3185, 98),
  approved(1, 99007, 95),
  approved(1, 99008, 95),
  approved(1, 29064, 92),
  approved(1, 6032, 90),
  approved(1, 23115, 86),
  // Proposed but not yet approved: must not be shown.
  { subjectId: 1, ayatId: 2281, relevanceScore: 84, approvedBy: null, approvedAt: null },

  // 2. The Angels (order and ranking from the team's sheet)
  approved(2, 2034, 96),
  approved(2, 4136, 94),
  approved(2, 2097, 90),
  approved(2, 2098, 90),
  approved(2, 35001, 86),
  approved(2, 50017, 80),
  approved(2, 50018, 80),
  approved(2, 66006, 76),

  // 3. Risalah (from Ehtisham's sheet)
  approved(3, 3079, 95, 103),
  approved(3, 3144, 92, 103),
  approved(3, 3164, 92, 103),
  approved(3, 5067, 90, 103),
  approved(3, 7158, 88, 103),
  approved(3, 18110, 88, 103),
  approved(3, 21107, 85, 103),

  // 4. Patience
  approved(4, 2153, 97, 102),
  approved(4, 2155, 93, 102),
  approved(4, 2156, 93, 102),
  approved(4, 2157, 90, 102),
  approved(4, 39010, 88, 102),
  approved(4, 3200, 85, 102),
  approved(4, 103003, 80, 102),

  // 5. Gratitude
  approved(5, 14007, 97, 102),
  approved(5, 2152, 94, 102),
  approved(5, 31012, 92, 102),
  approved(5, 34013, 88, 102),
  approved(5, 16114, 84, 102),

  // 6. Kindness to parents
  approved(6, 17023, 98, 103),
  approved(6, 17024, 96, 103),
  approved(6, 31014, 93, 103),
  approved(6, 46015, 91, 103),
  approved(6, 29008, 87, 103),

  // 7. Justice
  approved(7, 4135, 97, 103),
  approved(7, 5008, 95, 103),
  approved(7, 4058, 93, 103),
  approved(7, 16090, 90, 103),
  approved(7, 57025, 86, 103),
];

// ---------------------------------------------------------------------------
// AYAAT (only the rows referenced above; copied from database/data/*.csv)
// ---------------------------------------------------------------------------

export const ayaat = [
  {"ayatId": 2034, "ayatNumber": 34, "surahNumber": 2, "arabicText": "وَإِذْ قُلْنَا لِلْمَلَائِكَةِ اسْجُدُوا لِآدَمَ فَسَجَدُوا إِلَّا إِبْلِيسَ أَبَى وَاسْتَكْبَرَ وَكَانَ مِنَ الْكَافِرِينَ", "translation": "اور جب ہم نے فرشتوں کو حکم دیا کہ آدم کے آگے سجدہ کرو تو وہ سجدے میں گر پڑے مگر شیطان نے انکار کیا اور غرور میں آکر کافر بن گیا", "translationEng": "And [mention] when We said to the angels, \"Prostrate before Adam\"; so they prostrated, except for Iblees. He refused and was arrogant and became of the disbelievers."},
  {"ayatId": 2097, "ayatNumber": 97, "surahNumber": 2, "arabicText": "قُلْ مَنْ كَانَ عَدُوًّا لِجِبْرِيلَ فَإِنَّهُ نَزَّلَهُ عَلَى قَلْبِكَ بِإِذْنِ اللَّهِ مُصَدِّقًا لِمَا بَيْنَ يَدَيْهِ وَهُدًى وَبُشْرَى لِلْمُؤْمِنِينَ", "translation": "کہہ دو کہ جو شخص جبرئیل کا دشمن ہو (اس کو غصے میں مر جانا چاہیئے) اس نے تو (یہ کتاب) خدا کے حکم سے تمہارے دل پر نازل کی ہے جو پہلی کتابوں کی تصدیق کرتی ہے، اور ایمان والوں کے لیے ہدایت اور بشارت ہے", "translationEng": "Say, \"Whoever is an enemy to Gabriel - it is [none but] he who has brought the Qur'an down upon your heart, [O Muhammad], by permission of Allah, confirming that which was before it and as guidance and good tidings for the believers.\""},
  {"ayatId": 2098, "ayatNumber": 98, "surahNumber": 2, "arabicText": "مَنْ كَانَ عَدُوًّا لِلَّهِ وَمَلَائِكَتِهِ وَرُسُلِهِ وَجِبْرِيلَ وَمِيكَالَ فَإِنَّ اللَّهَ عَدُوٌّ لِلْكَافِرِينَ", "translation": "جو شخص خدا کا اور اس کے فرشتوں کا اور اس کے پیغمبروں کا اور جبرئیل اور میکائیل کا دشمن ہو تو ایسے کافروں کا خدا دشمن ہے", "translationEng": "Whoever is an enemy to Allah and His angels and His messengers and Gabriel and Michael - then indeed, Allah is an enemy to the disbelievers."},
  {"ayatId": 2152, "ayatNumber": 152, "surahNumber": 2, "arabicText": "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ", "translation": "سو تم مجھے یاد کرو۔ میں تمہیں یاد کیا کروں گا۔ اور میرے احسان مانتے رہنا اور ناشکری نہ کرنا", "translationEng": "So remember Me; I will remember you. And be grateful to Me and do not deny Me."},
  {"ayatId": 2153, "ayatNumber": 153, "surahNumber": 2, "arabicText": "يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ", "translation": "اے ایمان والو صبر اور نماز سے مدد لیا کرو بےشک خدا صبر کرنے والوں کے ساتھ ہے", "translationEng": "O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient."},
  {"ayatId": 2155, "ayatNumber": 155, "surahNumber": 2, "arabicText": "وَلَنَبْلُوَنَّكُمْ بِشَيْءٍ مِنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ مِنَ الْأَمْوَالِ وَالْأَنْفُسِ وَالثَّمَرَاتِ وَبَشِّرِ الصَّابِرِينَ", "translation": "اور ہم کسی قدر خوف اور بھوک اور مال اور جانوں اور میوؤں کے نقصان سے تمہاری آزمائش کریں گے توصبر کرنے والوں کو (خدا کی خوشنودی کی) بشارت سنا دو", "translationEng": "And We will surely test you with something of fear and hunger and a loss of wealth and lives and fruits, but give good tidings to the patient,"},
  {"ayatId": 2156, "ayatNumber": 156, "surahNumber": 2, "arabicText": "الَّذِينَ إِذَا أَصَابَتْهُمْ مُصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ", "translation": "ان لوگوں پر جب کوئی مصیبت واقع ہوتی ہے تو کہتے ہیں کہ ہم خدا ہی کا مال ہیں اور اسی کی طرف لوٹ کر جانے والے ہیں", "translationEng": "Who, when disaster strikes them, say, \"Indeed we belong to Allah, and indeed to Him we will return.\""},
  {"ayatId": 2157, "ayatNumber": 157, "surahNumber": 2, "arabicText": "أُولَئِكَ عَلَيْهِمْ صَلَوَاتٌ مِنْ رَبِّهِمْ وَرَحْمَةٌ وَأُولَئِكَ هُمُ الْمُهْتَدُونَ", "translation": "یہی لوگ ہیں جن پر ان کے پروردگار کی مہربانی اور رحمت ہے۔ اور یہی سیدھے رستے پر ہیں", "translationEng": "Those are the ones upon whom are blessings from their Lord and mercy. And it is those who are the [rightly] guided."},
  {"ayatId": 2281, "ayatNumber": 281, "surahNumber": 2, "arabicText": "وَاتَّقُوا يَوْمًا تُرْجَعُونَ فِيهِ إِلَى اللَّهِ ثُمَّ تُوَفَّى كُلُّ نَفْسٍ مَا كَسَبَتْ وَهُمْ لَا يُظْلَمُونَ", "translation": "اور اس دن سے ڈرو جب کہ تم خدا کے حضور میں لوٹ کر جاؤ گے اور ہر شخص اپنے اعمال کا پورا پورا بدلہ پائے گا۔ اور کسی کا کچھ نقصان نہ ہوگا", "translationEng": "And fear a Day when you will be returned to Allah. Then every soul will be compensated for what it earned, and they will not be treated unjustly."},
  {"ayatId": 3079, "ayatNumber": 79, "surahNumber": 3, "arabicText": "مَا كَانَ لِبَشَرٍ أَنْ يُؤْتِيَهُ اللَّهُ الْكِتَابَ وَالْحُكْمَ وَالنُّبُوَّةَ ثُمَّ يَقُولَ لِلنَّاسِ كُونُوا عِبَادًا لِي مِنْ دُونِ اللَّهِ وَلَكِنْ كُونُوا رَبَّانِيِّينَ بِمَا كُنْتُمْ تُعَلِّمُونَ الْكِتَابَ وَبِمَا كُنْتُمْ تَدْرُسُونَ", "translation": "کسی آدمی کو شایاں نہیں کہ خدا تو اسے کتاب اور حکومت اور نبوت عطا فرمائے اور وہ لوگوں سے کہے کہ خدا کو چھوڑ کر میرے بندے ہو جاؤ بلکہ (اس کو یہ کہنا سزاوار ہے کہ اے اہلِ کتاب) تم (علمائے) ربانی ہو جاؤ کیونکہ تم کتابِ (خدا) پڑھتے پڑھاتے رہتے ہو", "translationEng": "It is not for a human [prophet] that Allah should give him the Scripture and authority and prophethood and then he would say to the people, \"Be servants to me rather than Allah,\" but [instead, he would say], \"Be pious scholars of the Lord because of what you have taught of the Scripture and because of what you have studied.\""},
  {"ayatId": 3144, "ayatNumber": 144, "surahNumber": 3, "arabicText": "وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ قَدْ خَلَتْ مِنْ قَبْلِهِ الرُّسُلُ أَفَإِنْ مَاتَ أَوْ قُتِلَ انْقَلَبْتُمْ عَلَى أَعْقَابِكُمْ وَمَنْ يَنْقَلِبْ عَلَى عَقِبَيْهِ فَلَنْ يَضُرَّ اللَّهَ شَيْئًا وَسَيَجْزِي اللَّهُ الشَّاكِرِينَ", "translation": "اور محمد (صلی الله علیہ وسلم) تو صرف (خدا کے) پیغمبر ہیں ان سے پہلے بھی بہت سے پیغمبر ہو گزرے ہیں بھلا اگر یہ مر جائیں یا مارے جائیں تو تم الٹے پاؤں پھر جاؤ؟ (یعنی مرتد ہو جاؤ؟) اور جو الٹے پاؤں پھر جائے گا تو خدا کا کچھ نقصان نہ کر سکے گا اور خدا شکر گزاروں کو (بڑا) ثواب دے گا", "translationEng": "Muhammad is not but a messenger. [Other] messengers have passed on before him. So if he was to die or be killed, would you turn back on your heels [to unbelief]? And he who turns back on his heels will never harm Allah at all; but Allah will reward the grateful."},
  {"ayatId": 3164, "ayatNumber": 164, "surahNumber": 3, "arabicText": "لَقَدْ مَنَّ اللَّهُ عَلَى الْمُؤْمِنِينَ إِذْ بَعَثَ فِيهِمْ رَسُولًا مِنْ أَنْفُسِهِمْ يَتْلُو عَلَيْهِمْ آيَاتِهِ وَيُزَكِّيهِمْ وَيُعَلِّمُهُمُ الْكِتَابَ وَالْحِكْمَةَ وَإِنْ كَانُوا مِنْ قَبْلُ لَفِي ضَلَالٍ مُبِينٍ", "translation": "خدا نے مومنوں پر بڑا احسان کیا ہے کہ ان میں انہیں میں سے ایک پیغمبر بھیجے۔ جو ان کو خدا کی آیتیں پڑھ پڑھ کر سناتے اور ان کو پاک کرتے اور (خدا کی) کتاب اور دانائی سکھاتے ہیں اور پہلے تو یہ لوگ صریح گمراہی میں تھے", "translationEng": "Certainly did Allah confer [great] favor upon the believers when He sent among them a Messenger from themselves, reciting to them His verses and purifying them and teaching them the Book and wisdom, although they had been before in manifest error."},
  {"ayatId": 3185, "ayatNumber": 185, "surahNumber": 3, "arabicText": "كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ وَإِنَّمَا تُوَفَّوْنَ أُجُورَكُمْ يَوْمَ الْقِيَامَةِ فَمَنْ زُحْزِحَ عَنِ النَّارِ وَأُدْخِلَ الْجَنَّةَ فَقَدْ فَازَ وَمَا الْحَيَاةُ الدُّنْيَا إِلَّا مَتَاعُ الْغُرُورِ", "translation": "ہر متنفس کو موت کا مزا چکھنا ہے اور تم کو قیامت کے دن تمہارے اعمال کا پورا پورا بدلا دیا جائے گا۔ تو جو شخص آتش جہنم سے دور رکھا گیا اور بہشت میں داخل کیا گیا وہ مراد کو پہنچ گیا اور دنیا کی زندگی تو دھوکے کا سامان ہے", "translationEng": "Every soul will taste death, and you will only be given your [full] compensation on the Day of Resurrection. So he who is drawn away from the Fire and admitted to Paradise has attained [his desire]. And what is the life of this world except the enjoyment of delusion."},
  {"ayatId": 3200, "ayatNumber": 200, "surahNumber": 3, "arabicText": "يَا أَيُّهَا الَّذِينَ آمَنُوا اصْبِرُوا وَصَابِرُوا وَرَابِطُوا وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُفْلِحُونَ", "translation": "اے اہل ایمان (کفار کے مقابلے میں) ثابت قدم رہو اور استقامت رکھو اور مورچوں پر جمے رہو اور خدا سے ڈرو تاکہ مراد حاصل کرو", "translationEng": "O you who have believed, persevere and endure and remain stationed and fear Allah that you may be successful."},
  {"ayatId": 4058, "ayatNumber": 58, "surahNumber": 4, "arabicText": "إِنَّ اللَّهَ يَأْمُرُكُمْ أَنْ تُؤَدُّوا الْأَمَانَاتِ إِلَى أَهْلِهَا وَإِذَا حَكَمْتُمْ بَيْنَ النَّاسِ أَنْ تَحْكُمُوا بِالْعَدْلِ إِنَّ اللَّهَ نِعِمَّا يَعِظُكُمْ بِهِ إِنَّ اللَّهَ كَانَ سَمِيعًا بَصِيرًا", "translation": "خدا تم کو حکم دیتا ہے کہ امانت والوں کی امانتیں ان کے حوالے کردیا کرو اور جب لوگوں میں فیصلہ کرنے لگو تو انصاف سے فیصلہ کیا کرو خدا تمہیں بہت خوب نصیحت کرتا ہے بےشک خدا سنتا اور دیکھتا ہے", "translationEng": "Indeed, Allah commands you to render trusts to whom they are due and when you judge between people to judge with justice. Excellent is that which Allah instructs you. Indeed, Allah is ever Hearing and Seeing."},
  {"ayatId": 4135, "ayatNumber": 135, "surahNumber": 4, "arabicText": "يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا قَوَّامِينَ بِالْقِسْطِ شُهَدَاءَ لِلَّهِ وَلَوْ عَلَى أَنْفُسِكُمْ أَوِ الْوَالِدَيْنِ وَالْأَقْرَبِينَ إِنْ يَكُنْ غَنِيًّا أَوْ فَقِيرًا فَاللَّهُ أَوْلَى بِهِمَا فَلَا تَتَّبِعُوا الْهَوَى أَنْ تَعْدِلُوا وَإِنْ تَلْوُوا أَوْ تُعْرِضُوا فَإِنَّ اللَّهَ كَانَ بِمَا تَعْمَلُونَ خَبِيرًا", "translation": "اے ایمان والو! انصاف پر قائم رہو اور خدا کے لئے سچی گواہی دو خواہ (اس میں) تمہارا یا تمہارےماں باپ اور رشتہ داروں کا نقصان ہی ہو۔ اگر کوئی امیر ہے یا فقیر تو خدا ان کا خیر خواہ ہے۔ تو تم خواہش نفس کے پیچھے چل کر عدل کو نہ چھوڑ دینا۔ اگر تم پیچیدا شہادت دو گے یا (شہادت سے) بچنا چاہو گے تو (جان رکھو) خدا تمہارے سب کاموں سے واقف ہے", "translationEng": "O you who have believed, be persistently standing firm in justice, witnesses for Allah, even if it be against yourselves or parents and relatives. Whether one is rich or poor, Allah is more worthy of both. So follow not [personal] inclination, lest you not be just. And if you distort [your testimony] or refuse [to give it], then indeed Allah is ever, with what you do, Acquainted."},
  {"ayatId": 4136, "ayatNumber": 136, "surahNumber": 4, "arabicText": "يَا أَيُّهَا الَّذِينَ آمَنُوا آمِنُوا بِاللَّهِ وَرَسُولِهِ وَالْكِتَابِ الَّذِي نَزَّلَ عَلَى رَسُولِهِ وَالْكِتَابِ الَّذِي أَنْزَلَ مِنْ قَبْلُ وَمَنْ يَكْفُرْ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الْآخِرِ فَقَدْ ضَلَّ ضَلَالًا بَعِيدًا", "translation": "مومنو! خدا پر اور اس کے رسول پر اور جو کتاب اس نے اپنی پیغمبر (آخرالزماں) پر نازل کی ہے اور جو کتابیں اس سے پہلے نازل کی تھیں سب پر ایمان لاؤ۔ اور جو شخص خدا اور اس کے فرشتوں اور اس کی کتابوں اور اس کے پیغمبروں اور روزقیامت سے انکار کرے وہ رستے سے بھٹک کر دور جا پڑا", "translationEng": "O you who have believed, believe in Allah and His Messenger and the Book that He sent down upon His Messenger and the Scripture which He sent down before. And whoever disbelieves in Allah, His angels, His books, His messengers, and the Last Day has certainly gone far astray."},
  {"ayatId": 5008, "ayatNumber": 8, "surahNumber": 5, "arabicText": "يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا قَوَّامِينَ لِلَّهِ شُهَدَاءَ بِالْقِسْطِ وَلَا يَجْرِمَنَّكُمْ شَنَآنُ قَوْمٍ عَلَى أَلَّا تَعْدِلُوا اعْدِلُوا هُوَ أَقْرَبُ لِلتَّقْوَى وَاتَّقُوا اللَّهَ إِنَّ اللَّهَ خَبِيرٌ بِمَا تَعْمَلُونَ", "translation": "اے ایمان والوں! خدا کے لیے انصاف کی گواہی دینے کے لیے کھڑے ہو جایا کرو۔ اور لوگوں کی دشمنی تم کو اس بات پر آمادہ نہ کرے کہ انصاف چھوڑ دو۔ انصاف کیا کرو کہ یہی پرہیزگاری کی بات ہے اور خدا سے ڈرتے رہو۔ کچھ شک نہیں کہ خدا تمہارے سب اعمال سے خبردار ہے", "translationEng": "O you who have believed, be persistently standing firm for Allah, witnesses in justice, and do not let the hatred of a people prevent you from being just. Be just; that is nearer to righteousness. And fear Allah; indeed, Allah is Acquainted with what you do."},
  {"ayatId": 5067, "ayatNumber": 67, "surahNumber": 5, "arabicText": "يَا أَيُّهَا الرَّسُولُ بَلِّغْ مَا أُنْزِلَ إِلَيْكَ مِنْ رَبِّكَ وَإِنْ لَمْ تَفْعَلْ فَمَا بَلَّغْتَ رِسَالَتَهُ وَاللَّهُ يَعْصِمُكَ مِنَ النَّاسِ إِنَّ اللَّهَ لَا يَهْدِي الْقَوْمَ الْكَافِرِينَ", "translation": "اے پیغمبر جو ارشادات خدا کی طرف سے تم پر نازل ہوئے ہیں سب لوگوں کو پہنچا دو اور اگر ایسا نہ کیا تو تم خدا کے پیغام پہنچانے میں قاصر رہے (یعنی پیغمبری کا فرض ادا نہ کیا) اور خدا تم کو لوگوں سے بچائے رکھے گا بیشک خدا منکروں کو ہدایت نہیں دیتا", "translationEng": "O Messenger, announce that which has been revealed to you from your Lord, and if you do not, then you have not conveyed His message. And Allah will protect you from the people. Indeed, Allah does not guide the disbelieving people."},
  {"ayatId": 6032, "ayatNumber": 32, "surahNumber": 6, "arabicText": "وَمَا الْحَيَاةُ الدُّنْيَا إِلَّا لَعِبٌ وَلَهْوٌ وَلَلدَّارُ الْآخِرَةُ خَيْرٌ لِلَّذِينَ يَتَّقُونَ أَفَلَا تَعْقِلُونَ", "translation": "اور دنیا کی زندگی تو ایک کھیل اور مشغولہ ہے۔ اور بہت اچھا گھر تو آخرت کا گھر ہے (یعنی) ان کے لئے جو (خدا سے) ڈرتے ہیں۔ کیا تم سمجھتے نہیں", "translationEng": "And the worldly life is not but amusement and diversion; but the home of the Hereafter is best for those who fear Allah, so will you not reason?"},
  {"ayatId": 7158, "ayatNumber": 158, "surahNumber": 7, "arabicText": "قُلْ يَا أَيُّهَا النَّاسُ إِنِّي رَسُولُ اللَّهِ إِلَيْكُمْ جَمِيعًا الَّذِي لَهُ مُلْكُ السَّمَاوَاتِ وَالْأَرْضِ لَا إِلَهَ إِلَّا هُوَ يُحْيِي وَيُمِيتُ فَآمِنُوا بِاللَّهِ وَرَسُولِهِ النَّبِيِّ الْأُمِّيِّ الَّذِي يُؤْمِنُ بِاللَّهِ وَكَلِمَاتِهِ وَاتَّبِعُوهُ لَعَلَّكُمْ تَهْتَدُونَ", "translation": "(اے محمدﷺ) کہہ دو کہ لوگو میں تم سب کی طرف خدا کا بھیجا ہوا (یعنی اس کا رسول) ہوں۔ (وہ) جو آسمانوں اور زمین کا بادشاہ ہے۔ اس کے سوا کوئی معبود نہیں وہی زندگانی بخشتا ہے اور وہی موت دیتا ہے۔ تو خدا پر اور اس کے رسول پیغمبر اُمی پر جو خدا پر اور اس کے تمام کلام پر ایمان رکھتے ہیں ایمان لاؤ اور ان کی پیروی کرو تاکہ ہدایت پاؤ", "translationEng": "Say, [O Muhammad], \"O mankind, indeed I am the Messenger of Allah to you all, [from Him] to whom belongs the dominion of the heavens and the earth. There is no deity except Him; He gives life and causes death.\" So believe in Allah and His Messenger, the unlettered prophet, who believes in Allah and His words, and follow him that you may be guided."},
  {"ayatId": 14007, "ayatNumber": 7, "surahNumber": 14, "arabicText": "وَإِذْ تَأَذَّنَ رَبُّكُمْ لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ وَلَئِنْ كَفَرْتُمْ إِنَّ عَذَابِي لَشَدِيدٌ", "translation": "اور جب تمہارے پروردگار نے (تم کو) آگاہ کیا کہ اگر شکر کرو گے تو میں تمہیں زیادہ دوں گا اور اگر ناشکری کرو گے تو (یاد رکھو کہ) میرا عذاب بھی سخت ہے", "translationEng": "And [remember] when your Lord proclaimed, 'If you are grateful, I will surely increase you [in favor]; but if you deny, indeed, My punishment is severe.' \""},
  {"ayatId": 16090, "ayatNumber": 90, "surahNumber": 16, "arabicText": "إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ وَإِيتَاءِ ذِي الْقُرْبَى وَيَنْهَى عَنِ الْفَحْشَاءِ وَالْمُنْكَرِ وَالْبَغْيِ يَعِظُكُمْ لَعَلَّكُمْ تَذَكَّرُونَ", "translation": "خدا تم کو انصاف اور احسان کرنے اور رشتہ داروں کو (خرچ سے مدد) دینے کا حکم دیتا ہے۔ اور بےحیائی اور نامعقول کاموں سے اور سرکشی سے منع کرتا ہے (اور) تمہیں نصیحت کرتا ہے تاکہ تم یاد رکھو", "translationEng": "Indeed, Allah orders justice and good conduct and giving to relatives and forbids immorality and bad conduct and oppression. He admonishes you that perhaps you will be reminded."},
  {"ayatId": 16114, "ayatNumber": 114, "surahNumber": 16, "arabicText": "فَكُلُوا مِمَّا رَزَقَكُمُ اللَّهُ حَلَالًا طَيِّبًا وَاشْكُرُوا نِعْمَتَ اللَّهِ إِنْ كُنْتُمْ إِيَّاهُ تَعْبُدُونَ", "translation": "پس خدا نے جو تم کو حلال طیّب رزق دیا ہے اسے کھاؤ۔ اور الله کی نعمتوں کا شکر کرو۔ اگر اسی کی عبادت کرتے ہو", "translationEng": "Then eat of what Allah has provided for you [which is] lawful and good. And be grateful for the favor of Allah, if it is [indeed] Him that you worship."},
  {"ayatId": 17023, "ayatNumber": 23, "surahNumber": 17, "arabicText": "وَقَضَى رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا إِمَّا يَبْلُغَنَّ عِنْدَكَ الْكِبَرَ أَحَدُهُمَا أَوْ كِلَاهُمَا فَلَا تَقُلْ لَهُمَا أُفٍّ وَلَا تَنْهَرْهُمَا وَقُلْ لَهُمَا قَوْلًا كَرِيمًا", "translation": "اور تمہارے پروردگار نے ارشاد فرمایا ہے کہ اس کے سوا کسی کی عبادت نہ کرو اور ماں باپ کے ساتھ بھلائی کرتے رہو۔ اگر ان میں سے ایک یا دونوں تمہارے سامنے بڑھاپے کو پہنچ جائیں تو اُن کو اُف تک نہ کہنا اور نہ انہیں جھڑکنا اور اُن سے بات ادب کے ساتھ کرنا", "translationEng": "And your Lord has decreed that you not worship except Him, and to parents, good treatment. Whether one or both of them reach old age [while] with you, say not to them [so much as], \"uff,\" and do not repel them but speak to them a noble word."},
  {"ayatId": 17024, "ayatNumber": 24, "surahNumber": 17, "arabicText": "وَاخْفِضْ لَهُمَا جَنَاحَ الذُّلِّ مِنَ الرَّحْمَةِ وَقُلْ رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا", "translation": "اور عجزو نیاز سے ان کے آگے جھکے رہو اور ان کے حق میں دعا کرو کہ اے پروردگار جیسا انہوں نے مجھے بچپن میں (شفقت سے) پرورش کیا ہے تو بھی اُن (کے حال) پر رحمت فرما", "translationEng": "And lower to them the wing of humility out of mercy and say, \"My Lord, have mercy upon them as they brought me up [when I was] small.\""},
  {"ayatId": 18110, "ayatNumber": 110, "surahNumber": 18, "arabicText": "قُلْ إِنَّمَا أَنَا بَشَرٌ مِثْلُكُمْ يُوحَى إِلَيَّ أَنَّمَا إِلَهُكُمْ إِلَهٌ وَاحِدٌ فَمَنْ كَانَ يَرْجُو لِقَاءَ رَبِّهِ فَلْيَعْمَلْ عَمَلًا صَالِحًا وَلَا يُشْرِكْ بِعِبَادَةِ رَبِّهِ أَحَدًا", "translation": "کہہ دو کہ میں تمہاری طرح کا ایک بشر ہوں۔ (البتہ) میری طرف وحی آتی ہے کہ تمہارا معبود (وہی) ایک معبود ہے۔ تو جو شخص اپنے پروردگار سے ملنے کی امید رکھے چاہیئے کہ عمل نیک کرے اور اپنے پروردگار کی عبادت میں کسی کو شریک نہ بنائے", "translationEng": "Say, \"I am only a man like you, to whom has been revealed that your god is one God. So whoever would hope for the meeting with his Lord - let him do righteous work and not associate in the worship of his Lord anyone.\""},
  {"ayatId": 21107, "ayatNumber": 107, "surahNumber": 21, "arabicText": "وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِلْعَالَمِينَ", "translation": "اور (اے محمدﷺ) ہم نے تم کو تمام جہان کے لئے رحمت (بنا کر) بھیجا ہے", "translationEng": "And We have not sent you, [O Muhammad], except as a mercy to the worlds."},
  {"ayatId": 23115, "ayatNumber": 115, "surahNumber": 23, "arabicText": "أَفَحَسِبْتُمْ أَنَّمَا خَلَقْنَاكُمْ عَبَثًا وَأَنَّكُمْ إِلَيْنَا لَا تُرْجَعُونَ", "translation": "کیا تم یہ خیال کرتے ہو کہ ہم نے تم کو بےفائدہ پیدا کیا ہے اور یہ تم ہماری طرف لوٹ کر نہیں آؤ گے؟", "translationEng": "Then did you think that We created you uselessly and that to Us you would not be returned?\""},
  {"ayatId": 29008, "ayatNumber": 8, "surahNumber": 29, "arabicText": "وَوَصَّيْنَا الْإِنْسَانَ بِوَالِدَيْهِ حُسْنًا وَإِنْ جَاهَدَاكَ لِتُشْرِكَ بِي مَا لَيْسَ لَكَ بِهِ عِلْمٌ فَلَا تُطِعْهُمَا إِلَيَّ مَرْجِعُكُمْ فَأُنَبِّئُكُمْ بِمَا كُنْتُمْ تَعْمَلُونَ", "translation": "اور ہم نے انسان کو اپنے ماں باپ کے ساتھ نیک سلوک کرنے کا حکم دیا ہے۔ (اے مخاطب) اگر تیرے ماں باپ تیرے درپے ہوں کہ تو میرے ساتھ کسی کو شریک بنائے جس کی حقیقت کی تجھے واقفیت نہیں۔ تو ان کا کہنا نہ مانیو۔ تم (سب) کو میری طرف لوٹ کر آنا ہے۔ پھر جو کچھ تم کرتے تھے میں تم کو جتا دوں گا", "translationEng": "And We have enjoined upon man goodness to parents. But if they endeavor to make you associate with Me that of which you have no knowledge, do not obey them. To Me is your return, and I will inform you about what you used to do."},
  {"ayatId": 29064, "ayatNumber": 64, "surahNumber": 29, "arabicText": "وَمَا هَذِهِ الْحَيَاةُ الدُّنْيَا إِلَّا لَهْوٌ وَلَعِبٌ وَإِنَّ الدَّارَ الْآخِرَةَ لَهِيَ الْحَيَوَانُ لَوْ كَانُوا يَعْلَمُونَ", "translation": "اور یہ دنیا کی زندگی تو صرف کھیل اور تماشہ ہے اور (ہمیشہ کی) زندگی (کا مقام) تو آخرت کا گھر ہے۔ کاش یہ (لوگ) سمجھتے", "translationEng": "And this worldly life is not but diversion and amusement. And indeed, the home of the Hereafter - that is the [eternal] life, if only they knew."},
  {"ayatId": 31012, "ayatNumber": 12, "surahNumber": 31, "arabicText": "وَلَقَدْ آتَيْنَا لُقْمَانَ الْحِكْمَةَ أَنِ اشْكُرْ لِلَّهِ وَمَنْ يَشْكُرْ فَإِنَّمَا يَشْكُرُ لِنَفْسِهِ وَمَنْ كَفَرَ فَإِنَّ اللَّهَ غَنِيٌّ حَمِيدٌ", "translation": "اور ہم نے لقمان کو دانائی بخشی۔ کہ خدا کا شکر کرو۔ اور جو شخص شکر کرتا ہے تو اپنے ہی فائدے کے لئے شکر کرتا ہے۔ اور جو ناشکری کرتا ہے تو خدا بھی بےپروا اور سزاوار حمد (وثنا) ہے", "translationEng": "And We had certainly given Luqman wisdom [and said], \"Be grateful to Allah.\" And whoever is grateful is grateful for [the benefit of] himself. And whoever denies [His favor] - then indeed, Allah is Free of need and Praiseworthy."},
  {"ayatId": 31014, "ayatNumber": 14, "surahNumber": 31, "arabicText": "وَوَصَّيْنَا الْإِنْسَانَ بِوَالِدَيْهِ حَمَلَتْهُ أُمُّهُ وَهْنًا عَلَى وَهْنٍ وَفِصَالُهُ فِي عَامَيْنِ أَنِ اشْكُرْ لِي وَلِوَالِدَيْكَ إِلَيَّ الْمَصِيرُ", "translation": "اور ہم نے انسان کو جسے اُس کی ماں تکلیف پر تکلیف سہہ کر پیٹ میں اُٹھائے رکھتی ہے (پھر اس کو دودھ پلاتی ہے) اور (آخرکار) دو برس میں اس کا دودھ چھڑانا ہوتا ہے (اپنے نیز) اس کے ماں باپ کے بارے میں تاکید کی ہے کہ میرا بھی شکر کرتا رہ اور اپنے ماں باپ کا بھی (کہ تم کو) میری ہی طرف لوٹ کر آنا ہے", "translationEng": "And We have enjoined upon man [care] for his parents. His mother carried him, [increasing her] in weakness upon weakness, and his weaning is in two years. Be grateful to Me and to your parents; to Me is the [final] destination."},
  {"ayatId": 34013, "ayatNumber": 13, "surahNumber": 34, "arabicText": "يَعْمَلُونَ لَهُ مَا يَشَاءُ مِنْ مَحَارِيبَ وَتَمَاثِيلَ وَجِفَانٍ كَالْجَوَابِ وَقُدُورٍ رَاسِيَاتٍ اعْمَلُوا آلَ دَاوُودَ شُكْرًا وَقَلِيلٌ مِنْ عِبَادِيَ الشَّكُورُ", "translation": "وہ جو چاہتے یہ ان کے لئے بناتے یعنی قلعے اور مجسمے اور (بڑے بڑے) لگن جیسے تالاب اور دیگیں جو ایک ہی جگہ رکھی رہیں۔ اے داؤد کی اولاد (میرا) شکر کرو اور میرے بندوں میں شکرگزار تھوڑے ہیں", "translationEng": "They made for him what he willed of elevated chambers, statues, bowls like reservoirs, and stationary kettles. [We said], \"Work, O family of David, in gratitude.\" And few of My servants are grateful."},
  {"ayatId": 35001, "ayatNumber": 1, "surahNumber": 35, "arabicText": "الْحَمْدُ لِلَّهِ فَاطِرِ السَّمَاوَاتِ وَالْأَرْضِ جَاعِلِ الْمَلَائِكَةِ رُسُلًا أُولِي أَجْنِحَةٍ مَثْنَى وَثُلَاثَ وَرُبَاعَ يَزِيدُ فِي الْخَلْقِ مَا يَشَاءُ إِنَّ اللَّهَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", "translation": "سب تعریف خدا ہی کو (سزاوار ہے) جو آسمانوں اور زمین کا پیدا کرنے والا (اور) فرشتوں کو قاصد بنانے والا ہے جن کے دو دو اور تین تین اور چار چار پر ہیں۔ وہ (اپنی) مخلوقات میں جو چاہتا ہے بڑھاتا ہے۔ بےشک خدا ہر چیز پر قادر ہے", "translationEng": "[All] praise is [due] to Allah, Creator of the heavens and the earth, [who] made the angels messengers having wings, two or three or four. He increases in creation what He wills. Indeed, Allah is over all things competent."},
  {"ayatId": 39010, "ayatNumber": 10, "surahNumber": 39, "arabicText": "قُلْ يَا عِبَادِ الَّذِينَ آمَنُوا اتَّقُوا رَبَّكُمْ لِلَّذِينَ أَحْسَنُوا فِي هَذِهِ الدُّنْيَا حَسَنَةٌ وَأَرْضُ اللَّهِ وَاسِعَةٌ إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُمْ بِغَيْرِ حِسَابٍ", "translation": "کہہ دو کہ اے میرے بندو جو ایمان لائے ہو اپنے پروردگار سے ڈرو۔ جنہوں نے اس دنیا میں نیکی کی ان کے لئے بھلائی ہے۔ اور خدا کی زمین کشادہ ہے۔ جو صبر کرنے والے ہیں ان کو بےشمار ثواب ملے گا", "translationEng": "Say, \"O My servants who have believed, fear your Lord. For those who do good in this world is good, and the earth of Allah is spacious. Indeed, the patient will be given their reward without account.\""},
  {"ayatId": 46015, "ayatNumber": 15, "surahNumber": 46, "arabicText": "وَوَصَّيْنَا الْإِنْسَانَ بِوَالِدَيْهِ إِحْسَانًا حَمَلَتْهُ أُمُّهُ كُرْهًا وَوَضَعَتْهُ كُرْهًا وَحَمْلُهُ وَفِصَالُهُ ثَلَاثُونَ شَهْرًا حَتَّى إِذَا بَلَغَ أَشُدَّهُ وَبَلَغَ أَرْبَعِينَ سَنَةً قَالَ رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَى وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَصْلِحْ لِي فِي ذُرِّيَّتِي إِنِّي تُبْتُ إِلَيْكَ وَإِنِّي مِنَ الْمُسْلِمِينَ", "translation": "اور ہم نے انسان کو اپنے والدین کے ساتھ بھلائی کرنے کا حکم دیا۔ اس کی ماں نے اس کو تکلیف سے پیٹ میں رکھا اور تکلیف ہی سے جنا۔ اور اس کا پیٹ میں رہنا اور دودھ چھوڑنا ڈھائی برس میں ہوتا ہے۔ یہاں تک کہ جب خوب جوان ہوتا ہے اور چالیس برس کو پہنچ جاتا ہے تو کہتا ہے کہ اے میرے پروردگار مجھے توفیق دے کہ تو نے جو احسان مجھ پر اور میرے ماں باپ پر کئے ہیں ان کا شکر گزار ہوں اور یہ کہ نیک عمل کروں جن کو تو پسند کرے۔ اور میرے لئے میری اولاد میں صلاح (وتقویٰ) دے۔ میں تیری طرف رجوع کرتا ہوں اور میں فرمانبرداروں میں ہوں", "translationEng": "And We have enjoined upon man, to his parents, good treatment. His mother carried him with hardship and gave birth to him with hardship, and his gestation and weaning [period] is thirty months. [He grows] until, when he reaches maturity and reaches [the age of] forty years, he says, \"My Lord, enable me to be grateful for Your favor which You have bestowed upon me and upon my parents and to work righteousness of which You will approve and make righteous for me my offspring. Indeed, I have repented to You, and indeed, I am of the Muslims.\""},
  {"ayatId": 50017, "ayatNumber": 17, "surahNumber": 50, "arabicText": "إِذْ يَتَلَقَّى الْمُتَلَقِّيَانِ عَنِ الْيَمِينِ وَعَنِ الشِّمَالِ قَعِيدٌ", "translation": "جب (وہ کوئی کام کرتا ہے تو) دو لکھنے والے جو دائیں بائیں بیٹھے ہیں، لکھ لیتے ہیں", "translationEng": "When the two receivers receive, seated on the right and on the left."},
  {"ayatId": 50018, "ayatNumber": 18, "surahNumber": 50, "arabicText": "مَا يَلْفِظُ مِنْ قَوْلٍ إِلَّا لَدَيْهِ رَقِيبٌ عَتِيدٌ", "translation": "کوئی بات اس کی زبان پر نہیں آتی مگر ایک نگہبان اس کے پاس تیار رہتا ہے", "translationEng": "Man does not utter any word except that with him is an observer prepared [to record]."},
  {"ayatId": 57025, "ayatNumber": 25, "surahNumber": 57, "arabicText": "لَقَدْ أَرْسَلْنَا رُسُلَنَا بِالْبَيِّنَاتِ وَأَنْزَلْنَا مَعَهُمُ الْكِتَابَ وَالْمِيزَانَ لِيَقُومَ النَّاسُ بِالْقِسْطِ وَأَنْزَلْنَا الْحَدِيدَ فِيهِ بَأْسٌ شَدِيدٌ وَمَنَافِعُ لِلنَّاسِ وَلِيَعْلَمَ اللَّهُ مَنْ يَنْصُرُهُ وَرُسُلَهُ بِالْغَيْبِ إِنَّ اللَّهَ قَوِيٌّ عَزِيزٌ", "translation": "ہم نے اپنے پیغمبروں کو کھلی نشانیاں دے کر بھیجا۔ اور اُن پر کتابیں نازل کیں اور ترازو (یعنی قواعد عدل) تاکہ لوگ انصاف پر قائم رہیں۔ اور لوہا پیدا کیا اس میں (اسلحہٴ جنگ کے لحاظ سے) خطرہ بھی شدید ہے۔ اور لوگوں کے لئے فائدے بھی ہیں اور اس لئے کہ جو لوگ بن دیکھے خدا اور اس کے پیغمبروں کی مدد کرتے ہیں خدا ان کو معلوم کرے۔ بےشک خدا قوی (اور) غالب ہے", "translationEng": "We have already sent Our messengers with clear evidences and sent down with them the Scripture and the balance that the people may maintain [their affairs] in justice. And We sent down iron, wherein is great military might and benefits for the people, and so that Allah may make evident those who support Him and His messengers unseen. Indeed, Allah is Powerful and Exalted in Might."},
  {"ayatId": 66006, "ayatNumber": 6, "surahNumber": 66, "arabicText": "يَا أَيُّهَا الَّذِينَ آمَنُوا قُوا أَنْفُسَكُمْ وَأَهْلِيكُمْ نَارًا وَقُودُهَا النَّاسُ وَالْحِجَارَةُ عَلَيْهَا مَلَائِكَةٌ غِلَاظٌ شِدَادٌ لَا يَعْصُونَ اللَّهَ مَا أَمَرَهُمْ وَيَفْعَلُونَ مَا يُؤْمَرُونَ", "translation": "مومنو! اپنے آپ کو اور اپنے اہل عیال کو آتش (جہنم) سے بچاؤ جس کا ایندھن آدمی اور پتھر ہیں اور جس پر تند خو اور سخت مزاج فرشتے (مقرر) ہیں جو ارشاد خدا ان کو فرماتا ہے اس کی نافرمانی نہیں کرتے اور جو حکم ان کو ملتا ہے اسے بجا لاتے ہیں", "translationEng": "O you who have believed, protect yourselves and your families from a Fire whose fuel is people and stones, over which are [appointed] angels, harsh and severe; they do not disobey Allah in what He commands them but do what they are commanded."},
  {"ayatId": 99007, "ayatNumber": 7, "surahNumber": 99, "arabicText": "فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ", "translation": "تو جس نے ذرہ بھر نیکی کی ہو گی وہ اس کو دیکھ لے گا", "translationEng": "So whoever does an atom's weight of good will see it,"},
  {"ayatId": 99008, "ayatNumber": 8, "surahNumber": 99, "arabicText": "وَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ", "translation": "اور جس نے ذرہ بھر برائی کی ہوگی وہ اسے دیکھ لے گا", "translationEng": "And whoever does an atom's weight of evil will see it."},
  {"ayatId": 103003, "ayatNumber": 3, "surahNumber": 103, "arabicText": "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ", "translation": "مگر وہ لوگ جو ایمان لائے اور نیک عمل کرتے رہے اور آپس میں حق (بات) کی تلقین اور صبر کی تاکید کرتے رہے", "translationEng": "Except for those who have believed and done righteous deeds and advised each other to truth and advised each other to patience."},
];

// ---------------------------------------------------------------------------
// SUBJECT_SUMMARY
// ---------------------------------------------------------------------------

export const subjectSummaries = [
  {
    summaryId: 1,
    summaryText:
      "يقدّم القرآن الكريم الآخرة على أنها الحياة الحقيقية الباقية، أما الحياة الدنيا فهي لعب ولهو ومتاع الغرور. كل نفس ذائقة الموت، وتُوفّى الأجور كاملة يوم القيامة. لم يُخلق الإنسان عبثًا، بل سيرجع إلى الله ويُجزى بما كسب دون ظلم، حتى مثقال ذرة من خير أو شر سيراه. فالإيمان بالآخرة يوجّه حياة المؤمن اليوم نحو المحاسبة والرجاء والاستعداد.",
    summaryEng:
      "The Quran presents the Hereafter as the true and lasting life, while the life of this world is described as amusement, diversion and the enjoyment of delusion (6:32, 29:64, 3:185). Every soul will taste death and be given its full compensation on the Day of Resurrection (3:185). People were not created without purpose; they will be returned to Allah (23:115) and repaid for what they earned without any injustice (2:281). Even an atom's weight of good or evil will be seen (99:7-8). Belief in the Hereafter therefore shapes how a believer lives today: with accountability, hope and preparation.",
    summaryUrdu:
      "قرآنِ کریم آخرت کو حقیقی اور ہمیشہ رہنے والی زندگی قرار دیتا ہے، جبکہ دنیا کی زندگی کو کھیل، تماشا اور دھوکے کا سامان کہا گیا ہے۔ ہر جان نے موت کا مزہ چکھنا ہے اور قیامت کے دن پورا پورا بدلہ دیا جائے گا۔ انسان کو بے مقصد پیدا نہیں کیا گیا، وہ اللہ کی طرف لوٹایا جائے گا اور اپنے اعمال کا بدلہ بغیر کسی ظلم کے پائے گا، یہاں تک کہ ذرہ برابر نیکی یا بدی بھی سامنے آ جائے گی۔ یوں آخرت پر ایمان مومن کی آج کی زندگی کو جواب دہی، امید اور تیاری کی طرف موڑ دیتا ہے۔",
    createdAt: "2026-11-21T09:30:00Z",
  },
  {
    summaryId: 2,
    summaryText:
      "الإيمان بالملائكة من أركان الإيمان، ومن كفر بهم فقد ضلّ ضلالًا بعيدًا. سجد الملائكة لآدم امتثالًا لأمر الله وأبى إبليس. نزّل جبريل القرآن على قلب النبي ﷺ، وذُكر جبريل وميكال بالاسم في القرآن. جعل الله الملائكة رسلًا أولي أجنحة مثنى وثلاث ورباع، ومنهم ملكان يكتبان كل قول يلفظه الإنسان، وملائكة على النار لا يعصون الله ما أمرهم.",
    summaryEng:
      "Belief in angels is part of faith, and whoever disbelieves in them has gone far astray (4:136). The angels obeyed Allah's command to prostrate before Adam, while Iblees refused (2:34). Jibreel brought the Quran down upon the heart of the Prophet ﷺ, and both Jibreel and Mikael are named in the Quran (2:97-98). Allah made the angels messengers with wings, two, three or four (35:1). Two angels record every word a person utters (50:17-18), and the angels over the Fire never disobey Allah (66:6).",
    summaryUrdu:
      "فرشتوں پر ایمان، ایمان کا حصہ ہے اور ان کا انکار کرنے والا دور کی گمراہی میں جا پڑتا ہے۔ فرشتوں نے اللہ کے حکم پر آدم کو سجدہ کیا جبکہ ابلیس نے انکار کیا۔ جبریل نے اللہ کے حکم سے قرآن نبی ﷺ کے دل پر اتارا، اور قرآن میں جبریل اور میکائیل کا نام لیا گیا ہے۔ اللہ نے فرشتوں کو دو دو، تین تین اور چار چار پروں والے پیغام رساں بنایا۔ دو فرشتے انسان کی ہر بات لکھتے ہیں، اور جہنم پر مقرر فرشتے کبھی اللہ کی نافرمانی نہیں کرتے۔",
    createdAt: "2026-11-21T09:45:00Z",
  },
  {
    summaryId: 3,
    summaryText:
      "أرسل الله الرسل لهداية الناس. ومحمد ﷺ رسول قد خلت من قبله الرسل، أُرسل إلى الناس جميعًا رحمةً للعالمين. يتلو عليهم آيات الله ويزكيهم ويعلمهم الكتاب والحكمة، وقد أُمر بتبليغ ما أُنزل إليه كاملًا. والنبي لا يدعو الناس إلى عبادة نفسه، بل هو بشر يوحى إليه.",
    summaryEng:
      "Allah sent messengers to guide people. Muhammad ﷺ is a messenger like those who passed on before him (3:144), sent to all of mankind (7:158) as a mercy to the worlds (21:107). He recites Allah's verses to the believers, purifies them and teaches them the Book and wisdom (3:164), and he was commanded to convey everything revealed to him (5:67). A prophet never asks people to worship him (3:79); he is a human being to whom revelation comes (18:110).",
    summaryUrdu:
      "اللہ نے لوگوں کی ہدایت کے لیے رسول بھیجے۔ محمد ﷺ اللہ کے رسول ہیں اور آپ سے پہلے بھی بہت سے رسول گزر چکے ہیں۔ آپ کو تمام انسانوں کی طرف اور سارے جہانوں کے لیے رحمت بنا کر بھیجا گیا۔ آپ لوگوں کو اللہ کی آیات سناتے، انہیں پاک کرتے اور کتاب و حکمت سکھاتے ہیں، اور آپ کو حکم دیا گیا کہ جو کچھ نازل ہوا وہ پورا پہنچا دیں۔ نبی کبھی لوگوں کو اپنی عبادت کی دعوت نہیں دیتا، بلکہ وہ ایک بشر ہے جس پر وحی آتی ہے۔",
    createdAt: "2026-11-21T10:00:00Z",
  },
];

// TODO: v5 has no SUBJECT_SUMMARY -> SUBJECTS link (no subjectId on
// SUBJECT_SUMMARY, no summaryId on SUBJECTS). This UI-only map stands in until
// a 05_ migration adds the column. Subjects missing here show "not generated yet".
export const summaryIdBySubjectId = { 1: 1, 2: 2, 3: 3 };

// ---------------------------------------------------------------------------
// AYAT_QUESTIONS (key: ayatId + questionNo)
// ---------------------------------------------------------------------------

export const ayatQuestions = [
  // 1. Al-Akhirah
  {
    ayatId: 3185,
    questionNo: 1,
    subjectId: 1,
    questionText: "According to Surah Aal-i-Imran (3:185), what will every soul taste?",
    correctAnswer: "Death",
    distractor1: "Hunger",
    distractor2: "Poverty",
    distractor3: "Sleep",
  },
  {
    ayatId: 3185,
    questionNo: 2,
    subjectId: 1,
    questionText: "According to Surah Aal-i-Imran (3:185), when will people be given their full compensation?",
    correctAnswer: "On the Day of Resurrection",
    distractor1: "In this worldly life",
    distractor2: "At the moment of death",
    distractor3: "In the grave",
  },
  {
    ayatId: 6032,
    questionNo: 1,
    subjectId: 1,
    questionText: "According to Surah Al-An'am (6:32), the home of the Hereafter is best for whom?",
    correctAnswer: "Those who fear Allah",
    distractor1: "Those who are wealthy",
    distractor2: "Those with many children",
    distractor3: "Everyone equally",
  },
  {
    ayatId: 29064,
    questionNo: 1,
    subjectId: 1,
    questionText: "According to Surah Al-Ankabut (29:64), what is the home of the Hereafter?",
    correctAnswer: "The [eternal] life",
    distractor1: "Diversion and amusement",
    distractor2: "A short resting place",
    distractor3: "A test like this world",
  },
  {
    ayatId: 23115,
    questionNo: 1,
    subjectId: 1,
    questionText:
      "In Surah Al-Mu'minun (23:115) Allah asks: did you think that We created you ___ and that to Us you would not be returned?",
    correctAnswer: "Uselessly",
    distractor1: "Alone",
    distractor2: "From clay",
    distractor3: "In stages",
  },
  {
    ayatId: 99007,
    questionNo: 1,
    subjectId: 1,
    questionText: "According to Surah Az-Zalzalah (99:7), whoever does an atom's weight of good will:",
    correctAnswer: "See it",
    distractor1: "Lose it",
    distractor2: "Forget it",
    distractor3: "Never be asked about it",
  },

  // 2. The Angels (from the team's sheet)
  {
    ayatId: 2034,
    questionNo: 1,
    subjectId: 2,
    questionText: "According to Surah Al-Baqarah (2:34), whom were the angels commanded to prostrate to?",
    correctAnswer: "Adam",
    distractor1: "Nuh",
    distractor2: "Jibreel",
    distractor3: "Iblis",
  },
  {
    ayatId: 2034,
    questionNo: 2,
    subjectId: 2,
    questionText: "According to Surah Al-Baqarah (2:34), who refused to prostrate and became one of the disbelievers?",
    correctAnswer: "Iblis",
    distractor1: "Jibreel",
    distractor2: "Mikael",
    distractor3: "Harut",
  },
  {
    ayatId: 4136,
    questionNo: 1,
    subjectId: 2,
    questionText:
      "According to Surah An-Nisa (4:136), what is the state of the one who disbelieves in Allah, His angels, His books, His messengers and the Last Day?",
    correctAnswer: "He has strayed far into error",
    distractor1: "He has committed only a minor sin",
    distractor2: "He will certainly be forgiven",
    distractor3: "He has lost only his wealth",
  },
  {
    ayatId: 2097,
    questionNo: 1,
    subjectId: 2,
    questionText: "According to Surah Al-Baqarah (2:97), upon whose heart did Jibreel bring down the Quran by Allah's permission?",
    correctAnswer: "The Prophet Muhammad (peace be upon him)",
    distractor1: "Musa (peace be upon him)",
    distractor2: "Isa (peace be upon him)",
    distractor3: "Ibrahim (peace be upon him)",
  },
  {
    ayatId: 2098,
    questionNo: 1,
    subjectId: 2,
    questionText: "Besides Jibreel, which angel is named in Surah Al-Baqarah (2:98)?",
    correctAnswer: "Mikael",
    distractor1: "Israfil",
    distractor2: "Munkar",
    distractor3: "Nakir",
  },
  {
    ayatId: 35001,
    questionNo: 1,
    subjectId: 2,
    questionText: "According to Surah Fatir (35:1), angels have wings in what numbers?",
    correctAnswer: "Two, three or four",
    distractor1: "One, two or three",
    distractor2: "Four, six or eight",
    distractor3: "Only two",
  },
  {
    ayatId: 50017,
    questionNo: 1,
    subjectId: 2,
    questionText: "According to Surah Qaf (50:17-18), how many angels sit recording a person's deeds?",
    correctAnswer: "Two",
    distractor1: "One",
    distractor2: "Three",
    distractor3: "Four",
  },
  {
    ayatId: 66006,
    questionNo: 1,
    subjectId: 2,
    questionText: "According to Surah At-Tahrim (66:6), how are the angels appointed over the Fire described?",
    correctAnswer: "Stern and severe; they never disobey Allah",
    distractor1: "Gentle and sometimes forgetful",
    distractor2: "Weak and few in number",
    distractor3: "They sometimes disobey Allah",
  },
];

// ---------------------------------------------------------------------------
// Getters (swap the bodies for fetch(`${import.meta.env.VITE_API_URL}/api/...`) later)
// ---------------------------------------------------------------------------

const resolve = (value) => Promise.resolve(structuredClone(value));
const isApproved = (row) => row.approvedBy != null && row.approvedAt != null;
const approvedCount = (subjectId) =>
  subjectAyaat.filter((r) => r.subjectId === subjectId && isApproved(r)).length;

export function getSubjectsCategories() {
  return resolve(subjectsCategories);
}

/** Subjects (optionally one category), each with its approved `ayaatCount`. */
export function getSubjects({ categoryId } = {}) {
  const rows = subjects
    .filter((s) => categoryId == null || s.categoryId === categoryId)
    .map((s) => ({ ...s, ayaatCount: approvedCount(s.subjectId) }));
  return resolve(rows);
}

/**
 * One subject with its category, scholar, approved ayaat (SUBJECT_AYAAT joined
 * to AYAAT, highest relevanceScore first) and summary. Resolves to null if the
 * subject doesn't exist.
 */
export function getSubjectById(subjectId) {
  const subject = subjects.find((s) => s.subjectId === subjectId);
  if (!subject) return resolve(null);

  const related = subjectAyaat
    .filter((r) => r.subjectId === subjectId && isApproved(r))
    .map((r) => ({ ...r, ...ayaat.find((a) => a.ayatId === r.ayatId) }))
    .sort((a, b) => b.relevanceScore - a.relevanceScore || a.ayatId - b.ayatId);

  const summaryId = summaryIdBySubjectId[subjectId];
  return resolve({
    subject,
    category: subjectsCategories.find((c) => c.categoryId === subject.categoryId) ?? null,
    scholar: scholars.find((u) => u.userId === subject.scholarId) ?? null,
    ayaat: related,
    summary: subjectSummaries.find((s) => s.summaryId === summaryId) ?? null,
  });
}

export function getSubjectQuestions(subjectId) {
  return resolve(ayatQuestions.filter((q) => q.subjectId === subjectId));
}
