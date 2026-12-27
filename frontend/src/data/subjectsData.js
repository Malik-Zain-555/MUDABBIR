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
];

// ---------------------------------------------------------------------------
// SUBJECTS
// ---------------------------------------------------------------------------

export const subjects = [
  {
    subjectId: 1,
    scholarId: 101,
    subjectName: "التوحيد",
    subjectNameEng: "At-Tawheed (Oneness of Allah)",
    categoryId: 1,
    description:
      "Tawheed is the belief that Allah is One: the only Lord who creates and sustains everything, the only One who deserves worship, and unique in His names and attributes. It is the first pillar of faith and the message of every messenger. The Quran states it plainly in Surah Al-Ikhlas and Ayat al-Kursi, and warns that associating partners with Allah is the one sin He does not forgive for whoever dies upon it. This subject gathers the ayaat that teach who Allah is and what it means to worship Him alone.",
    definitionDate: "2026-11-09",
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
    scholarId: 102,
    subjectName: "الصحف",
    subjectNameEng: "As-Suhuf (The Revealed Books)",
    categoryId: 1,
    description:
      "Allah sent down scriptures to guide people: the Suhuf of Ibrahim and Musa, the Tawrah, the Zabur, the Injeel, and finally the Quran, which confirms what came before it and stands as a criterion over it. Believing in all the revealed books is a pillar of faith. This subject looks at what the Quran says about each book, the guidance and light they carried, and why the Quran is the final, preserved revelation.",
    definitionDate: "2026-11-12",
  },
  {
    subjectId: 4,
    scholarId: 103,
    subjectName: "الرسالة",
    subjectNameEng: "Ar-Risalah (Prophethood)",
    categoryId: 1,
    description:
      "Risalah is Allah's way of guiding humanity through chosen messengers. The Quran explains the role of a messenger, the trust of conveying revelation, and the position of the Prophet Muhammad ﷺ as the messenger to all mankind and a mercy to the worlds. This subject looks at what the Quran says about the duties, humanity and mission of the messengers.",
    definitionDate: "2026-11-12",
  },
  {
    subjectId: 5,
    scholarId: 101,
    subjectName: "الآخرة",
    subjectNameEng: "Al-Akhirah (The Hereafter)",
    categoryId: 1,
    description:
      "Al-Akhirah is the life after death: the Day of Resurrection, the reckoning, and the final home in Paradise or the Fire. The Quran returns to it again and again, contrasting the short, distracting life of this world with the lasting life to come. It reminds every person that death is certain, that no deed is too small to be weighed, and that people were not created without purpose. Studying this subject helps a believer see daily choices in the light of their final return to Allah.",
    definitionDate: "2026-11-10",
  },
  {
    subjectId: 6,
    scholarId: 102,
    subjectName: "القدر",
    subjectNameEng: "Al-Qadr (Divine Decree)",
    categoryId: 1,
    description:
      "Al-Qadr is the belief that Allah knows, has written, wills and creates everything that happens, good and bad, in perfect measure. The Quran teaches that nothing strikes a person except what Allah has decreed, that every disaster was in a register before it happened, and that this belief brings calm: a believer does not despair over loss or become arrogant over gain. This subject gathers the ayaat on Allah's decree and how it shapes trust, effort and contentment.",
    definitionDate: "2026-11-14",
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
  // 1. At-Tawheed
  approved(1, 112001, 98),
  approved(1, 112002, 96),
  approved(1, 112003, 95),
  approved(1, 112004, 95),
  approved(1, 2255, 94),
  approved(1, 2163, 92),
  approved(1, 21022, 88),
  approved(1, 4048, 85),

  // 2. The Angels (order and ranking from the team's sheet)
  approved(2, 2034, 96),
  approved(2, 4136, 94),
  approved(2, 2097, 90),
  approved(2, 2098, 90),
  approved(2, 35001, 86),
  approved(2, 50017, 80),
  approved(2, 50018, 80),
  approved(2, 66006, 76),

  // 3. As-Suhuf (the revealed books)
  approved(3, 2285, 96, 102),
  approved(3, 5048, 94, 102),
  approved(3, 3003, 92, 102),
  approved(3, 5044, 90, 102),
  approved(3, 5046, 88, 102),
  approved(3, 4163, 86, 102),
  approved(3, 87018, 85, 102),
  approved(3, 87019, 85, 102),

  // 4. Risalah (from Ehtisham's sheet)
  approved(4, 3079, 95, 103),
  approved(4, 3144, 92, 103),
  approved(4, 3164, 92, 103),
  approved(4, 5067, 90, 103),
  approved(4, 7158, 88, 103),
  approved(4, 18110, 88, 103),
  approved(4, 21107, 85, 103),

  // 5. Al-Akhirah
  approved(5, 3185, 98),
  approved(5, 99007, 95),
  approved(5, 99008, 95),
  approved(5, 29064, 92),
  approved(5, 6032, 90),
  approved(5, 23115, 86),
  // Proposed but not yet approved: must not be shown.
  { subjectId: 5, ayatId: 2281, relevanceScore: 84, approvedBy: null, approvedAt: null },

  // 6. Al-Qadr (divine decree)
  approved(6, 54049, 98, 102),
  approved(6, 57022, 96, 102),
  approved(6, 9051, 94, 102),
  approved(6, 57023, 92, 102),
  approved(6, 25002, 90, 102),
  approved(6, 64011, 88, 102),
  approved(6, 65003, 86, 102),
  approved(6, 6059, 84, 102),
];

// ---------------------------------------------------------------------------
// AYAAT (only the rows referenced above; copied from database/data/*.csv)
// ---------------------------------------------------------------------------

export const ayaat = [
  {"ayatId": 2034, "ayatNumber": 34, "surahNumber": 2, "arabicText": "وَإِذْ قُلْنَا لِلْمَلَائِكَةِ اسْجُدُوا لِآدَمَ فَسَجَدُوا إِلَّا إِبْلِيسَ أَبَى وَاسْتَكْبَرَ وَكَانَ مِنَ الْكَافِرِينَ", "translation": "اور جب ہم نے فرشتوں کو حکم دیا کہ آدم کے آگے سجدہ کرو تو وہ سجدے میں گر پڑے مگر شیطان نے انکار کیا اور غرور میں آکر کافر بن گیا", "translationEng": "And [mention] when We said to the angels, \"Prostrate before Adam\"; so they prostrated, except for Iblees. He refused and was arrogant and became of the disbelievers."},
  {"ayatId": 2097, "ayatNumber": 97, "surahNumber": 2, "arabicText": "قُلْ مَنْ كَانَ عَدُوًّا لِجِبْرِيلَ فَإِنَّهُ نَزَّلَهُ عَلَى قَلْبِكَ بِإِذْنِ اللَّهِ مُصَدِّقًا لِمَا بَيْنَ يَدَيْهِ وَهُدًى وَبُشْرَى لِلْمُؤْمِنِينَ", "translation": "کہہ دو کہ جو شخص جبرئیل کا دشمن ہو (اس کو غصے میں مر جانا چاہیئے) اس نے تو (یہ کتاب) خدا کے حکم سے تمہارے دل پر نازل کی ہے جو پہلی کتابوں کی تصدیق کرتی ہے، اور ایمان والوں کے لیے ہدایت اور بشارت ہے", "translationEng": "Say, \"Whoever is an enemy to Gabriel - it is [none but] he who has brought the Qur'an down upon your heart, [O Muhammad], by permission of Allah, confirming that which was before it and as guidance and good tidings for the believers.\""},
  {"ayatId": 2098, "ayatNumber": 98, "surahNumber": 2, "arabicText": "مَنْ كَانَ عَدُوًّا لِلَّهِ وَمَلَائِكَتِهِ وَرُسُلِهِ وَجِبْرِيلَ وَمِيكَالَ فَإِنَّ اللَّهَ عَدُوٌّ لِلْكَافِرِينَ", "translation": "جو شخص خدا کا اور اس کے فرشتوں کا اور اس کے پیغمبروں کا اور جبرئیل اور میکائیل کا دشمن ہو تو ایسے کافروں کا خدا دشمن ہے", "translationEng": "Whoever is an enemy to Allah and His angels and His messengers and Gabriel and Michael - then indeed, Allah is an enemy to the disbelievers."},
  {"ayatId": 2163, "ayatNumber": 163, "surahNumber": 2, "arabicText": "وَإِلَهُكُمْ إِلَهٌ وَاحِدٌ لَا إِلَهَ إِلَّا هُوَ الرَّحْمَنُ الرَّحِيمُ", "translation": "اور (لوگو) تمہارا معبود خدائے واحد ہے اس بڑے مہربان (اور) رحم کرنے کے سوا کوئی عبادت کے لائق نہیں", "translationEng": "And your god is one God. There is no deity [worthy of worship] except Him, the Entirely Merciful, the Especially Merciful."},
  {"ayatId": 2255, "ayatNumber": 255, "surahNumber": 2, "arabicText": "اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ", "translation": "خدا (وہ معبود برحق ہے کہ) اس کے سوا کوئی عبادت کے لائق نہیں زندہ ہمیشہ رہنے والا اسے نہ اونگھ آتی ہے نہ نیند جو کچھ آسمانوں میں اور جو کچھ زمین میں ہیں سب اسی کا ہے کون ہے جو اس کی اجازت کے بغیر اس سے (کسی کی) سفارش کر سکے جو کچھ لوگوں کے روبرو ہو رہا ہے اور جو کچھ ان کے پیچھے ہوچکا ہے اسے سب معلوم ہے اور وہ اس کی معلومات میں سے کسی چیز پر دسترس حاصل نہیں کر سکتے ہاں جس قدر وہ چاہتا ہے (اسی قدر معلوم کرا دیتا ہے) اس کی بادشاہی (اور علم) آسمان اور زمین سب پر حاوی ہے اور اسے ان کی حفاظت کچھ بھی دشوار نہیں وہ بڑا عالی رتبہ اور جلیل القدر ہے", "translationEng": "Allah - there is no deity except Him, the Ever-Living, the Sustainer of [all] existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is [presently] before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursi extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great."},
  {"ayatId": 2281, "ayatNumber": 281, "surahNumber": 2, "arabicText": "وَاتَّقُوا يَوْمًا تُرْجَعُونَ فِيهِ إِلَى اللَّهِ ثُمَّ تُوَفَّى كُلُّ نَفْسٍ مَا كَسَبَتْ وَهُمْ لَا يُظْلَمُونَ", "translation": "اور اس دن سے ڈرو جب کہ تم خدا کے حضور میں لوٹ کر جاؤ گے اور ہر شخص اپنے اعمال کا پورا پورا بدلہ پائے گا۔ اور کسی کا کچھ نقصان نہ ہوگا", "translationEng": "And fear a Day when you will be returned to Allah. Then every soul will be compensated for what it earned, and they will not be treated unjustly."},
  {"ayatId": 2285, "ayatNumber": 285, "surahNumber": 2, "arabicText": "آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ وَقَالُوا سَمِعْنَا وَأَطَعْنَا غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ", "translation": "رسول (خدا) اس کتاب پر جو ان کے پروردگار کی طرف سے ان پر نازل ہوئی ایمان رکھتے ہیں اور مومن بھی۔ سب خدا پر اور اس کے فرشتوں پر اور اس کی کتابوں پر اور اس کے پیغمبروں پر ایمان رکھتے ہیں (اورکہتے ہیں کہ) ہم اس کے پیغمبروں سے کسی میں کچھ فرق نہیں کرتے اور وہ (خدا سے) عرض کرتے ہیں کہ ہم نے (تیرا حکم) سنا اور قبول کیا۔ اے پروردگار ہم تیری بخشش مانگتے ہیں اور تیری ہی طرف لوٹ کر جانا ہے", "translationEng": "The Messenger has believed in what was revealed to him from his Lord, and [so have] the believers. All of them have believed in Allah and His angels and His books and His messengers, [saying], \"We make no distinction between any of His messengers.\" And they say, \"We hear and we obey. [We seek] Your forgiveness, our Lord, and to You is the [final] destination.\""},
  {"ayatId": 3003, "ayatNumber": 3, "surahNumber": 3, "arabicText": "نَزَّلَ عَلَيْكَ الْكِتَابَ بِالْحَقِّ مُصَدِّقًا لِمَا بَيْنَ يَدَيْهِ وَأَنْزَلَ التَّوْرَاةَ وَالْإِنْجِيلَ", "translation": "اس نے (اے محمدﷺ) تم پر سچی کتاب نازل کی جو پہلی (آسمانی) کتابوں کی تصدیق کرتی ہے اور اسی نے تورات اور انجیل نازل کی", "translationEng": "He has sent down upon you, [O Muhammad], the Book in truth, confirming what was before it. And He revealed the Torah and the Gospel."},
  {"ayatId": 3079, "ayatNumber": 79, "surahNumber": 3, "arabicText": "مَا كَانَ لِبَشَرٍ أَنْ يُؤْتِيَهُ اللَّهُ الْكِتَابَ وَالْحُكْمَ وَالنُّبُوَّةَ ثُمَّ يَقُولَ لِلنَّاسِ كُونُوا عِبَادًا لِي مِنْ دُونِ اللَّهِ وَلَكِنْ كُونُوا رَبَّانِيِّينَ بِمَا كُنْتُمْ تُعَلِّمُونَ الْكِتَابَ وَبِمَا كُنْتُمْ تَدْرُسُونَ", "translation": "کسی آدمی کو شایاں نہیں کہ خدا تو اسے کتاب اور حکومت اور نبوت عطا فرمائے اور وہ لوگوں سے کہے کہ خدا کو چھوڑ کر میرے بندے ہو جاؤ بلکہ (اس کو یہ کہنا سزاوار ہے کہ اے اہلِ کتاب) تم (علمائے) ربانی ہو جاؤ کیونکہ تم کتابِ (خدا) پڑھتے پڑھاتے رہتے ہو", "translationEng": "It is not for a human [prophet] that Allah should give him the Scripture and authority and prophethood and then he would say to the people, \"Be servants to me rather than Allah,\" but [instead, he would say], \"Be pious scholars of the Lord because of what you have taught of the Scripture and because of what you have studied.\""},
  {"ayatId": 3144, "ayatNumber": 144, "surahNumber": 3, "arabicText": "وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ قَدْ خَلَتْ مِنْ قَبْلِهِ الرُّسُلُ أَفَإِنْ مَاتَ أَوْ قُتِلَ انْقَلَبْتُمْ عَلَى أَعْقَابِكُمْ وَمَنْ يَنْقَلِبْ عَلَى عَقِبَيْهِ فَلَنْ يَضُرَّ اللَّهَ شَيْئًا وَسَيَجْزِي اللَّهُ الشَّاكِرِينَ", "translation": "اور محمد (صلی الله علیہ وسلم) تو صرف (خدا کے) پیغمبر ہیں ان سے پہلے بھی بہت سے پیغمبر ہو گزرے ہیں بھلا اگر یہ مر جائیں یا مارے جائیں تو تم الٹے پاؤں پھر جاؤ؟ (یعنی مرتد ہو جاؤ؟) اور جو الٹے پاؤں پھر جائے گا تو خدا کا کچھ نقصان نہ کر سکے گا اور خدا شکر گزاروں کو (بڑا) ثواب دے گا", "translationEng": "Muhammad is not but a messenger. [Other] messengers have passed on before him. So if he was to die or be killed, would you turn back on your heels [to unbelief]? And he who turns back on his heels will never harm Allah at all; but Allah will reward the grateful."},
  {"ayatId": 3164, "ayatNumber": 164, "surahNumber": 3, "arabicText": "لَقَدْ مَنَّ اللَّهُ عَلَى الْمُؤْمِنِينَ إِذْ بَعَثَ فِيهِمْ رَسُولًا مِنْ أَنْفُسِهِمْ يَتْلُو عَلَيْهِمْ آيَاتِهِ وَيُزَكِّيهِمْ وَيُعَلِّمُهُمُ الْكِتَابَ وَالْحِكْمَةَ وَإِنْ كَانُوا مِنْ قَبْلُ لَفِي ضَلَالٍ مُبِينٍ", "translation": "خدا نے مومنوں پر بڑا احسان کیا ہے کہ ان میں انہیں میں سے ایک پیغمبر بھیجے۔ جو ان کو خدا کی آیتیں پڑھ پڑھ کر سناتے اور ان کو پاک کرتے اور (خدا کی) کتاب اور دانائی سکھاتے ہیں اور پہلے تو یہ لوگ صریح گمراہی میں تھے", "translationEng": "Certainly did Allah confer [great] favor upon the believers when He sent among them a Messenger from themselves, reciting to them His verses and purifying them and teaching them the Book and wisdom, although they had been before in manifest error."},
  {"ayatId": 3185, "ayatNumber": 185, "surahNumber": 3, "arabicText": "كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ وَإِنَّمَا تُوَفَّوْنَ أُجُورَكُمْ يَوْمَ الْقِيَامَةِ فَمَنْ زُحْزِحَ عَنِ النَّارِ وَأُدْخِلَ الْجَنَّةَ فَقَدْ فَازَ وَمَا الْحَيَاةُ الدُّنْيَا إِلَّا مَتَاعُ الْغُرُورِ", "translation": "ہر متنفس کو موت کا مزا چکھنا ہے اور تم کو قیامت کے دن تمہارے اعمال کا پورا پورا بدلا دیا جائے گا۔ تو جو شخص آتش جہنم سے دور رکھا گیا اور بہشت میں داخل کیا گیا وہ مراد کو پہنچ گیا اور دنیا کی زندگی تو دھوکے کا سامان ہے", "translationEng": "Every soul will taste death, and you will only be given your [full] compensation on the Day of Resurrection. So he who is drawn away from the Fire and admitted to Paradise has attained [his desire]. And what is the life of this world except the enjoyment of delusion."},
  {"ayatId": 4048, "ayatNumber": 48, "surahNumber": 4, "arabicText": "إِنَّ اللَّهَ لَا يَغْفِرُ أَنْ يُشْرَكَ بِهِ وَيَغْفِرُ مَا دُونَ ذَلِكَ لِمَنْ يَشَاءُ وَمَنْ يُشْرِكْ بِاللَّهِ فَقَدِ افْتَرَى إِثْمًا عَظِيمًا", "translation": "خدا اس گناہ کو نہیں بخشے گا کہ کسی کو اس کا شریک بنایا جائے اور اس کے سوا اور گناہ جس کو چاہے معاف کردے اور جس نے خدا کا شریک مقرر کیا اس نے بڑا بہتان باندھا", "translationEng": "Indeed, Allah does not forgive association with Him, but He forgives what is less than that for whom He wills. And he who associates others with Allah has certainly fabricated a tremendous sin."},
  {"ayatId": 4136, "ayatNumber": 136, "surahNumber": 4, "arabicText": "يَا أَيُّهَا الَّذِينَ آمَنُوا آمِنُوا بِاللَّهِ وَرَسُولِهِ وَالْكِتَابِ الَّذِي نَزَّلَ عَلَى رَسُولِهِ وَالْكِتَابِ الَّذِي أَنْزَلَ مِنْ قَبْلُ وَمَنْ يَكْفُرْ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الْآخِرِ فَقَدْ ضَلَّ ضَلَالًا بَعِيدًا", "translation": "مومنو! خدا پر اور اس کے رسول پر اور جو کتاب اس نے اپنی پیغمبر (آخرالزماں) پر نازل کی ہے اور جو کتابیں اس سے پہلے نازل کی تھیں سب پر ایمان لاؤ۔ اور جو شخص خدا اور اس کے فرشتوں اور اس کی کتابوں اور اس کے پیغمبروں اور روزقیامت سے انکار کرے وہ رستے سے بھٹک کر دور جا پڑا", "translationEng": "O you who have believed, believe in Allah and His Messenger and the Book that He sent down upon His Messenger and the Scripture which He sent down before. And whoever disbelieves in Allah, His angels, His books, His messengers, and the Last Day has certainly gone far astray."},
  {"ayatId": 4163, "ayatNumber": 163, "surahNumber": 4, "arabicText": "إِنَّا أَوْحَيْنَا إِلَيْكَ كَمَا أَوْحَيْنَا إِلَى نُوحٍ وَالنَّبِيِّينَ مِنْ بَعْدِهِ وَأَوْحَيْنَا إِلَى إِبْرَاهِيمَ وَإِسْمَاعِيلَ وَإِسْحَاقَ وَيَعْقُوبَ وَالْأَسْبَاطِ وَعِيسَى وَأَيُّوبَ وَيُونُسَ وَهَارُونَ وَسُلَيْمَانَ وَآتَيْنَا دَاوُودَ زَبُورًا", "translation": "(اے محمدﷺ) ہم نے تمہاری طرف اسی طرح وحی بھیجی ہے جس طرح نوح اور ان سے پچھلے پیغمبروں کی طرف بھیجی تھی۔ اور ابراہیم اور اسمعیل اور اسحاق اور یعقوب اور اولاد یعقوب اور عیسیٰ اور ایوب اور یونس اور ہارون اور سلیمان کی طرف بھی ہم نے وحی بھیجی تھی اور داؤد کو ہم نے زبور بھی عنایت کی تھی", "translationEng": "Indeed, We have revealed to you, [O Muhammad], as We revealed to Noah and the prophets after him. And we revealed to Abraham, Ishmael, Isaac, Jacob, the Descendants, Jesus, Job, Jonah, Aaron, and Solomon, and to David We gave the book [of Psalms]."},
  {"ayatId": 5044, "ayatNumber": 44, "surahNumber": 5, "arabicText": "إِنَّا أَنْزَلْنَا التَّوْرَاةَ فِيهَا هُدًى وَنُورٌ يَحْكُمُ بِهَا النَّبِيُّونَ الَّذِينَ أَسْلَمُوا لِلَّذِينَ هَادُوا وَالرَّبَّانِيُّونَ وَالْأَحْبَارُ بِمَا اسْتُحْفِظُوا مِنْ كِتَابِ اللَّهِ وَكَانُوا عَلَيْهِ شُهَدَاءَ فَلَا تَخْشَوُا النَّاسَ وَاخْشَوْنِ وَلَا تَشْتَرُوا بِآيَاتِي ثَمَنًا قَلِيلًا وَمَنْ لَمْ يَحْكُمْ بِمَا أَنْزَلَ اللَّهُ فَأُولَئِكَ هُمُ الْكَافِرُونَ", "translation": "بیشک ہم نے توریت نازل فرمائی جس میں ہدایت اور روشنی ہے اسی کے مطابق انبیاء جو (خدا کے) فرمانبردار تھے یہودیوں کو حکم دیتے رہے ہیں اور مشائخ اور علماء بھی کیونکہ وہ کتاب خدا کے نگہبان مقرر کیے گئے تھے اور اس پر گواہ تھے (یعنی حکم الہٰی کا یقین رکھتے تھے) تو تم لوگوں سے مت ڈرنا اور مجھی سے ڈرتے رہنا اور میری آیتوں کے بدلے تھوڑی سی قیمت نہ لینا اور جو خدا کے نازل فرمائے ہوئے احکام کے مطابق حکم نہ دے تو ایسے ہی لوگ کافر ہیں", "translationEng": "Indeed, We sent down the Torah, in which was guidance and light. The prophets who submitted [to Allah] judged by it for the Jews, as did the rabbis and scholars by that with which they were entrusted of the Scripture of Allah, and they were witnesses thereto. So do not fear the people but fear Me, and do not exchange My verses for a small price. And whoever does not judge by what Allah has revealed - then it is those who are the disbelievers."},
  {"ayatId": 5046, "ayatNumber": 46, "surahNumber": 5, "arabicText": "وَقَفَّيْنَا عَلَى آثَارِهِمْ بِعِيسَى ابْنِ مَرْيَمَ مُصَدِّقًا لِمَا بَيْنَ يَدَيْهِ مِنَ التَّوْرَاةِ وَآتَيْنَاهُ الْإِنْجِيلَ فِيهِ هُدًى وَنُورٌ وَمُصَدِّقًا لِمَا بَيْنَ يَدَيْهِ مِنَ التَّوْرَاةِ وَهُدًى وَمَوْعِظَةً لِلْمُتَّقِينَ", "translation": "اور ان پیغمبروں کے بعد انہی کے قدموں پر ہم نے عیسیٰ بن مریم کو بھیجا جو اپنے سے پہلے کی کتاب تورات کی تصدیق کرتے تھے اور ان کو انجیل عنایت کی جس میں ہدایت اور نور ہے اور تورات کی جو اس سے پہلی کتاب (ہے) تصدیق کرتی ہے اور پرہیزگاروں کو راہ بتاتی اور نصیحت کرتی ہے", "translationEng": "And We sent, following in their footsteps, Jesus, the son of Mary, confirming that which came before him in the Torah; and We gave him the Gospel, in which was guidance and light and confirming that which preceded it of the Torah as guidance and instruction for the righteous."},
  {"ayatId": 5048, "ayatNumber": 48, "surahNumber": 5, "arabicText": "وَأَنْزَلْنَا إِلَيْكَ الْكِتَابَ بِالْحَقِّ مُصَدِّقًا لِمَا بَيْنَ يَدَيْهِ مِنَ الْكِتَابِ وَمُهَيْمِنًا عَلَيْهِ فَاحْكُمْ بَيْنَهُمْ بِمَا أَنْزَلَ اللَّهُ وَلَا تَتَّبِعْ أَهْوَاءَهُمْ عَمَّا جَاءَكَ مِنَ الْحَقِّ لِكُلٍّ جَعَلْنَا مِنْكُمْ شِرْعَةً وَمِنْهَاجًا وَلَوْ شَاءَ اللَّهُ لَجَعَلَكُمْ أُمَّةً وَاحِدَةً وَلَكِنْ لِيَبْلُوَكُمْ فِي مَا آتَاكُمْ فَاسْتَبِقُوا الْخَيْرَاتِ إِلَى اللَّهِ مَرْجِعُكُمْ جَمِيعًا فَيُنَبِّئُكُمْ بِمَا كُنْتُمْ فِيهِ تَخْتَلِفُونَ", "translation": "اور (اے پیغمبر!) ہم نے تم پر سچی کتاب نازل کی ہے جو اپنے سے پہلی کتابوں کی تصدیق کرتی ہے اور ان (سب) پر شامل ہے تو جو حکم خدا نے نازل فرمایا ہے اس کے مطابق ان کا فیصلہ کرنا اور حق جو تمہارے پاس آچکا ہے اس کو چھوڑ کر ان کی خواہشوں کی پیروی نہ کرنا ہم نے تم میں سے ہر ایک (فرقے) کے لیے ایک دستور اور طریقہ مقرر کیا ہے اور اگر خدا چاہتا تو سب کو ایک ہی شریعت پر کر دیتا مگر جو حکم اس نے تم کو دیئے ہیں ان میں وہ تمہاری آزمائش کرنی چاہتا ہے سو نیک کاموں میں جلدی کرو تم سب کو خدا کی طرف لوٹ کر جانا ہے پھر جن باتوں میں تم کو اختلاف تھا وہ تم کو بتا دے گا", "translationEng": "And We have revealed to you, [O Muhammad], the Book in truth, confirming that which preceded it of the Scripture and as a criterion over it. So judge between them by what Allah has revealed and do not follow their inclinations away from what has come to you of the truth. To each of you We prescribed a law and a method. Had Allah willed, He would have made you one nation [united in religion], but [He intended] to test you in what He has given you; so race to [all that is] good. To Allah is your return all together, and He will [then] inform you concerning that over which you used to differ."},
  {"ayatId": 5067, "ayatNumber": 67, "surahNumber": 5, "arabicText": "يَا أَيُّهَا الرَّسُولُ بَلِّغْ مَا أُنْزِلَ إِلَيْكَ مِنْ رَبِّكَ وَإِنْ لَمْ تَفْعَلْ فَمَا بَلَّغْتَ رِسَالَتَهُ وَاللَّهُ يَعْصِمُكَ مِنَ النَّاسِ إِنَّ اللَّهَ لَا يَهْدِي الْقَوْمَ الْكَافِرِينَ", "translation": "اے پیغمبر جو ارشادات خدا کی طرف سے تم پر نازل ہوئے ہیں سب لوگوں کو پہنچا دو اور اگر ایسا نہ کیا تو تم خدا کے پیغام پہنچانے میں قاصر رہے (یعنی پیغمبری کا فرض ادا نہ کیا) اور خدا تم کو لوگوں سے بچائے رکھے گا بیشک خدا منکروں کو ہدایت نہیں دیتا", "translationEng": "O Messenger, announce that which has been revealed to you from your Lord, and if you do not, then you have not conveyed His message. And Allah will protect you from the people. Indeed, Allah does not guide the disbelieving people."},
  {"ayatId": 6032, "ayatNumber": 32, "surahNumber": 6, "arabicText": "وَمَا الْحَيَاةُ الدُّنْيَا إِلَّا لَعِبٌ وَلَهْوٌ وَلَلدَّارُ الْآخِرَةُ خَيْرٌ لِلَّذِينَ يَتَّقُونَ أَفَلَا تَعْقِلُونَ", "translation": "اور دنیا کی زندگی تو ایک کھیل اور مشغولہ ہے۔ اور بہت اچھا گھر تو آخرت کا گھر ہے (یعنی) ان کے لئے جو (خدا سے) ڈرتے ہیں۔ کیا تم سمجھتے نہیں", "translationEng": "And the worldly life is not but amusement and diversion; but the home of the Hereafter is best for those who fear Allah, so will you not reason?"},
  {"ayatId": 6059, "ayatNumber": 59, "surahNumber": 6, "arabicText": "وَعِنْدَهُ مَفَاتِحُ الْغَيْبِ لَا يَعْلَمُهَا إِلَّا هُوَ وَيَعْلَمُ مَا فِي الْبَرِّ وَالْبَحْرِ وَمَا تَسْقُطُ مِنْ وَرَقَةٍ إِلَّا يَعْلَمُهَا وَلَا حَبَّةٍ فِي ظُلُمَاتِ الْأَرْضِ وَلَا رَطْبٍ وَلَا يَابِسٍ إِلَّا فِي كِتَابٍ مُبِينٍ", "translation": "اور اسی کے پاس غیب کی کنجیاں ہیں جن کو اس کے سوا کوئی نہیں جانتا۔ اور اسے جنگلوں اور دریاؤں کی سب چیزوں کا علم ہے۔ اور کوئی پتہ نہیں جھڑتا مگر وہ اس کو جانتا ہے اور زمین کے اندھیروں میں کوئی دانہ اور کوئی ہری اور سوکھی چیز نہیں ہے مگر کتاب روشن میں (لکھی ہوئی) ہے", "translationEng": "And with Him are the keys of the unseen; none knows them except Him. And He knows what is on the land and in the sea. Not a leaf falls but that He knows it. And no grain is there within the darknesses of the earth and no moist or dry [thing] but that it is [written] in a clear record."},
  {"ayatId": 7158, "ayatNumber": 158, "surahNumber": 7, "arabicText": "قُلْ يَا أَيُّهَا النَّاسُ إِنِّي رَسُولُ اللَّهِ إِلَيْكُمْ جَمِيعًا الَّذِي لَهُ مُلْكُ السَّمَاوَاتِ وَالْأَرْضِ لَا إِلَهَ إِلَّا هُوَ يُحْيِي وَيُمِيتُ فَآمِنُوا بِاللَّهِ وَرَسُولِهِ النَّبِيِّ الْأُمِّيِّ الَّذِي يُؤْمِنُ بِاللَّهِ وَكَلِمَاتِهِ وَاتَّبِعُوهُ لَعَلَّكُمْ تَهْتَدُونَ", "translation": "(اے محمدﷺ) کہہ دو کہ لوگو میں تم سب کی طرف خدا کا بھیجا ہوا (یعنی اس کا رسول) ہوں۔ (وہ) جو آسمانوں اور زمین کا بادشاہ ہے۔ اس کے سوا کوئی معبود نہیں وہی زندگانی بخشتا ہے اور وہی موت دیتا ہے۔ تو خدا پر اور اس کے رسول پیغمبر اُمی پر جو خدا پر اور اس کے تمام کلام پر ایمان رکھتے ہیں ایمان لاؤ اور ان کی پیروی کرو تاکہ ہدایت پاؤ", "translationEng": "Say, [O Muhammad], \"O mankind, indeed I am the Messenger of Allah to you all, [from Him] to whom belongs the dominion of the heavens and the earth. There is no deity except Him; He gives life and causes death.\" So believe in Allah and His Messenger, the unlettered prophet, who believes in Allah and His words, and follow him that you may be guided."},
  {"ayatId": 9051, "ayatNumber": 51, "surahNumber": 9, "arabicText": "قُلْ لَنْ يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا هُوَ مَوْلَانَا وَعَلَى اللَّهِ فَلْيَتَوَكَّلِ الْمُؤْمِنُونَ", "translation": "کہہ دو کہ ہم کو کوئی مصیبت نہیں پہنچ سکتی بجز اس کے جو خدا نے ہمارے لیے لکھ دی ہو وہی ہمارا کارساز ہے۔ اور مومنوں کو خدا ہی کا بھروسہ رکھنا چاہیئے", "translationEng": "Say, \"Never will we be struck except by what Allah has decreed for us; He is our protector.\" And upon Allah let the believers rely."},
  {"ayatId": 18110, "ayatNumber": 110, "surahNumber": 18, "arabicText": "قُلْ إِنَّمَا أَنَا بَشَرٌ مِثْلُكُمْ يُوحَى إِلَيَّ أَنَّمَا إِلَهُكُمْ إِلَهٌ وَاحِدٌ فَمَنْ كَانَ يَرْجُو لِقَاءَ رَبِّهِ فَلْيَعْمَلْ عَمَلًا صَالِحًا وَلَا يُشْرِكْ بِعِبَادَةِ رَبِّهِ أَحَدًا", "translation": "کہہ دو کہ میں تمہاری طرح کا ایک بشر ہوں۔ (البتہ) میری طرف وحی آتی ہے کہ تمہارا معبود (وہی) ایک معبود ہے۔ تو جو شخص اپنے پروردگار سے ملنے کی امید رکھے چاہیئے کہ عمل نیک کرے اور اپنے پروردگار کی عبادت میں کسی کو شریک نہ بنائے", "translationEng": "Say, \"I am only a man like you, to whom has been revealed that your god is one God. So whoever would hope for the meeting with his Lord - let him do righteous work and not associate in the worship of his Lord anyone.\""},
  {"ayatId": 21022, "ayatNumber": 22, "surahNumber": 21, "arabicText": "لَوْ كَانَ فِيهِمَا آلِهَةٌ إِلَّا اللَّهُ لَفَسَدَتَا فَسُبْحَانَ اللَّهِ رَبِّ الْعَرْشِ عَمَّا يَصِفُونَ", "translation": "اگر آسمان اور زمین میں خدا کے سوا اور معبود ہوتے تو زمین وآسمان درہم برہم ہوجاتے۔ جو باتیں یہ لوگ بتاتے ہیں خدائے مالک عرش ان سے پاک ہے", "translationEng": "Had there been within the heavens and earth gods besides Allah, they both would have been ruined. So exalted is Allah, Lord of the Throne, above what they describe."},
  {"ayatId": 21107, "ayatNumber": 107, "surahNumber": 21, "arabicText": "وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِلْعَالَمِينَ", "translation": "اور (اے محمدﷺ) ہم نے تم کو تمام جہان کے لئے رحمت (بنا کر) بھیجا ہے", "translationEng": "And We have not sent you, [O Muhammad], except as a mercy to the worlds."},
  {"ayatId": 23115, "ayatNumber": 115, "surahNumber": 23, "arabicText": "أَفَحَسِبْتُمْ أَنَّمَا خَلَقْنَاكُمْ عَبَثًا وَأَنَّكُمْ إِلَيْنَا لَا تُرْجَعُونَ", "translation": "کیا تم یہ خیال کرتے ہو کہ ہم نے تم کو بےفائدہ پیدا کیا ہے اور یہ تم ہماری طرف لوٹ کر نہیں آؤ گے؟", "translationEng": "Then did you think that We created you uselessly and that to Us you would not be returned?\""},
  {"ayatId": 25002, "ayatNumber": 2, "surahNumber": 25, "arabicText": "الَّذِي لَهُ مُلْكُ السَّمَاوَاتِ وَالْأَرْضِ وَلَمْ يَتَّخِذْ وَلَدًا وَلَمْ يَكُنْ لَهُ شَرِيكٌ فِي الْمُلْكِ وَخَلَقَ كُلَّ شَيْءٍ فَقَدَّرَهُ تَقْدِيرًا", "translation": "وہی کہ آسمان اور زمین کی بادشاہی اسی کی ہے اور جس نے (کسی کو) بیٹا نہیں بنایا اور جس کا بادشاہی میں کوئی شریک نہیں اور جس نے ہر چیز کو پیدا کیا اور پھر اس کا ایک اندازہ ٹھہرایا", "translationEng": "He to whom belongs the dominion of the heavens and the earth and who has not taken a son and has not had a partner in dominion and has created each thing and determined it with [precise] determination."},
  {"ayatId": 29064, "ayatNumber": 64, "surahNumber": 29, "arabicText": "وَمَا هَذِهِ الْحَيَاةُ الدُّنْيَا إِلَّا لَهْوٌ وَلَعِبٌ وَإِنَّ الدَّارَ الْآخِرَةَ لَهِيَ الْحَيَوَانُ لَوْ كَانُوا يَعْلَمُونَ", "translation": "اور یہ دنیا کی زندگی تو صرف کھیل اور تماشہ ہے اور (ہمیشہ کی) زندگی (کا مقام) تو آخرت کا گھر ہے۔ کاش یہ (لوگ) سمجھتے", "translationEng": "And this worldly life is not but diversion and amusement. And indeed, the home of the Hereafter - that is the [eternal] life, if only they knew."},
  {"ayatId": 35001, "ayatNumber": 1, "surahNumber": 35, "arabicText": "الْحَمْدُ لِلَّهِ فَاطِرِ السَّمَاوَاتِ وَالْأَرْضِ جَاعِلِ الْمَلَائِكَةِ رُسُلًا أُولِي أَجْنِحَةٍ مَثْنَى وَثُلَاثَ وَرُبَاعَ يَزِيدُ فِي الْخَلْقِ مَا يَشَاءُ إِنَّ اللَّهَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", "translation": "سب تعریف خدا ہی کو (سزاوار ہے) جو آسمانوں اور زمین کا پیدا کرنے والا (اور) فرشتوں کو قاصد بنانے والا ہے جن کے دو دو اور تین تین اور چار چار پر ہیں۔ وہ (اپنی) مخلوقات میں جو چاہتا ہے بڑھاتا ہے۔ بےشک خدا ہر چیز پر قادر ہے", "translationEng": "[All] praise is [due] to Allah, Creator of the heavens and the earth, [who] made the angels messengers having wings, two or three or four. He increases in creation what He wills. Indeed, Allah is over all things competent."},
  {"ayatId": 50017, "ayatNumber": 17, "surahNumber": 50, "arabicText": "إِذْ يَتَلَقَّى الْمُتَلَقِّيَانِ عَنِ الْيَمِينِ وَعَنِ الشِّمَالِ قَعِيدٌ", "translation": "جب (وہ کوئی کام کرتا ہے تو) دو لکھنے والے جو دائیں بائیں بیٹھے ہیں، لکھ لیتے ہیں", "translationEng": "When the two receivers receive, seated on the right and on the left."},
  {"ayatId": 50018, "ayatNumber": 18, "surahNumber": 50, "arabicText": "مَا يَلْفِظُ مِنْ قَوْلٍ إِلَّا لَدَيْهِ رَقِيبٌ عَتِيدٌ", "translation": "کوئی بات اس کی زبان پر نہیں آتی مگر ایک نگہبان اس کے پاس تیار رہتا ہے", "translationEng": "Man does not utter any word except that with him is an observer prepared [to record]."},
  {"ayatId": 54049, "ayatNumber": 49, "surahNumber": 54, "arabicText": "إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ", "translation": "ہم نے ہر چیز اندازہٴ مقرر کے ساتھ پیدا کی ہے", "translationEng": "Indeed, all things We created with predestination."},
  {"ayatId": 57022, "ayatNumber": 22, "surahNumber": 57, "arabicText": "مَا أَصَابَ مِنْ مُصِيبَةٍ فِي الْأَرْضِ وَلَا فِي أَنْفُسِكُمْ إِلَّا فِي كِتَابٍ مِنْ قَبْلِ أَنْ نَبْرَأَهَا إِنَّ ذَلِكَ عَلَى اللَّهِ يَسِيرٌ", "translation": "کوئی مصیبت ملک پر اور خود تم پر نہیں پڑتی مگر پیشتر اس کے کہ ہم اس کو پیدا کریں ایک کتاب میں (لکھی ہوئی) ہے۔ (اور) یہ (کام) خدا کو آسان ہے", "translationEng": "No disaster strikes upon the earth or among yourselves except that it is in a register before We bring it into being - indeed that, for Allah, is easy -"},
  {"ayatId": 57023, "ayatNumber": 23, "surahNumber": 57, "arabicText": "لِكَيْلَا تَأْسَوْا عَلَى مَا فَاتَكُمْ وَلَا تَفْرَحُوا بِمَا آتَاكُمْ وَاللَّهُ لَا يُحِبُّ كُلَّ مُخْتَالٍ فَخُورٍ", "translation": "تاکہ جو (مطلب) تم سے فوت ہوگیا ہو اس کا غم نہ کھایا کرو اور جو تم کو اس نے دیا ہو اس پر اترایا نہ کرو۔ اور خدا کسی اترانے اور شیخی بگھارنے والے کو دوست نہیں رکھتا", "translationEng": "In order that you not despair over what has eluded you and not exult [in pride] over what He has given you. And Allah does not like everyone self-deluded and boastful -"},
  {"ayatId": 64011, "ayatNumber": 11, "surahNumber": 64, "arabicText": "مَا أَصَابَ مِنْ مُصِيبَةٍ إِلَّا بِإِذْنِ اللَّهِ وَمَنْ يُؤْمِنْ بِاللَّهِ يَهْدِ قَلْبَهُ وَاللَّهُ بِكُلِّ شَيْءٍ عَلِيمٌ", "translation": "کوئی مصیبت نازل نہیں ہوتی مگر خدا کے حکم سے۔ اور جو شخص خدا پر ایمان لاتا ہے وہ اس کے دل کو ہدایت دیتا ہے۔ اور خدا ہر چیز سے باخبر ہے", "translationEng": "No disaster strikes except by permission of Allah. And whoever believes in Allah - He will guide his heart. And Allah is Knowing of all things."},
  {"ayatId": 65003, "ayatNumber": 3, "surahNumber": 65, "arabicText": "وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ قَدْ جَعَلَ اللَّهُ لِكُلِّ شَيْءٍ قَدْرًا", "translation": "اور اس کو ایسی جگہ سے رزق دے گا جہاں سے (وہم و) گمان بھی نہ ہو۔ اور جو خدا پر بھروسہ رکھے گا تو وہ اس کو کفایت کرے گا۔ خدا اپنے کام کو (جو وہ کرنا چاہتا ہے) پورا کردیتا ہے۔ خدا نے ہر چیز کا اندازہ مقرر کر رکھا ہے", "translationEng": "And will provide for him from where he does not expect. And whoever relies upon Allah - then He is sufficient for him. Indeed, Allah will accomplish His purpose. Allah has already set for everything a [decreed] extent."},
  {"ayatId": 66006, "ayatNumber": 6, "surahNumber": 66, "arabicText": "يَا أَيُّهَا الَّذِينَ آمَنُوا قُوا أَنْفُسَكُمْ وَأَهْلِيكُمْ نَارًا وَقُودُهَا النَّاسُ وَالْحِجَارَةُ عَلَيْهَا مَلَائِكَةٌ غِلَاظٌ شِدَادٌ لَا يَعْصُونَ اللَّهَ مَا أَمَرَهُمْ وَيَفْعَلُونَ مَا يُؤْمَرُونَ", "translation": "مومنو! اپنے آپ کو اور اپنے اہل عیال کو آتش (جہنم) سے بچاؤ جس کا ایندھن آدمی اور پتھر ہیں اور جس پر تند خو اور سخت مزاج فرشتے (مقرر) ہیں جو ارشاد خدا ان کو فرماتا ہے اس کی نافرمانی نہیں کرتے اور جو حکم ان کو ملتا ہے اسے بجا لاتے ہیں", "translationEng": "O you who have believed, protect yourselves and your families from a Fire whose fuel is people and stones, over which are [appointed] angels, harsh and severe; they do not disobey Allah in what He commands them but do what they are commanded."},
  {"ayatId": 87018, "ayatNumber": 18, "surahNumber": 87, "arabicText": "إِنَّ هَذَا لَفِي الصُّحُفِ الْأُولَى", "translation": "یہ بات پہلے صحیفوں میں (مرقوم) ہے", "translationEng": "Indeed, this is in the former scriptures,"},
  {"ayatId": 87019, "ayatNumber": 19, "surahNumber": 87, "arabicText": "صُحُفِ إِبْرَاهِيمَ وَمُوسَى", "translation": "(یعنی) ابراہیم اور موسیٰ کے صحیفوں میں", "translationEng": "The scriptures of Abraham and Moses."},
  {"ayatId": 99007, "ayatNumber": 7, "surahNumber": 99, "arabicText": "فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ", "translation": "تو جس نے ذرہ بھر نیکی کی ہو گی وہ اس کو دیکھ لے گا", "translationEng": "So whoever does an atom's weight of good will see it,"},
  {"ayatId": 99008, "ayatNumber": 8, "surahNumber": 99, "arabicText": "وَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ", "translation": "اور جس نے ذرہ بھر برائی کی ہوگی وہ اسے دیکھ لے گا", "translationEng": "And whoever does an atom's weight of evil will see it."},
  {"ayatId": 112001, "ayatNumber": 1, "surahNumber": 112, "arabicText": "قُلْ هُوَ اللَّهُ أَحَدٌ", "translation": "کہو کہ وہ (ذات پاک جس کا نام) الله (ہے) ایک ہے", "translationEng": "Say, \"He is Allah, [who is] One,"},
  {"ayatId": 112002, "ayatNumber": 2, "surahNumber": 112, "arabicText": "اللَّهُ الصَّمَدُ", "translation": "معبود برحق جو بےنیاز ہے", "translationEng": "Allah, the Eternal Refuge."},
  {"ayatId": 112003, "ayatNumber": 3, "surahNumber": 112, "arabicText": "لَمْ يَلِدْ وَلَمْ يُولَدْ", "translation": "نہ کسی کا باپ ہے اور نہ کسی کا بیٹا", "translationEng": "He neither begets nor is born,"},
  {"ayatId": 112004, "ayatNumber": 4, "surahNumber": 112, "arabicText": "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ", "translation": "اور کوئی اس کا ہمسر نہیں", "translationEng": "Nor is there to Him any equivalent.\""},
];

// ---------------------------------------------------------------------------
// SUBJECT_SUMMARY
// ---------------------------------------------------------------------------

export const subjectSummaries = [
  {
    summaryId: 1,
    summaryText:
      "الله واحد صمد، لم يلد ولم يولد، وليس له شريك ولا كفو (112:1-4؛ 17:111). ولو كان في السماوات والأرض آلهة إلا الله لفسدتا (21:22؛ 23:91). والذي يخلق وينزل المطر ويجيب المضطر ويهدي في الظلمات هو وحده المستحق للعبادة (27:60-64). أما المعبودات الباطلة فلا تخلق شيئًا ولو ذبابًا (25:3؛ 22:73). وقد نُهي أهل الكتاب عن الغلو وعن تأليه المخلوق (4:171؛ 5:17؛ 9:31).",
    summaryEng:
      "Allah is One and the Eternal Refuge. He has no child, no parent, no partner and no equal (112:1-4; 17:111). Had there been other gods in the heavens and earth, both would have been ruined (21:22; 23:91). The One who creates, sends down rain, answers the desperate and guides through darkness alone deserves worship (27:60-64). False gods create nothing, not even a fly (25:3; 22:73). The People of the Book are warned against excess and against making others divine (4:171; 5:17; 9:31).",
    summaryUrdu:
      "اللہ ایک ہے اور بے نیاز ہے۔ نہ اس کی کوئی اولاد ہے، نہ وہ کسی کی اولاد ہے، نہ کوئی اس کا شریک یا ہمسر ہے (112:1-4؛ 17:111)۔ اگر آسمان و زمین میں اللہ کے سوا اور معبود ہوتے تو دونوں درہم برہم ہو جاتے (21:22؛ 23:91)۔ پیدا کرنے والا، بارش برسانے والا، بے قرار کی دعا سننے والا اور اندھیروں میں راہ دکھانے والا ہی عبادت کے لائق ہے (27:60-64)۔ جھوٹے معبود کچھ بھی پیدا نہیں کر سکتے، ایک مکھی بھی نہیں (25:3؛ 22:73)۔ اہلِ کتاب کو دین میں غلو اور مخلوق کو معبود بنانے سے روکا گیا ہے (4:171؛ 5:17؛ 9:31)۔",
    createdAt: "2026-12-27T00:00:00Z",
  },
  {
    summaryId: 2,
    summaryText:
      "الإيمان بالملائكة من أركان الإيمان مع الإيمان بالله وكتبه ورسله واليوم الآخر، ومن يكفر بها فقد ضل ضلالًا بعيدًا (4:136). وتربط الورقة أيضًا بين الملائكة وليلة القدر، وفي الآية المتاحة هنا أن القرآن أُنزل في تلك الليلة (97:1).",
    summaryEng:
      "Belief in the angels is part of faith, together with belief in Allah, His Books, His Messengers and the Last Day; whoever denies these has strayed far (4:136). The sheet also links the angels to the Night of Qadr, and the text available here records that the Quran was sent down on that night (97:1).",
    summaryUrdu:
      "فرشتوں پر ایمان، اللہ، اس کی کتابوں، رسولوں اور یومِ آخرت پر ایمان کے ساتھ ایمان کا حصہ ہے، اور ان کا انکار کرنے والا دور کی گمراہی میں جا پڑا (4:136)۔ شیٹ میں فرشتوں کا تعلق شبِ قدر سے بھی بتایا گیا ہے، اور یہاں دستیاب آیت کے مطابق قرآن اسی رات نازل کیا گیا (97:1)۔",
    createdAt: "2026-12-27T00:00:00Z",
  },
  {
    summaryId: 3,
    summaryText:
      "يؤمن المؤمنون بكل ما أنزل الله ولا يفرقون بين أحد من رسله (2:136؛ 2:285). أُوتي إبراهيم وموسى صحفًا، ونزلت التوراة والزبور والإنجيل هدًى ونورًا (87:18-19؛ 5:44-46؛ 17:55). والقرآن مصدق لما قبله ومهيمن عليه (5:48)، وهو هدى وشفاء، نزل به الروح الأمين بلسان عربي مبين مفرّقًا، وتكفّل الله بحفظه (10:57؛ 26:192-195؛ 17:106؛ 15:9).",
    summaryEng:
      "Believers accept all that Allah revealed without distinguishing between His messengers (2:136; 2:285). Scripture was given to Ibrahim and Musa, and the Torah, Zabur and Gospel were sent as guidance and light (87:18-19; 5:44-46; 17:55). The Quran confirms earlier books and judges over them (5:48). It is a guidance and healing, revealed in clear Arabic through the Trustworthy Spirit, sent in stages, and protected by Allah (10:57; 26:192-195; 17:106; 15:9).",
    summaryUrdu:
      "اہلِ ایمان اللہ کی نازل کردہ ہر وحی کو مانتے ہیں اور رسولوں میں تفریق نہیں کرتے (2:136؛ 2:285)۔ حضرت ابراہیمؑ اور موسیٰؑ کو صحیفے ملے، اور تورات، زبور اور انجیل ہدایت اور نور بن کر آئیں (87:18-19؛ 5:44-46؛ 17:55)۔ قرآن پچھلی کتابوں کی تصدیق کرتا اور ان پر نگہبان ہے (5:48)۔ یہ ہدایت اور شفا ہے، روح الامین کے ذریعے صاف عربی زبان میں تھوڑا تھوڑا نازل ہوا، اور اس کی حفاظت اللہ کے ذمے ہے (10:57؛ 26:192-195؛ 17:106؛ 15:9)۔",
    createdAt: "2026-12-27T00:00:00Z",
  },
  {
    summaryId: 4,
    summaryText:
      "أرسل الله في كل أمة رسولًا بلسان قومه، ودعوتهم جميعًا أنه لا إله إلا هو (14:4؛ 21:25؛ 35:24). وكانوا بشرًا يأكلون الطعام ولهم أزواج، وكثيرًا ما استُهزئ بهم (25:20؛ 13:38؛ 43:7). ومحمد ﷺ رسول الله إلى الناس جميعًا، ورحمة للعالمين، وخاتم النبيين (7:158؛ 21:107؛ 33:40)، لا ينطق عن الهوى (53:3-4). وفيها ذكر الإسراء (17:1)، ومواساة الله له (السورتان 93 و94)، ورفع عيسى عليه السلام (4:157-158).",
    summaryEng:
      "Allah sent messengers to every community in their own language, all teaching that there is no god but He (14:4; 21:25; 35:24). They were human beings who ate, married and often faced ridicule (25:20; 13:38; 43:7). Muhammad (peace be upon him) is the Messenger to all mankind, a mercy to the worlds and the last of the prophets (7:158; 21:107; 33:40). He speaks from revelation, not desire (53:3-4). The verses also mention his night journey (17:1), Allah's comfort to him (93, 94) and the raising of Isa (4:157-158).",
    summaryUrdu:
      "اللہ نے ہر امت میں ان کی اپنی زبان میں رسول بھیجے، اور سب کی تعلیم یہی تھی کہ اللہ کے سوا کوئی معبود نہیں (14:4؛ 21:25؛ 35:24)۔ وہ بشر تھے، کھانا کھاتے، نکاح کرتے اور اکثر ان کا مذاق اڑایا گیا (25:20؛ 13:38؛ 43:7)۔ حضرت محمد ﷺ تمام انسانوں کے رسول، رحمۃ للعالمین اور خاتم النبیین ہیں (7:158؛ 21:107؛ 33:40)۔ آپ خواہشِ نفس سے نہیں بلکہ وحی سے بولتے ہیں (53:3-4)۔ ان آیات میں اسراء (17:1)، آپ ﷺ کو تسلی (سورة 93، 94) اور حضرت عیسیٰؑ کے اٹھائے جانے (4:157-158) کا بھی ذکر ہے۔",
    createdAt: "2026-12-27T00:00:00Z",
  },
  {
    summaryId: 5,
    summaryText:
      "الساعة آتية لا ريب، ولا يعلم وقتها إلا الله (7:187؛ 20:15). يُنفخ في الصور وتُزلزل الأرض وتُنسف الجبال وتُكشط السماء (20:102-107؛ 81:1-14؛ 99:1-5). ويخرج الناس من الأجداث، ويقرؤون كتبهم، وتوزن أعمالهم (54:7؛ 17:13-14؛ 7:8-9). لا ينفع قريب ولا مال، ولا تنفع الشفاعة إلا بإذن الله (80:34-37؛ 60:3؛ 20:109). والحياة الدنيا لعب ولهو، والآخرة خير وأبقى (57:20؛ 87:16-17).",
    summaryEng:
      "The Hour is certain, though only Allah knows its time (7:187; 20:15). The Horn will be blown, the earth will shake, mountains will scatter and the sky will be stripped away (20:102-107; 81:1-14; 99:1-5). People will rise from their graves, read their own records and have their deeds weighed (54:7; 17:13-14; 7:8-9). No relative or wealth will avail, and intercession benefits only by Allah's permission (80:34-37; 60:3; 20:109). Worldly life is brief amusement; the Hereafter is better and lasting (57:20; 87:16-17).",
    summaryUrdu:
      "قیامت یقینی ہے مگر اس کا وقت صرف اللہ جانتا ہے (7:187؛ 20:15)۔ صور پھونکا جائے گا، زمین ہلا دی جائے گی، پہاڑ بکھر جائیں گے اور آسمان کی کھال اتار لی جائے گی (20:102-107؛ 81:1-14؛ 99:1-5)۔ لوگ قبروں سے نکلیں گے، اپنا نامۂ اعمال پڑھیں گے اور اعمال تولے جائیں گے (54:7؛ 17:13-14؛ 7:8-9)۔ رشتہ دار اور مال کام نہ آئیں گے، اور شفاعت صرف اللہ کی اجازت سے فائدہ دے گی (80:34-37؛ 60:3؛ 20:109)۔ دنیا کی زندگی تھوڑی دیر کا کھیل ہے، آخرت بہتر اور باقی رہنے والی ہے (57:20؛ 87:16-17)۔",
    createdAt: "2026-12-27T00:00:00Z",
  },
  {
    summaryId: 6,
    summaryText:
      "خلق الله كل شيء بقدر وقدّره تقديرًا (54:49؛ 25:2؛ 65:3). وما من مصيبة في الأرض ولا في الأنفس إلا وهي مكتوبة من قبل، ولا تقع إلا بإذنه (57:22؛ 64:11؛ 9:51). وهذا اليقين يمنع المؤمن من الأسى على ما فاته ومن الفخر بما أوتي (57:23). والإيمان بالقدر مقرون بالتوكل، فالله مولانا، يهدي قلب المؤمن، وهو حسب من توكل عليه (9:51؛ 64:11؛ 65:3).",
    summaryEng:
      "Allah created everything with a set measure and determined it precisely (54:49; 25:2; 65:3). No hardship befalls the earth or ourselves unless it was recorded beforehand and happens by His permission (57:22; 64:11; 9:51). Knowing this keeps a believer from despairing over what is lost and from boasting over what is given (57:23). Belief in Qadr goes with trust in Allah: He is our protector, He guides the believing heart and He is sufficient for whoever relies on Him (9:51; 64:11; 65:3).",
    summaryUrdu:
      "اللہ نے ہر چیز ایک مقرر اندازے کے ساتھ پیدا کی ہے (54:49؛ 25:2؛ 65:3)۔ زمین پر یا خود ہم پر آنے والی ہر مصیبت پہلے سے لکھی ہوئی ہے اور اللہ کے حکم ہی سے آتی ہے (57:22؛ 64:11؛ 9:51)۔ یہ یقین مومن کو کھوئی ہوئی چیز پر مایوس ہونے اور ملی ہوئی چیز پر اترانے سے بچاتا ہے (57:23)۔ تقدیر پر ایمان کے ساتھ اللہ پر توکل جڑا ہوا ہے: وہی ہمارا کارساز ہے، وہ ایمان والے دل کو ہدایت دیتا ہے اور بھروسہ کرنے والے کے لیے کافی ہے (9:51؛ 64:11؛ 65:3)۔",
    createdAt: "2026-12-27T00:00:00Z",
  },
];

// TODO: v5 has no SUBJECT_SUMMARY -> SUBJECTS link (no subjectId on
// SUBJECT_SUMMARY, no summaryId on SUBJECTS). This UI-only map stands in until
// a 05_ migration adds the column. Subjects missing here show "not generated yet".
export const summaryIdBySubjectId = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6 };

// ---------------------------------------------------------------------------
// AYAT_QUESTIONS (key: ayatId + questionNo)
// ---------------------------------------------------------------------------

export const ayatQuestions = [
  // 5. Al-Akhirah
  {
    ayatId: 3185,
    questionNo: 1,
    subjectId: 5,
    questionText: "According to Surah Aal-i-Imran (3:185), what will every soul taste?",
    correctAnswer: "Death",
    distractor1: "Hunger",
    distractor2: "Poverty",
    distractor3: "Sleep",
  },
  {
    ayatId: 3185,
    questionNo: 2,
    subjectId: 5,
    questionText: "According to Surah Aal-i-Imran (3:185), when will people be given their full compensation?",
    correctAnswer: "On the Day of Resurrection",
    distractor1: "In this worldly life",
    distractor2: "At the moment of death",
    distractor3: "In the grave",
  },
  {
    ayatId: 6032,
    questionNo: 1,
    subjectId: 5,
    questionText: "According to Surah Al-An'am (6:32), the home of the Hereafter is best for whom?",
    correctAnswer: "Those who fear Allah",
    distractor1: "Those who are wealthy",
    distractor2: "Those with many children",
    distractor3: "Everyone equally",
  },
  {
    ayatId: 29064,
    questionNo: 1,
    subjectId: 5,
    questionText: "According to Surah Al-Ankabut (29:64), what is the home of the Hereafter?",
    correctAnswer: "The [eternal] life",
    distractor1: "Diversion and amusement",
    distractor2: "A short resting place",
    distractor3: "A test like this world",
  },
  {
    ayatId: 23115,
    questionNo: 1,
    subjectId: 5,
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
    subjectId: 5,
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
/** Approved ayaat linked to a subject (the count on the cards and in the navbar). */
export const approvedCount = (subjectId) =>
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
