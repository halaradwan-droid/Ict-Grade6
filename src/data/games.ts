import type { Language } from '../types';

export type GameCategory = 'contest' | 'memory' | 'match' | 'scenario';

export interface GameCatalogMeta {
  id: number;
  cat: GameCategory;
  ar: { name: string; desc: string };
  en: { name: string; desc: string };
}

export const GAMES_CATALOG: GameCatalogMeta[] = [
  {
    id: 0,
    cat: 'contest',
    ar: { name: '1. من سيربح المليون', desc: 'سلم جوائز متصاعد مع وسائل مساعدة ذكية.' },
    en: { name: '1. Who Wants to Be a Tech Millionaire', desc: 'Climbing prize ladder with smart lifelines.' },
  },
  {
    id: 1,
    cat: 'contest',
    ar: { name: '2. السلم والثعبان', desc: 'ارمِ النرد وتقدم عبر اللوحة بالإجابات الصحيحة.' },
    en: { name: '2. Snakes & Ladders', desc: 'Advance across the 20-tile board by answering correctly.' },
  },
  {
    id: 2,
    cat: 'contest',
    ar: { name: '3. عجلة الحظ', desc: 'أدر العجلة واكسب مضاعفات النقاط على الأسئلة.' },
    en: { name: '3. Wheel of Fortune', desc: 'Spin the prize wheel and score bonus points.' },
  },
  {
    id: 3,
    cat: 'contest',
    ar: { name: '4. تحدي السرعة', desc: 'أجب بسرعة قبل انتهاء العداد لمضاعفة النقاط.' },
    en: { name: '4. Speed Challenge', desc: 'Answer fast before the countdown ends to stack streaks.' },
  },
  {
    id: 4,
    cat: 'contest',
    ar: { name: '5. من صاحب الإجابة الصحيحة؟', desc: 'ثلاث شخصيات تتناقش — اكتشف صاحب المعلومة الصحيحة.' },
    en: { name: '5. Who Has the Right Answer?', desc: 'Three heroes make claims—spot who is telling the truth.' },
  },
  {
    id: 5,
    cat: 'contest',
    ar: { name: '6. تحدي الدقيقة الواحدة', desc: 'حقق أعلى رصيد خلال 60 ثانية متواصلة.' },
    en: { name: '6. One-Minute Blitz', desc: 'Score as many points as possible in 60 seconds.' },
  },
  {
    id: 6,
    cat: 'contest',
    ar: { name: '7. المسابقة النهائية بين فريقين', desc: 'تحدي ثنائي بين الفريق الوردي والفريق السماوي.' },
    en: { name: '7. Two-Team Championship', desc: 'Head-to-head duel between Pink Team and Sky Team.' },
  },
  {
    id: 7,
    cat: 'memory',
    ar: { name: '8. لعبة الذاكرة', desc: 'اقلب البطاقات وطابق كل مصطلح بتعريفه أو رمزه.' },
    en: { name: '8. Memory Card Match', desc: 'Flip tiles and match each ICT term with its meaning.' },
  },
  {
    id: 8,
    cat: 'memory',
    ar: { name: '9. اكتشف الاختلافات', desc: 'قارن بين مشهدين رقميين واضغط على الاختلافات الأربعة.' },
    en: { name: '9. Spot the 4 Differences', desc: 'Compare both tech scenes and tap all 4 differences.' },
  },
  {
    id: 9,
    cat: 'memory',
    ar: { name: '10. اكتشف الخطأ العلمي', desc: 'اقرأ الفقرة وحدد العبارة العلمية غير الصحيحة.' },
    en: { name: '10. Spot the Scientific Mistake', desc: 'Read the three statements and click the inaccurate claim.' },
  },
  {
    id: 10,
    cat: 'memory',
    ar: { name: '11. غرفة الهروب', desc: 'فك رموز الأبواب الثلاثة الرقمية للخروج من المختبر.' },
    en: { name: '11. Digital Escape Room', desc: 'Unlock all 3 digital lab doors to escape.' },
  },
  {
    id: 11,
    cat: 'memory',
    ar: { name: '12. البحث عن الكنز', desc: 'احفر في الخريطة لاكتشاف الجواهر الرقمية المدفونة.' },
    en: { name: '12. Treasure Map Hunt', desc: 'Explore the grid to uncover all 4 hidden digital gems.' },
  },
  {
    id: 12,
    cat: 'memory',
    ar: { name: '13. حل الألغاز', desc: 'ألغاز منطقية مشوقة حول مفاهيم المنهج.' },
    en: { name: '13. ICT Brain Riddles', desc: 'Solve clever riddles about Grade 6 ICT concepts.' },
  },
  {
    id: 13,
    cat: 'memory',
    ar: { name: '14. من أنا؟', desc: 'تلميحات متدرجة — خمن المصطلح من أقل عدد تلميحات!' },
    en: { name: '14. Who Am I?', desc: 'Reveal clues one by one and guess the ICT concept.' },
  },
  {
    id: 14,
    cat: 'memory',
    ar: { name: '15. الكلمات المتقاطعة', desc: 'أكمل شبكة الكلمات التقنية المتقاطعة أفقياً ورأسياً.' },
    en: { name: '15. Mini Tech Crossword', desc: 'Solve the across and down ICT crossword clues.' },
  },
  {
    id: 15,
    cat: 'memory',
    ar: { name: '16. البحث عن الكلمات', desc: 'ابحث عن مصطلحات التكنولوجيا المخفية داخل شبكة الحروف.' },
    en: { name: '16. ICT Word Search', desc: 'Spot the hidden ICT terms inside the letter grid.' },
  },
  {
    id: 16,
    cat: 'match',
    ar: { name: '17. صِل المصطلح بالتعريف', desc: 'طابق كل مصطلح تكنولوجي بالتعريف المطابق له.' },
    en: { name: '17. Match Term to Definition', desc: 'Pair each ICT term with its exact definition.' },
  },
  {
    id: 17,
    cat: 'match',
    ar: { name: '18. صِل الصورة بالمفهوم', desc: 'اربط الرموز التوضيحية بمفاهيمها الصحيحة.' },
    en: { name: '18. Match Icon to Concept', desc: 'Connect visual badges with their matching ICT concepts.' },
  },
  {
    id: 18,
    cat: 'match',
    ar: { name: '19. اسحب وأسقط', desc: 'اسحب البطاقة أو اضغط لنقلها إلى الخانة المناسبة.' },
    en: { name: '19. Drag & Drop Sorter', desc: 'Drag or tap each tech chip into its matching category.' },
  },
  {
    id: 19,
    cat: 'match',
    ar: { name: '20. رتّب الخطوات الصحيحة', desc: 'أعد ترتيب الخطوات الرقمية بالترتيب المنطقي السليم.' },
    en: { name: '20. Order the Steps', desc: 'Arrange the cloud upload & sharing steps in order.' },
  },
  {
    id: 20,
    cat: 'match',
    ar: { name: '21. صنّف العناصر في المجموعات', desc: 'صنف التقنيات بين الوحدة الأولى والوحدة الثانية.' },
    en: { name: '21. Classify by Unit', desc: 'Sort each ICT concept into Unit 1 or Unit 2.' },
  },
  {
    id: 21,
    cat: 'match',
    ar: { name: '22. أكمل الجملة الناقصة', desc: 'اختر الكلمة المناسبة من بنك الكلمات لإكمال المعنى.' },
    en: { name: '22. Fill in the Blank', desc: 'Pick the missing word from the word bank.' },
  },
  {
    id: 22,
    cat: 'scenario',
    ar: { name: '23. صح أم خطأ', desc: 'سلسلة تحديات سريعة للحكم على العبارات الرقمية.' },
    en: { name: '23. True or False', desc: 'Judge quick statements about ICT and digital safety.' },
  },
  {
    id: 23,
    cat: 'scenario',
    ar: { name: '24. اختر الإجابة الصحيحة', desc: 'بنك أسئلة ذكي متجدد الترتيب مع تفسير فوري.' },
    en: { name: '24. Multiple Choice Arena', desc: 'Shuffled curriculum question bank with instant feedback.' },
  },
  {
    id: 24,
    cat: 'scenario',
    ar: { name: '25. ماذا ستفعل لو كنت مكانه؟', desc: 'مواقف حياتية تتطلب تصرفاً رقمياً مسؤولاً.' },
    en: { name: '25. What Would You Do?', desc: 'Everyday digital situations requiring smart decisions.' },
  },
  {
    id: 25,
    cat: 'scenario',
    ar: { name: '26. محاكاة المواقف الواقعية', desc: 'محاكاة متسلسلة للتعامل مع التحديات اليومية.' },
    en: { name: '26. Real-World Simulation', desc: 'Step-by-step responses to realistic digital challenges.' },
  },
  {
    id: 26,
    cat: 'scenario',
    ar: { name: '27. تحدي اتخاذ القرار', desc: 'قرارات سريعة: آمن أم خطر؟ فكر قبل الضغط!' },
    en: { name: '27. Quick Decision Challenge', desc: 'Make responsible choices under real-life digital dilemmas.' },
  },
  {
    id: 27,
    cat: 'scenario',
    ar: { name: '28. اكتشف الشخصية الغامضة', desc: 'تعرّف على الدور أو الأداة المختبئة خلف التلميحات.' },
    en: { name: '28. Mystery Tool Detective', desc: 'Identify the hidden tool or system behind the riddle.' },
  },
  {
    id: 28,
    cat: 'scenario',
    ar: { name: '29. افتح القفل بالإجابة الصحيحة', desc: 'فك الأرقام الأربعة للقفل الإلكتروني عبر حل الأسئلة.' },
    en: { name: '29. Unlock the 4-Digit Padlock', desc: 'Answer four questions to crack all four padlock rings.' },
  },
  {
    id: 29,
    cat: 'scenario',
    ar: { name: '30. تحدي جمع النجوم والمكافآت', desc: 'اضغط على النجوم الذهبية وأجب أسئلة المكافأة المضاعفة!' },
    en: { name: '30. Star & Bonus Collector', desc: 'Collect 5 golden stars and solve the double-bonus question!' },
  },
];

export interface LocalizedGameStrings {
  millionaireWin: string;
  lifeline5050: string;
  lifelineRobot: string;
  robotHintPrefix: string;
  snakesPos: (pos: number) => string;
  snakesPrompt: string;
  snakesAdvance: (roll: number, exp: string) => string;
  snakesBite: (exp: string) => string;
  snakesWin: string;
  spinWheelBtn: string;
  wheelRoundPrize: (pts: number) => string;
  whoRightPrompt: string;
  heroes: [string, string, string];
  pinkTeam: string;
  skyTeam: string;
  turnOf: (team: string) => string;
  teamPoint: (exp: string) => string;
  teamMiss: (exp: string) => string;
  memoryPairs: Array<{ id: number; text: string }>;
  memoryWin: string;
  diffPrompt: (found: number) => string;
  diffFoundMsg: (label: string) => string;
  diffLabels: [string, string, string, string];
  spotMistakePrompt: string;
  spotMistakeCases: Array<{ parts: string[]; badIdx: number; exp: string }>;
  escapeWin: string;
  escapeDoorLabel: (n: number) => string;
  escapeOpened: (exp: string) => string;
  escapeWrong: (exp: string) => string;
  escapeDoors: Array<{ q: string; opts: string[]; ans: number; exp: string }>;
  treasureHuntPrompt: string;
  treasureFoundGem: string;
  treasureKeepDigging: string;
  riddleItems: Array<{ q: string; opts: string[]; ans: number; exp: string }>;
  mysteryItems: Array<{ q: string; opts: string[]; ans: number; exp: string }>;
  whoAmIHeader: string;
  whoAmIClueBtn: string;
  whoAmIItems: Array<{ clues: string[]; opts: string[]; ans: number; exp: string }>;
  crosswordPrompt: string;
  crosswordClue1: string;
  crosswordClue2: string;
  crosswordPlaceholder: string;
  crosswordCheckBtn: string;
  crosswordWin: string;
  crosswordRetry: string;
  wordSearchPrompt: (found: number) => string;
  wordSearchGrid: string[];
  wordSearchWords: string[];
  wordSearchFoundBtn: (w: string) => string;
  wordSearchWin: string;
  matchPrompt: string;
  matchPickLeftFirst: string;
  matchGood: string;
  matchTryAgain: string;
  matchVisualPairs: Array<{ k: string; v: string }>;
  matchTermPairs: Array<{ k: string; v: string }>;
  dragPrompt: string;
  dragZones: { future: string; security: string };
  dragChips: Array<{ id: string; label: string; zone: 'future' | 'security' }>;
  dragWin: string;
  dragRetry: string;
  orderPrompt: string;
  orderInitialSteps: string[];
  orderCheckBtn: string;
  orderWin: string;
  orderRetry: string;
  classifyPrompt: (name: string) => string;
  classifyUnit1Btn: string;
  classifyUnit2Btn: string;
  classifyUnit1Exp: string;
  classifyUnit2Exp: string;
  classifyItems: Array<{ name: string; unit: 1 | 2 }>;
  fillBlankItems: Array<{ sent: string; opts: string[]; ans: number; exp: string }>;
  trueLabel: string;
  falseLabel: string;
  trueFalseItems: Array<{ q: string; ans: number; exp: string }>;
  scenarioItems: Array<{ q: string; opts: string[]; ans: number; exp: string }>;
  padlockWin: string;
  padlockRingPrompt: (n: number) => string;
  padlockOpened: (exp: string) => string;
  padlockRetry: (exp: string) => string;
  starPrompt: (count: number) => string;
  starBtn: string;
  starBonusQ: string;
}

export const GAME_STRINGS: Record<Language, LocalizedGameStrings> = {
  ar: {
    millionaireWin: 'مبروك يا مليونير التكنولوجيا! فزت بالجائزة الكبرى وحصلت على 5 نجوم!',
    lifeline5050: 'حذف إجابتين 50:50',
    lifelineRobot: 'اسأل الروبوت بيتو',
    robotHintPrefix: 'تلميح الروبوت بيتو: تذكر أن',
    snakesPos: (pos) => `أنت في الخانة ${pos}/20 — أجب للتقدم في السلم وتجنب الثعبان:`,
    snakesPrompt: 'اختر الإجابة الصحيحة لرمي النرد:',
    snakesAdvance: (roll, exp) => `إجابة صحيحة! تقدمت ${roll} خطوات! ${exp}`,
    snakesBite: (exp) => `لدغة ثعبان! تراجعت خطوتين. ${exp}`,
    snakesWin: 'وصلت إلى خط النهاية! فزت بـ 3 نجوم!',
    spinWheelBtn: 'أدر عجلة الحظ!',
    wheelRoundPrize: (pts) => `جائزة هذه الجولة: ${pts} نقطة!`,
    whoRightPrompt: 'السؤال:',
    heroes: ['الروبوت بيتو', 'البطلة نورة', 'البطل زين'],
    pinkTeam: 'الفريق الوردي',
    skyTeam: 'الفريق السماوي',
    turnOf: (t) => `دور ${t}:`,
    teamPoint: (exp) => `نقطة للفريق! ${exp}`,
    teamMiss: (exp) => `فرصة ضائعة! ${exp}`,
    memoryPairs: [
      { id: 1, text: 'Modem' }, { id: 1, text: 'المودم' },
      { id: 2, text: 'VR' }, { id: 2, text: 'الواقع الافتراضي' },
      { id: 3, text: 'MFA' }, { id: 3, text: 'المصادقة المتعددة' },
      { id: 4, text: 'HTML' }, { id: 4, text: 'تصميم الويب' },
      { id: 5, text: 'Cloud' }, { id: 5, text: 'الحوسبة السحابية' },
      { id: 6, text: 'EKB' }, { id: 6, text: 'بنك المعرفة' },
    ],
    memoryWin: 'أتممت لعبة الذاكرة بالكامل!',
    diffPrompt: (found) => `اضغط على الاختلافات الأربعة في الصورة الثانية (المكتشف: ${found}/4):`,
    diffFoundMsg: (label) => `أحسنت! اكتشفت: ${label}`,
    diffLabels: [
      'تغير لون الراوتر من السماوي إلى الوردي',
      'تغير شكل القفل من دائرة لمثلث',
      'تغير لون السحابة للأخضر',
      'تغير شكل الهوائي لدائرة',
    ],
    spotMistakePrompt: 'اضغط على الجملة التي تحتوي على خطأ علمي:',
    spotMistakeCases: [
      {
        parts: [
          'يربط المودم الشبكة بمزود الخدمة،',
          'بينما تعمل المحولات على تبريد المعالج،',
          'وتتيح الإنترانت اتصالاً خاصاً بالمدرسة.',
        ],
        badIdx: 1,
        exp: 'المحولات (Switches) توجه البيانات للجهاز المستهدف ولا تبرد المعالج.',
      },
      {
        parts: [
          'في لغة HTML نستخدم الوسم <h1> للعنوان،',
          'والوسم <p> لإدراج الفقرات،',
          'وكلمة المرور الضعيفة مثل 123456 هي الأكثر أماناً.',
        ],
        badIdx: 2,
        exp: '123456 كلمة مرور ضعيفة جداً؛ القوية تضم أحرفاً كبيرة وصغيرة وأرقاماً ورموزاً.',
      },
    ],
    escapeWin: 'هربت من المختبر الرقمي بنجاح! جميع الأبواب مفتوحة!',
    escapeDoorLabel: (n) => `الباب ${n} من 3 🔒`,
    escapeOpened: (exp) => `انفتح القفل! ${exp}`,
    escapeWrong: (exp) => `الرمز خاطئ! تلميح: ${exp}`,
    escapeDoors: [
      { q: 'الباب 1: ما التقنية التي تغمرك في عالم 3D بالكامل عبر سماعة رأس؟', opts: ['VR', 'HTML', 'OneDrive'], ans: 0, exp: 'الواقع الافتراضي VR ينشئ بيئة ثلاثية الأبعاد غامرة.' },
      { q: 'الباب 2: أي أسلوب يطلب كلمة مرور + رمز تحقق؟', opts: ['Scareware', 'MFA', 'Phishing'], ans: 1, exp: 'المصادقة متعددة العوامل MFA تضاعف أمان الحساب.' },
      { q: 'الباب 3: منصة تضم مصادر علمية مصرية موثوقة مجاناً:', opts: ['EKB بنك المعرفة', 'لعبة عشوائية', 'نافذة تخويف'], ans: 0, exp: 'بنك المعرفة المصري EKB مرجع علمي مجاني وموثوق.' },
    ],
    treasureHuntPrompt: 'اضغط على المربعات للبحث عن الجواهر الأربع المخفية!',
    treasureFoundGem: 'وجدت جوهرة رقمية! +25 نقطة',
    treasureKeepDigging: 'واصل البحث في بقية الخريطة!',
    riddleItems: [
      { q: 'لغز: شبكة في مدرستنا لا يدخلها أحد من خارج المدرسة، ما اسمها؟', opts: ['الإنترانت', 'الإنترنت', 'البلوتوث'], ans: 0, exp: 'الإنترانت شبكة داخلية مغلقة.' },
      { q: 'لغز: أظهر لك مجسماً ثلاثي الأبعاد فوق طاولة غرفتك بكاميرا الهاتف، من أنا؟', opts: ['الواقع المعزز AR', 'الواقع الافتراضي VR', 'القرص الصلب'], ans: 0, exp: 'الواقع المعزز يدمج المجسمات الرقمية في العالم الحقيقي.' },
    ],
    mysteryItems: [
      { q: 'أنا برنامج أدير كل مكونات الحاسوب وأصل بين المستخدم والجهاز، فمن أنا؟', opts: ['نظام التشغيل OS', 'كابل USB', 'الصورة PNG'], ans: 0, exp: 'نظام التشغيل يدير الجهاز ويشغل التطبيقات.' },
      { q: 'أنا قفاز إلكتروني يترجم لغة الإشارة إلى كلام مسموع، فمن أنا؟', opts: ['القفاز الذكي', 'المودم', 'الطابعة'], ans: 0, exp: 'القفازات الذكية من أبرز تقنيات التكنولوجيا المساعدة.' },
    ],
    whoAmIHeader: 'التلميحات المكشوفة:',
    whoAmIClueBtn: 'كشف تلميح إضافي',
    whoAmIItems: [
      {
        clues: ['أستخدم في حفظ الملفات عبر الإنترنت.', 'أوفر مساحة على جهازك.', 'من أمثلتي OneDrive وGoogle Drive.'],
        opts: ['التخزين السحابي', 'المودم', 'لغة HTML'],
        ans: 0,
        exp: 'التخزين السحابي يحفظ الملفات على خوادم الإنترنت.',
      },
      {
        clues: ['أنا رسالة مزيفة تصل بريدك.', 'أطلب منك كلمة المرور بسرعة.', 'أسلوبي هو الخداع لسرقة البيانات.'],
        opts: ['التصيد الاحتيالي', 'التشفير', 'نظام iOS'],
        ans: 0,
        exp: 'التصيد الاحتيالي يخدع المستخدم لسرقة بياناته.',
      },
    ],
    crosswordPrompt: 'أكمل المصطلحين المتقاطعين:',
    crosswordClue1: '1. أفقي: جهاز يحول إشارة الإنترنت إلى رقمية (مودم)',
    crosswordClue2: '2. رأسي: لغة تصميم صفحات الويب (HTML)',
    crosswordPlaceholder: 'اكتب الإجابة...',
    crosswordCheckBtn: 'تحقق من الحل',
    crosswordWin: 'رائع! حللت الكلمات المتقاطعة بنجاح!',
    crosswordRetry: 'تحقق من الكلمتين: (مودم) و(HTML).',
    wordSearchPrompt: (found) => `اضغط على الكلمات التقنية المكتشفة في الشبكة (${found}/3):`,
    wordSearchGrid: ['س', 'ح', 'ا', 'ب', 'ة', 'ت', 'م', 'و', 'د', 'م', 'س', 'ه', 'م', 'ق', 'ر'],
    wordSearchWords: ['سحابة', 'مودم', 'سهم'],
    wordSearchFoundBtn: (w) => `وجدت كلمة: ${w}`,
    wordSearchWin: 'أحسنت! عثرت على جميع الكلمات الثلاث!',
    matchPrompt: 'اختر عنصراً من العمود الأول ثم ما يطابقه من العمود الثاني:',
    matchPickLeftFirst: 'اختر أولاً من العمود الأول!',
    matchGood: 'توصيل صحيح!',
    matchTryAgain: 'ليس مطابقاً، حاول مرة أخرى.',
    matchVisualPairs: [
      { k: '🌐 شبكة عالمية', v: 'الإنترنت' },
      { k: '☁️ ملفات أونلاين', v: 'الحوسبة السحابية' },
      { k: '🔐 بصمة وإصبع', v: 'القياسات الحيوية' },
    ],
    matchTermPairs: [
      { k: 'المودم', v: 'يحول الإشارة الرقمية' },
      { k: 'الوسم <h1>', v: 'العنوان الرئيسي بالويب' },
      { k: 'التصيد', v: 'رسائل خداعية لسرقة البيانات' },
    ],
    dragPrompt: 'اسحب كل تقنية إلى مجالها المناسب (أو اضغط للنقل):',
    dragZones: { future: 'تقنية مستقبلية', security: 'حماية البيانات' },
    dragChips: [
      { id: 'VR', label: 'الواقع الافتراضي VR', zone: 'future' },
      { id: 'MFA', label: 'المصادقة MFA', zone: 'security' },
    ],
    dragWin: 'إسقاط موفق!',
    dragRetry: 'حاول وضع العنصر في التصنيف الصحيح.',
    orderPrompt: 'رتّب خطوات رفع ومشاركة ملف على OneDrive من الأعلى للأسفل:',
    orderInitialSteps: ['اختيار الصلاحية (عرض فقط)', 'تسجيل الدخول إلى OneDrive', 'الضغط على زر التحميل Upload'],
    orderCheckBtn: 'تحقق من الترتيب',
    orderWin: 'ترتيب مثالي! أولاً نسجل الدخول، ثم نرفع الملف، ثم نضبط الصلاحية.',
    orderRetry: 'أعد الترتيب: ابدأ بتسجيل الدخول ثم الرفع ثم الصلاحية.',
    classifyPrompt: (name) => `صنّف هذا المفهوم: "${name}"`,
    classifyUnit1Btn: 'الوحدة 1: تكنولوجيا المعلومات',
    classifyUnit2Btn: 'الوحدة 2: الأمن والسلامة السحابية',
    classifyUnit1Exp: 'الوحدة الأولى تركز على الشبكات والتقنيات والويب.',
    classifyUnit2Exp: 'الوحدة الثانية تركز على الأمن الرقمي والسحابة.',
    classifyItems: [
      { name: 'المودم (Modem)', unit: 1 },
      { name: 'برمجيات التخويف (Scareware)', unit: 2 },
      { name: 'التخزين السحابي (OneDrive)', unit: 2 },
      { name: 'وسوم لغة HTML', unit: 1 },
    ],
    fillBlankItems: [
      { sent: 'يُستخدم الوسم ______ لكتابة فقرة نصية في HTML.', opts: ['<p>', '<h1>', '<img>'], ans: 0, exp: '<p> مخصص للفقرات النصية.' },
      { sent: 'تعمل ______ على إرسال البيانات لجهاز محدد داخل الشبكة.', opts: ['المحولات Switches', 'القفازات', 'البورصة'], ans: 0, exp: 'المحولات توجه البيانات بذكاء.' },
    ],
    trueLabel: 'صح ✓',
    falseLabel: 'خطأ ✕',
    trueFalseItems: [
      { q: 'الإنترانت شبكة عالمية مفتوحة لجميع سكان العالم.', ans: 1, exp: 'خطأ: الإنترانت شبكة مغلقة خاصة بمؤسسة أو مدرسة.' },
      { q: 'تشفير البيانات يحميها بتحويلها إلى رموز غير مفهومة لغير المصرح لهم.', ans: 0, exp: 'صواب: التشفير يحمي سرية المعلومات.' },
      { q: 'من قواعد اللعب الآمن مشاركة عنوان المنزل مع زملاء اللعبة الغرباء.', ans: 1, exp: 'خطأ: يجب عدم مشاركة أي بيانات شخصية مع الغرباء.' },
    ],
    scenarioItems: [
      { q: 'وصلك بريد يزعم فوزك بجهاز لوحي ويطلب كلمة مرور حسابك، ماذا تفعل؟', opts: ['أحذف الرسالة وأبلغ والديّ', 'أدخل كلمة المرور فوراً', 'أرسلها لأصدقائي'], ans: 0, exp: 'هذه رسالة تصيد احتيالي Phishing ويجب تجاهلها وإبلاغ راشد.' },
      { q: 'تشارك عرضاً تقديمياً مع معلمك للمراجعة فقط دون تعديل، ما الإذن المناسب؟', opts: ['للعرض فقط View', 'تعديل وحذف Edit', 'مشاركة عامة للجميع'], ans: 0, exp: 'صلاحية العرض فقط تحمي ملفك من التعديلات غير المقصودة.' },
    ],
    padlockWin: '🔓 تم فتح القفل الإلكتروني المكون من 4 أرقام بنجاح!',
    padlockRingPrompt: (n) => `لفك الخانة ${n}:`,
    padlockOpened: (exp) => `انفتحت خانة! ${exp}`,
    padlockRetry: (exp) => `حاول رقم آخر! ${exp}`,
    starPrompt: (count) => `اجمع النجوم الذهبية (النجوم المجموعة: ${count}/5) ثم أجب سؤال المكافأة!`,
    starBtn: '★ نجمة',
    starBonusQ: 'سؤال مضاعفة النجوم:',
  },
  en: {
    millionaireWin: 'Congratulations, Tech Millionaire! You won the grand prize and earned 5 Stars!',
    lifeline5050: '50:50 Remove Two',
    lifelineRobot: 'Ask Bito the Robot',
    robotHintPrefix: 'Bito’s Hint: Remember that',
    snakesPos: (pos) => `You are on tile ${pos}/20 — Answer to climb ladders and dodge snakes:`,
    snakesPrompt: 'Choose the right answer to roll:',
    snakesAdvance: (roll, exp) => `Correct! You moved forward ${roll} spaces! ${exp}`,
    snakesBite: (exp) => `Snake bite! You slid back 2 spaces. ${exp}`,
    snakesWin: 'You reached tile 20! You won 3 Stars!',
    spinWheelBtn: 'Spin the Wheel!',
    wheelRoundPrize: (pts) => `Round Prize: +${pts} points!`,
    whoRightPrompt: 'Question:',
    heroes: ['Bito the Robot', 'Hero Noura', 'Hero Zain'],
    pinkTeam: 'Pink Team',
    skyTeam: 'Sky Team',
    turnOf: (t) => `${t}'s Turn:`,
    teamPoint: (exp) => `Point scored! ${exp}`,
    teamMiss: (exp) => `Missed turn! ${exp}`,
    memoryPairs: [
      { id: 1, text: 'Modem' }, { id: 1, text: 'ISP to Digital' },
      { id: 2, text: 'VR' }, { id: 2, text: 'Virtual Reality' },
      { id: 3, text: 'MFA' }, { id: 3, text: '2+ Auth Steps' },
      { id: 4, text: 'HTML' }, { id: 4, text: 'Web Design' },
      { id: 5, text: 'Cloud' }, { id: 5, text: 'Online Servers' },
      { id: 6, text: 'EKB' }, { id: 6, text: 'Trusted Library' },
    ],
    memoryWin: 'You matched every card in the Memory Game!',
    diffPrompt: (found) => `Tap all 4 differences in the second picture (Found: ${found}/4):`,
    diffFoundMsg: (label) => `Nice eye! Spotted: ${label}`,
    diffLabels: [
      'Router color changed from sky blue to pink',
      'Lock badge changed from circle to triangle',
      'Cloud shape turned green',
      'Robot antenna changed to a circle',
    ],
    spotMistakePrompt: 'Click the sentence that contains a scientific mistake:',
    spotMistakeCases: [
      {
        parts: [
          'A modem connects your network to the ISP,',
          'while network switches cool down the CPU,',
          'and an Intranet provides a private school network.',
        ],
        badIdx: 1,
        exp: 'Switches route data to specific devices—they do not cool down the CPU.',
      },
      {
        parts: [
          'In HTML, we use <h1> for main headings,',
          'and <p> to structure text paragraphs,',
          'and a weak password like 123456 is the safest choice.',
        ],
        badIdx: 2,
        exp: '123456 is very weak; strong passwords mix uppercase, lowercase, numbers, and symbols.',
      },
    ],
    escapeWin: 'You escaped the Digital Lab! All three doors are unlocked!',
    escapeDoorLabel: (n) => `Door ${n} of 3 🔒`,
    escapeOpened: (exp) => `Door unlocked! ${exp}`,
    escapeWrong: (exp) => `Wrong code! Hint: ${exp}`,
    escapeDoors: [
      { q: 'Door 1: Which technology immerses you in a full 3D world using a headset?', opts: ['VR', 'HTML', 'OneDrive'], ans: 0, exp: 'Virtual Reality (VR) builds an immersive 3D environment.' },
      { q: 'Door 2: Which method asks for a password PLUS a verification code?', opts: ['Scareware', 'MFA', 'Phishing'], ans: 1, exp: 'Multi-Factor Authentication (MFA) doubles account safety.' },
      { q: 'Door 3: Free trusted Egyptian database of learning resources:', opts: ['Egyptian Knowledge Bank (EKB)', 'Random game chat', 'Scareware pop-up'], ans: 0, exp: 'The Egyptian Knowledge Bank (EKB) is a free trusted reference.' },
    ],
    treasureHuntPrompt: 'Tap the map tiles to uncover all 4 hidden digital gems!',
    treasureFoundGem: 'You found a digital gem! +25 points',
    treasureKeepDigging: 'Empty sand—keep exploring the map!',
    riddleItems: [
      { q: 'Riddle: A school network nobody outside the school can enter. What am I?', opts: ['Intranet', 'Internet', 'Bluetooth'], ans: 0, exp: 'An Intranet is a closed internal network.' },
      { q: 'Riddle: I show a 3D model right on top of your desk via a phone camera. What am I?', opts: ['Augmented Reality (AR)', 'Virtual Reality (VR)', 'Hard Drive'], ans: 0, exp: 'AR blends digital 3D models into the real world.' },
    ],
    mysteryItems: [
      { q: 'I manage all computer hardware and link you to your apps. Who am I?', opts: ['Operating System (OS)', 'USB Cable', 'PNG Image'], ans: 0, exp: 'The Operating System manages the device and runs apps.' },
      { q: 'I am a wearable sensor glove that translates sign language into speech. Who am I?', opts: ['Smart Glove', 'Modem', 'Printer'], ans: 0, exp: 'Smart Gloves are cutting-edge Assistive Technology.' },
    ],
    whoAmIHeader: 'Revealed Clues:',
    whoAmIClueBtn: 'Reveal Next Clue',
    whoAmIItems: [
      {
        clues: ['I store your files over the Internet.', 'I free up space on your device.', 'OneDrive and Google Drive are examples of me.'],
        opts: ['Cloud Storage', 'Modem', 'HTML'],
        ans: 0,
        exp: 'Cloud Storage saves files on remote Internet servers.',
      },
      {
        clues: ['I arrive as a fake message in your inbox.', 'I urgently ask for your password.', 'My goal is tricking you into giving away data.'],
        opts: ['Phishing', 'Encryption', 'iOS'],
        ans: 0,
        exp: 'Phishing tricks users to steal sensitive data.',
      },
    ],
    crosswordPrompt: 'Complete the two intersecting ICT terms:',
    crosswordClue1: '1. Across: Device converting ISP signals into digital data (5 letters: MODEM)',
    crosswordClue2: '2. Down: Web page markup language (4 letters: HTML)',
    crosswordPlaceholder: 'Type your answer...',
    crosswordCheckBtn: 'Check Solution',
    crosswordWin: 'Awesome! You solved the tech crossword!',
    crosswordRetry: 'Check both answers: MODEM and HTML.',
    wordSearchPrompt: (found) => `Find and tap the 3 hidden ICT words in the grid (${found}/3):`,
    wordSearchGrid: ['C', 'L', 'O', 'U', 'D', 'M', 'O', 'D', 'E', 'M', 'S', 'H', 'A', 'R', 'E'],
    wordSearchWords: ['CLOUD', 'MODEM', 'SHARE'],
    wordSearchFoundBtn: (w) => `Found word: ${w}`,
    wordSearchWin: 'Great job! You found all 3 hidden words!',
    matchPrompt: 'Select an item from Column 1, then its match from Column 2:',
    matchPickLeftFirst: 'Pick an item from the first column first!',
    matchGood: 'Great match!',
    matchTryAgain: 'Not a match—try again.',
    matchVisualPairs: [
      { k: '🌐 Global Network', v: 'Internet' },
      { k: '☁️ Online Files', v: 'Cloud Computing' },
      { k: '🔐 Finger & Face', v: 'Biometrics' },
    ],
    matchTermPairs: [
      { k: 'Modem', v: 'Converts signal to digital' },
      { k: '<h1> Tag', v: 'Main web page heading' },
      { k: 'Phishing', v: 'Fake messages stealing data' },
    ],
    dragPrompt: 'Drag each technology chip into its matching zone (or click to place):',
    dragZones: { future: 'Future Technology', security: 'Data Protection' },
    dragChips: [
      { id: 'VR', label: 'Virtual Reality (VR)', zone: 'future' },
      { id: 'MFA', label: 'Multi-Factor Auth (MFA)', zone: 'security' },
    ],
    dragWin: 'Perfect placement!',
    dragRetry: 'Try placing the chip in the matching category.',
    orderPrompt: 'Order the steps to upload and share a file on OneDrive from top to bottom:',
    orderInitialSteps: ['Choose Permission (View Only)', 'Sign in to OneDrive', 'Click Upload to send your file'],
    orderCheckBtn: 'Check Order',
    orderWin: 'Perfect order! First sign in, then upload the file, then set sharing permissions.',
    orderRetry: 'Reorder: start with Sign in, then Upload, then Set Permission.',
    classifyPrompt: (name) => `Classify this ICT concept: "${name}"`,
    classifyUnit1Btn: 'Unit 1: Role of ICT in Our Lives',
    classifyUnit2Btn: 'Unit 2: Digital Safety & Cloud',
    classifyUnit1Exp: 'Unit 1 covers networks, future tech, assistive tech, search, OS, and HTML.',
    classifyUnit2Exp: 'Unit 2 covers safe gaming, security, e-trading, and cloud storage.',
    classifyItems: [
      { name: 'Modem', unit: 1 },
      { name: 'Scareware', unit: 2 },
      { name: 'Cloud Storage (OneDrive)', unit: 2 },
      { name: 'HTML Tags', unit: 1 },
    ],
    fillBlankItems: [
      { sent: 'The ______ tag is used to write a text paragraph in HTML.', opts: ['<p>', '<h1>', '<img>'], ans: 0, exp: '<p> stands for Paragraph.' },
      { sent: 'Network ______ send data directly to a specific target device.', opts: ['Switches', 'Smart Gloves', 'Stocks'], ans: 0, exp: 'Switches route data intelligently.' },
    ],
    trueLabel: 'True ✓',
    falseLabel: 'False ✕',
    trueFalseItems: [
      { q: 'An Intranet is a public global network open to everyone worldwide.', ans: 1, exp: 'False: An Intranet is a private closed network for one school or organization.' },
      { q: 'Encryption protects data by turning it into secret code unreadable to unauthorized users.', ans: 0, exp: 'True: Encryption keeps information confidential.' },
      { q: 'Safe gaming means sharing your home address with strangers in game chat.', ans: 1, exp: 'False: Never share personal details with strangers online.' },
    ],
    scenarioItems: [
      { q: 'You get an email claiming you won a tablet and asking for your password. What do you do?', opts: ['Delete it and tell my parents', 'Enter my password right away', 'Forward it to friends'], ans: 0, exp: 'This is a Phishing scam—delete it and alert a trusted adult.' },
      { q: 'You share a final presentation with your teacher just for grading without edits. Which permission fits?', opts: ['Can View (View Only)', 'Can Edit', 'Public link for everyone'], ans: 0, exp: 'View Only protects your finished file from accidental changes.' },
    ],
    padlockWin: '🔓 You cracked all 4 digital padlock rings!',
    padlockRingPrompt: (n) => `Unlock Ring ${n}:`,
    padlockOpened: (exp) => `Ring unlocked! ${exp}`,
    padlockRetry: (exp) => `Try another choice! ${exp}`,
    starPrompt: (count) => `Collect 5 golden stars (${count}/5) to unlock the double-bonus question!`,
    starBtn: '★ Star',
    starBonusQ: 'Double-Bonus Question:',
  },
};
