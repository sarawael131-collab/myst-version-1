/* MYST prototype: fake data (no server). */

// Cat avatar colours (from the palette)
const AVATARS = [
  { id: 0, color: '#F0C560', en: 'Gold', ar: 'ذهبي' },
  { id: 1, color: '#6EABA3', en: 'Teal', ar: 'فيروزي' },
  { id: 2, color: '#9CC874', en: 'Green', ar: 'أخضر' },
  { id: 3, color: '#E6BB76', en: 'Sand', ar: 'رملي' },
  { id: 4, color: '#A9D5DC', en: 'Sky', ar: 'سماوي' },
  { id: 5, color: '#C39A5A', en: 'Brown', ar: 'بني' },
];

// 9 pictures for the picture password
const PICS = [
  { id: 'cat', en: 'Cat', ar: 'قطة' },
  { id: 'pyramid', en: 'Pyramid', ar: 'هرم' },
  { id: 'sun', en: 'Sun', ar: 'شمس' },
  { id: 'wave', en: 'Nile wave', ar: 'موجة النيل' },
  { id: 'crown', en: 'Crown', ar: 'تاج' },
  { id: 'scarab', en: 'Scarab', ar: 'جعران' },
  { id: 'palm', en: 'Palm tree', ar: 'نخلة' },
  { id: 'ankh', en: 'Ankh', ar: 'مفتاح الحياة' },
  { id: 'boat', en: 'Boat', ar: 'مركب' },
];

// "Make one for me" nickname words
const NAME_WORDS = {
  en: { adj: ['Golden', 'Brave', 'Clever', 'Swift', 'Happy', 'Mighty'], noun: ['Falcon', 'Scarab', 'Lion', 'Ibis', 'Cat', 'Lotus'] },
  ar: { adj: ['الذهبي', 'الشجاع', 'الذكي', 'السريع', 'السعيد', 'القوي'], noun: ['الصقر', 'الجعران', 'الأسد', 'الهدهد', 'القط', 'اللوتس'] },
};
const CODE_WORDS = ['NILE', 'LOTUS', 'FALCON', 'PAPYRUS', 'OASIS', 'DELTA'];

// Lessons: only Lesson 3 is open in this prototype
const LESSONS = [
  { n: 1, open: false }, { n: 2, open: false },
  { n: 3, open: true, en: 'The Historical Eras', ar: 'العصور التاريخية' },
  { n: 4, open: false }, { n: 5, open: false },
];

// The 4 eras for the Lesson 3 intro
const ERAS = [
  { en: 'Early Dynastic Period', ar: 'العصر العتيق', den: 'King Narmer (Menes) unites the two lands.', dar: 'الملك نعرمر (مينا) يوحّد القطرين.' },
  { en: 'Old Kingdom', ar: 'الدولة القديمة', den: 'The age of the pyramid builders. Khufu builds the Great Pyramid.', dar: 'عصر بناة الأهرامات. خوفو يبني الهرم الأكبر.' },
  { en: 'Middle Kingdom', ar: 'الدولة الوسطى', den: 'Egypt is united again and grows rich from farming and trade.', dar: 'تعود وحدة البلاد ويعمّ الرخاء بالزراعة والتجارة.' },
  { en: 'New Kingdom', ar: 'الدولة الحديثة', den: 'The age of military glory: Ahmose, Thutmose III and Ramesses II.', dar: 'عصر المجد الحربي: أحمس وتحتمس الثالث ورمسيس الثاني.' },
];

// Quiz: the correct answer is always the first option (options are shuffled on screen)
const QUESTIONS = [
  { id: 1, en: "Who divided Egypt's history into 30 dynasties?", ar: 'من قسّم تاريخ مصر إلى ثلاثين أسرة؟',
    oen: ['Manetho', 'Khufu', 'Ahmose'], oar: ['مانيتون', 'خوفو', 'أحمس'] },
  { id: 2, en: 'Which king united the two lands of Egypt?', ar: 'أي ملك وحّد القطرين؟',
    oen: ['Narmer (Menes)', 'Ramesses II', 'Thutmose III'], oar: ['نعرمر (مينا)', 'رمسيس الثاني', 'تحتمس الثالث'] },
  { id: 3, en: 'The Old Kingdom is called the age of…', ar: 'يُسمّى عصر الدولة القديمة عصر…',
    oen: ['the pyramid builders', 'military glory', 'the Hyksos'], oar: ['بناة الأهرامات', 'المجد الحربي', 'الهكسوس'] },
  { id: 4, en: 'Which king built the Great Pyramid?', ar: 'أي ملك بنى الهرم الأكبر؟',
    oen: ['Khufu', 'Narmer', 'Ahmose'], oar: ['خوفو', 'نعرمر', 'أحمس'] },
  { id: 5, en: 'Which queen encouraged her son Ahmose to fight the Hyksos?', ar: 'أي ملكة شجّعت ابنها أحمس على قتال الهكسوس؟',
    oen: ['Ahhotep', 'Hatshepsut', 'Nefertiti'], oar: ['إياح حتب', 'حتشبسوت', 'نفرتيتي'] },
  { id: 6, en: 'Who drove the Hyksos out of Egypt?', ar: 'من طرد الهكسوس من مصر؟',
    oen: ['Ahmose', 'Khufu', 'Narmer'], oar: ['أحمس', 'خوفو', 'نعرمر'] },
  { id: 7, en: 'Where did Thutmose III defeat the rebel princes of Asia?', ar: 'أين هزم تحتمس الثالث أمراء آسيا المتمردين؟',
    oen: ['Megiddo', 'Kadesh', 'Memphis'], oar: ['مجدو', 'قادش', 'منف'] },
  { id: 8, en: 'Ramesses II signed the first recorded peace treaty with the…', ar: 'عقد رمسيس الثاني أول معاهدة سلام موثّقة مع…',
    oen: ['Hittites', 'Hyksos', 'Persians'], oar: ['الحيثيين', 'الهكسوس', 'الفرس'] },
];
const PASS_MARK = 6;

// Badges: Crown Keeper can be earned now, the rest are locked
const BADGES = [
  { id: 'crown', en: 'Crown Keeper', ar: 'حارس التاج', icon: 'crown' },
  { id: 'pyramid', en: 'Pyramid Pro', ar: 'بطل الأهرامات', icon: 'pyramid', locked: true },
  { id: 'scarab', en: 'Scarab Seeker', ar: 'باحث الجعران', icon: 'scarab', locked: true },
  { id: 'ankh', en: 'Ankh Explorer', ar: 'مستكشف مفتاح الحياة', icon: 'ankh', locked: true },
  { id: 'sun', en: 'Sun Scholar', ar: 'عالِم الشمس', icon: 'sun', locked: true },
];

// Fake friends, added with these codes
const FRIENDS = {
  'SUN-1024': { id: 'nour', en: 'Nour', ar: 'نور', avatar: 1, points: 120, badges: ['crown'], lessons: 1 },
  'PYRAMID-7731': { id: 'omar', en: 'Omar', ar: 'عمر', avatar: 0, points: 60, badges: [], lessons: 0 },
  'SCARAB-3090': { id: 'laila', en: 'Laila', ar: 'ليلى', avatar: 2, points: 150, badges: ['crown'], lessons: 1 },
};
const REACTIONS = ['👏', '⭐', '🔥'];

// One demo profile on this device, so "Log in" can be tried straight away
const DEMO_PROFILE = {
  nick: 'Mimi', avatar: 4, pics: ['cat', 'sun', 'crown', 'palm'], code: 'LOTUS-5150',
  points: 0, badges: [], filmDone: false, correctEver: [], lessonsDone: [], friends: [],
  received: [{ from: 'nour', r: '👏' }, { from: 'laila', r: '⭐' }], consent: true, consentDate: '2026-12-04',
};
