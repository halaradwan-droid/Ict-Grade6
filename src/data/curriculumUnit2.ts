import type { LessonRecord } from '../types';

export const UNIT_2_LESSONS: LessonRecord[] = [
  {
    id: 6,
    unit: 2,
    num: 1,
    modelType: 'gaming',
    activityType: 'safetyAudit',
    ar: {
      unitTitle: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية',
      title: 'عالم الألعاب الإلكترونية: متعة وأمان',
      heroHost: 'الروبوت بيتو',
      intro: 'الألعاب الإلكترونية ممتعة جداً وتنمّي التفكير، لكن هل تعرف كيف تحمي صحتك وبياناتك أثناء اللعب؟',
      objectives: [
        'التعرف على إيجابيات الألعاب الإلكترونية في تنمية التفكير والعمل الجماعي.',
        'تحديد المخاطر الجسدية والنفسية والأمنية للإفراط في اللعب.',
        'تطبيق قواعد اللعب الآمن وحماية البيانات الشخصية.',
      ],
      summary:
        'الألعاب الإلكترونية يمكن أن تنمي التفكير الإبداعي وحل المشكلات والعمل الجماعي عند استخدامها باعتدال. لكنها تحمل مخاطر إذا أفرطنا فيها أو أهملنا الأمان: مخاطر جسدية مثل إجهاد العين وآلام الظهر والرقبة وقلة النوم؛ ومخاطر نفسية مثل القلق أو العدوانية أو العزلة؛ ومخاطر أمنية مثل مشاركة البيانات الشخصية مع غرباء أو التعرض للتنمر والاحتيال في ساحات الدردشة. للعب الآمن: العب بأوقات محددة، لا تشارك اسمك الكامل أو عنوانك أو صورك مع غرباء، واستخدم أسماء مستعارة وكلمات مرور قوية بمشاركة والديك.',
      detailedExplanation: {
        coreTitle: 'وجهان للألعاب الإلكترونية: الفوائد والمخاطر',
        coreBody:
          'الألعاب الإلكترونية ليست سيئة في حد ذاتها؛ بل على العكس، الألعاب التعليمية والتعاونية تنشط العقل وتعلمك التخطيط السريع والعمل ضمن فريق. لكن المشكلة تبدأ عندما نلعب لساعات طويلة بلا توقف أو نتحدث مع غرباء غير موثوقين داخل اللعبة.',
        stepsTitle: 'تصنيف المخاطر وكيف تحمي نفسك؟',
        steps: [
          {
            title: '1. المخاطر الجسدية',
            detail:
              'الجلوس طويلاً يسبب إجهاد العين، وآلام الظهر والرقبة، والصداع، والسمنة، واضطراب النوم. الحل: استراحة كل 30-45 دقيقة والجلوس بوضعية صحية.',
          },
          {
            title: '2. المخاطر النفسية',
            detail:
              'بعض الألعاب العنيفة أو الإفراط في اللعب يسبب القلق أو التوتر أو العدوانية أو الابتعاد عن الأسرة والأصدقاء. الحل: اختيار ألعاب مناسبة للعمر والموازنة بين الدراسة والرياضة.',
          },
          {
            title: '3. المخاطر الأمنية',
            detail:
              'المخترقون في ساحات الدردشة قد يطلبون اسمك الحقيقي أو صورتك أو يرسلون روابط هدايا مزيفة لسرقة حسابك. الحل: استخدام اسم مستعار وعدم النقر على أي روابط مجهولة.',
          },
          {
            title: '4. دور الأسرة والحماية',
            detail:
              'استعن بوالديك لاختيار الألعاب الآمنة، وتفعيل إعدادات الخصوصية، وإبلاغهما فوراً عند تعرضك لأي تنمر أو مضايقة.',
          },
        ],
        comparisonTitle: 'جدول التوازن في الألعاب الإلكترونية',
        comparisonHeaders: ['الجانب', 'عند الاستخدام المعتدل والآمن', 'عند الإفراط أو الإهمال'],
        comparisonRows: [
          ['العقلي والاجتماعي', 'تنمية حل المشكلات والتعاون الجماعي.', 'توتر وعدوانية وعزلة عن الواقع.'],
          ['الجسدي', 'نشاط ذهني مع أخذ فترات راحة منتظمة.', 'إجهاد العين وآلام الرقبة وقلة النوم.'],
          ['الأمني', 'حساب محمي باسم مستعار وكلمة مرور قوية.', 'سرقة البيانات أو التعرض للتنمر والاحتيال.'],
        ],
        examTipTitle: 'نصيحة ذهبية للامتحان',
        examTip:
          'فرّق بين أنواع المخاطر الثلاثة: إجهاد العين وقلة النوم = مخاطر جسدية؛ القلق والعدوانية = مخاطر نفسية؛ مشاركة البيانات أو الروابط الخبيثة = مخاطر أمنية.',
      },
      terms: [
        { term: 'المخاطر الجسدية', def: 'أضرار تصيب الجسم من الجلوس الطويل مثل إجهاد العين وآلام الظهر وقلة النوم.' },
        { term: 'المخاطر الأمنية', def: 'تهديدات مثل سرقة الحسابات أو استدراج اللاعبين لمشاركة بياناتهم الشخصية.' },
        { term: 'اللعب الآمن', def: 'تحديد وقت للعب واستخدام اسم مستعار وعدم التحدث مع غرباء.' },
      ],
      examples: [
        { text: 'اختيار لقب بطل مستعار في اللعبة بدلاً من كتابة الاسم الحقيقي أو المدرسة.', enriched: false },
        { text: 'أخذ استراحة كل 30-45 دقيقة لإراحة العين وتحريك الجسم.', enriched: false },
        { text: 'رفض رابط مجاني لربح عملات داخل اللعبة وإبلاغ ولي الأمر فوراً.', enriched: true },
      ],
      mindMap: {
        center: 'الألعاب الإلكترونية الآمنة',
        branches: [
          {
            title: 'الفوائد',
            color: '#15803d',
            children: [
              { label: 'التفكير الإبداعي', info: 'تحفز التخطيط وحل الألغاز.' },
              { label: 'العمل الجماعي', info: 'تعزز التعاون ضمن فريق منظم.' },
            ],
          },
          {
            title: 'المخاطر',
            color: '#c53030',
            children: [
              { label: 'جسدية ونفسية', info: 'إجهاد العين، قلة النوم، والتوتر.' },
              { label: 'أمنية', info: 'التنمر، والغرباء، وروابط الاحتيال.' },
            ],
          },
          {
            title: 'قواعد الأمان',
            color: '#007ea8',
            children: [
              { label: 'حماية الخصوصية', info: 'عدم مشاركة العنوان أو الهاتف أو الصورة.' },
              { label: 'إشراف الأسرة', info: 'اختيار ألعاب مناسبة للعمر وتحديد الوقت.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'أي من التصرفات التالية يضمن سلامتك داخل لعبة إلكترونية جماعية؟',
          opts: ['كتابة عنوان منزلك', 'استخدام اسم مستعار', 'قبول روابط هدايا مجهولة', 'مشاركة كلمة المرور'],
          ans: 1,
          exp: 'الاسم المستعار يحفظ خصوصيتك ويمنع الغرباء من تتبع بياناتك.',
        },
        {
          q: 'يُعد إجهاد العين وآلام الرقبة من:',
          opts: ['المخاطر الجسدية للألعاب', 'المميزات التعليمية', 'أدوات البحث', 'أنظمة التشغيل'],
          ans: 0,
          exp: 'الجلوس الطويل أمام الشاشات دون استراحة يسبب إجهاداً جسدياً.',
        },
        {
          q: 'ماذا تفعل إذا أرسل لك لاعب مجهول رسالة مسيئة أو طلب صورتك؟',
          opts: ['ترسل الصورة', 'تتجاهله وتبلغ والديك وتحظره', 'ترد بإساءة', 'تعطيه كلمة مرورك'],
          ans: 1,
          exp: 'الحظر وإبلاغ شخص بالغ موثوق هو التصرف الآمن دائماً.',
        },
      ],
    },
    en: {
      unitTitle: 'Unit 2: Digital Safety & Security Precautions',
      title: 'Electronic Games: Fun & Safety',
      heroHost: 'Bito the Robot',
      intro:
        'Electronic games are super fun and great for thinking—but do you know how to protect your health and personal data while playing?',
      objectives: [
        'Recognize positive benefits of electronic games such as creative thinking and teamwork.',
        'Identify physical, psychological, and security risks of excessive gaming.',
        'Apply safe gaming rules and protect personal data online.',
      ],
      summary:
        'Electronic games can build creative thinking, problem-solving, and teamwork when played in moderation. However, excessive play or ignoring safety brings risks: Physical risks (eye strain, back/neck pain, lack of sleep); Psychological risks (anxiety, aggression, isolation); and Security risks (sharing personal data with strangers, cyberbullying, or scams in chat rooms). For safe gaming: set time limits, never share your full name, address, or photos with strangers, use nicknames, and create strong passwords with your parents.',
      detailedExplanation: {
        coreTitle: 'Two Sides of Gaming: Benefits vs. Risks',
        coreBody:
          'Video games are not bad by default—educational and team-based games boost planning skills and teamwork! Problems begin when players spend too many hours without breaks or talk with untrusted strangers inside game chats.',
        stepsTitle: 'Three Risk Categories and How to Stay Safe',
        steps: [
          {
            title: '1. Physical Risks',
            detail:
              'Sitting too long causes eye strain, back and neck pain, headaches, and poor sleep. Solution: take breaks every 30–45 minutes and sit with healthy posture.',
          },
          {
            title: '2. Psychological Risks',
            detail:
              'Violent games or overplaying can cause anxiety, stress, aggression, or pulling away from family and friends. Solution: pick age-appropriate games and balance study with physical play.',
          },
          {
            title: '3. Security Risks',
            detail:
              'Strangers in chat rooms may ask for your real name, photo, or send fake "free coin" links to steal your account. Solution: use a nickname and never click unknown links.',
          },
          {
            title: '4. Family Guidance & Reporting',
            detail:
              'Ask your parents to help choose safe games, set privacy controls, and report/block anyone who bullies or makes you uncomfortable.',
          },
        ],
        comparisonTitle: 'Balanced Gaming Comparison',
        comparisonHeaders: ['Aspect', 'Balanced & Safe Play', 'Excessive or Unsafe Play'],
        comparisonRows: [
          ['Mental & Social', 'Boosts problem-solving and teamwork.', 'Causes stress, aggression, or isolation.'],
          ['Physical Health', 'Refreshed mind with regular breaks.', 'Eye strain, neck pain, and sleep loss.'],
          ['Online Security', 'Protected account with nickname & strong password.', 'Account theft, scams, or cyberbullying.'],
        ],
        examTipTitle: 'Golden Exam Tip',
        examTip:
          'Distinguish the 3 risk types clearly: Eye strain & poor sleep = Physical risks; Anxiety & aggression = Psychological risks; Sharing personal info or scam links = Security risks.',
      },
      terms: [
        { term: 'Physical Risks', def: 'Harm to the body from long sitting, such as eye strain, back pain, and lack of sleep.' },
        { term: 'Security Risks', def: 'Threats such as account theft or tricking players into sharing personal information.' },
        { term: 'Safe Gaming', def: 'Limiting playtime, using a nickname, and never chatting with strangers.' },
      ],
      examples: [
        { text: 'Choosing a superhero nickname in a game instead of typing your real name or school.', enriched: false },
        { text: 'Taking a break every 30–45 minutes to rest your eyes and stretch.', enriched: false },
        { text: 'Refusing a "free coins" link from a stranger and telling a parent right away.', enriched: true },
      ],
      mindMap: {
        center: 'Safe Electronic Gaming',
        branches: [
          {
            title: 'Benefits',
            color: '#15803d',
            children: [
              { label: 'Creative Thinking', info: 'Encourages planning and puzzle-solving.' },
              { label: 'Teamwork', info: 'Builds cooperation within an organized team.' },
            ],
          },
          {
            title: 'Risks',
            color: '#c53030',
            children: [
              { label: 'Physical & Mental', info: 'Eye strain, lack of sleep, and stress.' },
              { label: 'Security', info: 'Bullying, strangers, and phishing links.' },
            ],
          },
          {
            title: 'Safety Rules',
            color: '#007ea8',
            children: [
              { label: 'Privacy Shield', info: 'Never share address, phone, or photos.' },
              { label: 'Family Supervision', info: 'Choose age-appropriate games and time limits.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'Which behavior protects your safety inside an online multiplayer game?',
          opts: ['Writing your home address', 'Using a nickname', 'Clicking unknown gift links', 'Sharing your password'],
          ans: 1,
          exp: 'A nickname keeps your identity private and prevents strangers from tracking you.',
        },
        {
          q: 'Eye strain and neck pain are examples of:',
          opts: ['Physical risks of gaming', 'Educational benefits', 'Search tools', 'Operating systems'],
          ans: 0,
          exp: 'Long screen sessions without breaks lead to physical strain.',
        },
        {
          q: 'What should you do if an unknown player sends an insulting message or asks for your photo?',
          opts: ['Send the photo', 'Ignore, block, and tell your parents', 'Reply angrily', 'Share your password'],
          ans: 1,
          exp: 'Blocking the user and informing a trusted adult is always the safest response.',
        },
      ],
    },
  },
  {
    id: 7,
    unit: 2,
    num: 2,
    modelType: 'security',
    activityType: 'passwordLab',
    ar: {
      unitTitle: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية',
      title: 'حماية بياناتي الرقمية',
      heroHost: 'البطلة نورة',
      intro: 'بياناتك هي كنزك الرقمي! كيف تغلق بابك الرقمي بأقفال ذكية لا يستطيع المخترقون فتحها؟',
      objectives: [
        'التعرف على طرق حماية الأجهزة مثل كلمات المرور القوية والتشفير.',
        'فهم المصادقة ببصمة الإصبع والوجه (القياسات الحيوية Biometrics).',
        'تطبيق المصادقة متعددة العوامل (MFA) لزيادة الأمان.',
      ],
      summary:
        'لحماية بياناتنا الشخصية والمالية على الأجهزة، نحتاج إلى طبقات حماية متعددة. أولاً: كلمات المرور القوية التي تتكون من 8 حروف على الأقل وتجمع بين أحرف كبيرة وصغيرة وأرقام ورموز، ولا تتكرر عبر الحسابات. ثانياً: المصادقة متعددة العوامل (MFA) التي تطلب طريقتين على الأقل للتحقق من هويتك (مثل كلمة المرور + رمز يُرسل لهاتفك). ثالثاً: التشفير الكامل (Encryption) الذي يحول البيانات إلى رموز غير مفهومة لا يقرأها إلا المصرح لهم. رابعاً: القياسات الحيوية (Biometrics) مثل التعرف على الوجه أو بصمة الإصبع. ويجب عمل نسخ احتياطي للبيانات بانتظام.',
      detailedExplanation: {
        coreTitle: 'أقفال الأمان الأربعة لحماية أجهزتك وحساباتك',
        coreBody:
          'لا يكفي قفل واحد أحياناً لحماية منزلك، وكذلك في العالم الرقمي! نعتمد على أربع طبقات متكاملة لحماية حساباتك: كلمة مرور قوية، المصادقة متعددة العوامل، القياسات الحيوية، والتشفير الكامل.',
        stepsTitle: 'كيف تعمل كل طبقة حماية؟',
        steps: [
          {
            title: '1. كلمات المرور القوية (Strong Passwords)',
            detail:
              'لا تقل عن 8 أحرف، وتحتوي على حروف كبيرة (A-Z) وصغيرة (a-z) وأرقام (0-9) ورموز (#@$!). ولا تستخدم نفس الكلمة لأكثر من حساب.',
          },
          {
            title: '2. المصادقة متعددة العوامل (MFA)',
            detail:
              'تعني التحقق من هويتك بطريقتين على الأقل: مثلاً تكتب كلمة المرور، ثم يصلك رمز سري على هاتفك لا يعرفه سواك.',
          },
          {
            title: '3. القياسات الحيوية (Biometrics)',
            detail:
              'تستخدم صفاتك الجسدية الفريدة لفتح الجهاز، مثل بصمة الإصبع أو التعرف على الوجه (Face Recognition)، ولا يمكن سرقتها بسهولة.',
          },
          {
            title: '4. التشفير الكامل (Full Encryption)',
            detail:
              'يحوّل ملفاتك ورسائلك إلى شفرة سرية غامضة؛ حتى لو حصل شخص غريب على الملف، لن يستطيع قراءته دون مفتاح فك التشفير.',
          },
        ],
        comparisonTitle: 'مقارنة بين طرق التحقق وحماية البيانات',
        comparisonHeaders: ['وسيلة الحماية', 'كيف تعمل؟', 'لماذا هي مهمة؟'],
        comparisonRows: [
          ['كلمة المرور القوية', 'مزيج من 8+ أحرف وأرقام ورموز.', 'تمنع تخمين كلمة السر ببرامج الاختراق.'],
          ['المصادقة متعددة العوامل MFA', 'كلمة مرور + رمز تحقق أو إشعار.', 'تحمي الحساب حتى لو سُرقت كلمة المرور.'],
          ['القياسات الحيوية', 'بصمة الإصبع أو مسح الوجه.', 'تؤكد شخصيتك بسمة جسدية فريدة وسريعة.'],
          ['التشفير الكامل', 'تبديل البيانات إلى رموز غير مقروءة.', 'يحمي خصوصية الملفات على الجهاز وفي السحابة.'],
        ],
        examTipTitle: 'نصيحة ذهبية للامتحان',
        examTip:
          'انتبه للمصطلحات: بصمة الإصبع والوجه = القياسات الحيوية (Biometrics). طريقتان للتحقق = المصادقة متعددة العوامل (MFA). تحويل البيانات لرموز سرية = التشفير (Encryption).',
      },
      terms: [
        { term: 'المصادقة متعددة العوامل (MFA)', def: 'تأكيد الهوية بطريقتين مختلفتين على الأقل مثل كلمة مرور ورمز تحقق.' },
        { term: 'التشفير (Encryption)', def: 'حماية المعلومات بتحويلها إلى رموز سرية لا يفتحها إلا الشخص المصرح له.' },
        { term: 'القياسات الحيوية (Biometrics)', def: 'استخدام سمات جسدية فريدة كبصمة الإصبع أو الوجه لفتح الجهاز.' },
      ],
      examples: [
        { text: 'تفعيل التحقق بخطوتين عبر رمز SMS بعد إدخال كلمة المرور.', enriched: false },
        { text: 'فتح الهاتف الذكي ببصمة الإصبع أو التعرف على الوجه.', enriched: false },
        { text: 'تغيير كلمة مرور بسيطة مثل 123456 إلى عبارة معقدة تضم رموزاً وأرقاماً.', enriched: true },
      ],
      mindMap: {
        center: 'حماية البيانات الرقمية',
        branches: [
          {
            title: 'كلمات المرور',
            color: '#c2207f',
            children: [
              { label: 'القوة والتنوع', info: 'أحرف كبيرة وصغيرة وأرقام ورموز خاصة.' },
              { label: 'الخصوصية', info: 'كلمة مختلفة لكل حساب وعدم مشاركتها.' },
            ],
          },
          {
            title: 'التحقق المتقدم',
            color: '#7c52aa',
            children: [
              { label: 'المصادقة MFA', info: 'تتطلب عاملين على الأقل لإثبات الهوية.' },
              { label: 'القياسات الحيوية', info: 'بصمة الإصبع أو مسح الوجه.' },
            ],
          },
          {
            title: 'حماية الملفات',
            color: '#007ea8',
            children: [
              { label: 'التشفير', info: 'يحول البيانات لرموز تحميها أثناء النقل والتخزين.' },
              { label: 'النسخ الاحتياطي', info: 'حفظ نسخة إضافية للرجوع إليها عند الضياع.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'ما المقصود باستخدام بصمة الإصبع أو الوجه لفتح الهاتف؟',
          opts: ['القياسات الحيوية (Biometrics)', 'الواقع الافتراضي', 'التداول المالي', 'الفهرس الإلكتروني'],
          ans: 0,
          exp: 'القياسات الحيوية تعتمد على الصفات الفيزيائية الفريدة للشخص.',
        },
        {
          q: 'تطلب منك المنصة كلمة المرور ثم رمزاً يصل لهاتفك، هذا يُسمى:',
          opts: ['التنمر', 'المصادقة متعددة العوامل (MFA)', 'الواقع المعزز', 'الإنترانت'],
          ans: 1,
          exp: 'طلب أكثر من طريقة تحقق يرفع أمان الحساب ويُسمى MFA.',
        },
        {
          q: 'أي كلمة مرور هي الأقوى؟',
          opts: ['123456', 'ahmed', 'K9#mP!24x', 'password'],
          ans: 2,
          exp: 'كلمة المرور القوية تمزج بين أحرف كبيرة وصغيرة وأرقام ورموز.',
        },
      ],
    },
    en: {
      unitTitle: 'Unit 2: Digital Safety & Security Precautions',
      title: 'Protecting My Digital Data',
      heroHost: 'Hero Noura',
      intro:
        'Your data is your digital treasure! How do you lock your digital door with smart locks that hackers cannot open?',
      objectives: [
        'Identify device protection methods such as strong passwords and encryption.',
        'Understand fingerprint and facial authentication (Biometrics).',
        'Apply Multi-Factor Authentication (MFA) to strengthen account security.',
      ],
      summary:
        'To protect personal and financial data on devices, we use multiple layers of defense. First: strong passwords at least 8 characters long combining uppercase, lowercase, numbers, and symbols—never reused across accounts. Second: Multi-Factor Authentication (MFA), which requires at least two ways to verify your identity (e.g., password + phone verification code). Third: Full Encryption, which scrambles data into unreadable symbols only authorized users can unlock. Fourth: Biometrics like fingerprint or facial recognition, alongside regular backups.',
      detailedExplanation: {
        coreTitle: 'Four Security Locks to Protect Your Devices & Accounts',
        coreBody:
          'Sometimes one lock is not enough to protect a home—and the same is true online! We combine four complementary layers to guard your accounts: Strong Passwords, Multi-Factor Authentication (MFA), Biometrics, and Full Encryption.',
        stepsTitle: 'How Each Protection Layer Works',
        steps: [
          {
            title: '1. Strong Passwords',
            detail:
              'Must be at least 8 characters long and mix uppercase letters (A–Z), lowercase letters (a–z), numbers (0–9), and special symbols (#@$!). Never reuse passwords.',
          },
          {
            title: '2. Multi-Factor Authentication (MFA)',
            detail:
              'Verifies your identity in at least two ways: first you type your password, then you enter a one-time code sent only to your phone.',
          },
          {
            title: '3. Biometrics',
            detail:
              'Uses unique physical traits like your fingerprint or facial recognition to unlock devices quickly and securely.',
          },
          {
            title: '4. Full Encryption',
            detail:
              'Converts files and messages into secret unreadable code; even if a stranger intercepts a file, they cannot read it without the decryption key.',
          },
        ],
        comparisonTitle: 'Comparing Security & Verification Methods',
        comparisonHeaders: ['Security Layer', 'How It Works', 'Why It Matters'],
        comparisonRows: [
          ['Strong Password', 'Mix of 8+ letters, numbers, and symbols.', 'Stops guessing attacks by hackers.'],
          ['Multi-Factor Auth (MFA)', 'Password + one-time code or prompt.', 'Protects accounts even if a password leaks.'],
          ['Biometrics', 'Fingerprint or facial recognition scan.', 'Fast verification unique to your body.'],
          ['Full Encryption', 'Scrambles data into secret code.', 'Keeps files private on devices and in the cloud.'],
        ],
        examTipTitle: 'Golden Exam Tip',
        examTip:
          'Know these key terms: Fingerprint/Face ID = Biometrics; Two or more login checks = Multi-Factor Authentication (MFA); Scrambling data into secret code = Encryption.',
      },
      terms: [
        { term: 'Multi-Factor Authentication (MFA)', def: 'Confirming your identity using at least two different methods such as a password plus a verification code.' },
        { term: 'Encryption', def: 'Protecting information by converting it into secret code only authorized people can unlock.' },
        { term: 'Biometrics', def: 'Using unique physical traits like fingerprints or facial recognition to unlock a device.' },
      ],
      examples: [
        { text: 'Turning on two-step verification with an SMS code after entering your password.', enriched: false },
        { text: 'Unlocking a smartphone with fingerprint or facial recognition.', enriched: false },
        { text: 'Replacing a weak password like 123456 with a complex mix of symbols and numbers.', enriched: true },
      ],
      mindMap: {
        center: 'Digital Data Protection',
        branches: [
          {
            title: 'Passwords',
            color: '#c2207f',
            children: [
              { label: 'Strength & Variety', info: 'Uppercase, lowercase, numbers, and symbols.' },
              { label: 'Privacy', info: 'Use a unique password for each account.' },
            ],
          },
          {
            title: 'Advanced Verification',
            color: '#7c52aa',
            children: [
              { label: 'MFA', info: 'Requires at least two factors to prove identity.' },
              { label: 'Biometrics', info: 'Fingerprint or facial scan.' },
            ],
          },
          {
            title: 'File Protection',
            color: '#007ea8',
            children: [
              { label: 'Encryption', info: 'Scrambles data during storage and transfer.' },
              { label: 'Backups', info: 'Keep an extra copy in case a device is lost.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'Using a fingerprint or face scan to unlock a phone is called:',
          opts: ['Biometrics', 'Virtual Reality', 'Stock Trading', 'Online Catalog'],
          ans: 0,
          exp: 'Biometrics relies on unique physical characteristics of the user.',
        },
        {
          q: 'A website asks for your password and then a code sent to your phone. This is called:',
          opts: ['Cyberbullying', 'Multi-Factor Authentication (MFA)', 'Augmented Reality', 'Intranet'],
          ans: 1,
          exp: 'Requiring two or more verification methods is Multi-Factor Authentication (MFA).',
        },
        {
          q: 'Which password is the strongest?',
          opts: ['123456', 'ahmed', 'K9#mP!24x', 'password'],
          ans: 2,
          exp: 'A strong password blends uppercase, lowercase, numbers, and special characters.',
        },
      ],
    },
  },
  {
    id: 8,
    unit: 2,
    num: 3,
    modelType: 'shield',
    activityType: 'phishingSpotter',
    ar: {
      unitTitle: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية',
      title: 'كن بطل الأمن السيبراني',
      heroHost: 'البطل زين',
      intro: 'المخترقون يرسلون رسائل خداعية! لنرتدِ درع الأمن السيبراني ونتعلم كيف نكتشف التهديدات ونواجهها.',
      objectives: [
        'التعرف على التهديدات السيبرانية مثل التصيد الاحتيالي وبرمجيات التخويف.',
        'تطبيق إجراءات الأمان اليومية كاستخدام برامج مكافحة الفيروسات وتحديث الأجهزة.',
        'معرفة الخطوات الصحيحة للتصرف عند الاشتباه في اختراق.',
      ],
      summary:
        'الأمن السيبراني هو حماية الأجهزة والبيانات من الهجمات الرقمية. من أبرز التهديدات: البرمجيات الخبيثة (Malware)، وبرمجيات التخويف (Scareware) التي تظهر نافذة وهمية تدعي إصابة جهازك بفيروس لدفعك لتحميل ملف ضار، والتصيد الاحتيالي (Phishing) عبر رسائل بريد أو روابط مزيفة تسرق بياناتك، وانتحال الهوية (Spoofing). للحماية: استخدم برامج مكافحة الفيروسات، حدّث نظام التشغيل باستمرار، ولا تنقر على الروابط المجهولة. وإذا تعرضت للاختراق: أبلغ شخصاً بالغاً موثوقاً، غيّر كلمات المرور، وافحص جهازك ببرنامج الحماية.',
      detailedExplanation: {
        coreTitle: 'ما هو الأمن السيبراني وكيف يخدعنا المخترقون؟',
        coreBody:
          'الأمن السيبراني هو الدرع الذي يحمي أجهزتك وحساباتك من اللصوص الرقميين. المخترقون لا يكسرون الشاشات، بل يعتمدون غالباً على الخداع النفسي أو استغلال البرامج القديمة التي لم تُحدَّث. تعلم كشف حيلهم يجعلك بطل أمن سيبراني حقيقياً!',
        stepsTitle: 'كيف تكتشف التهديدات وتتصرف بأمان؟',
        steps: [
          {
            title: '1. اكتشاف برمجيات التخويف (Scareware)',
            detail:
              'تظهر لك نافذة فجأة تقول: "جهازك مصاب بـ 10 فيروسات! اضغط هنا فوراً لتنظيفه!". هدفها تخويفك لتنزل فيروساً حقيقياً بيدك — أغلق النافذة ولا تضغط!',
          },
          {
            title: '2. اكتشاف التصيد الاحتيالي (Phishing) وانتحال الهوية',
            detail:
              'رسالة بريد أو رسالة نصية تتنكر كأنها من بنك أو شركة كبرى تطلب منك تحديث كلمة مرورك عبر رابط غريب. لا تدخل بياناتك في روابط مجهولة.',
          },
          {
            title: '3. الوقاية اليومية (مضاد الفيروسات + التحديثات)',
            detail:
              'شغّل برنامج مكافحة الفيروسات باستمرار، وحافظ على تحديث نظام التشغيل والتطبيقات لأن التحديثات تغلق الثغرات الأمنية.',
          },
          {
            title: '4. خطة الطوارئ عند الشك في الاختراق',
            detail:
              'أبلغ والديك أو معلمك فوراً، افصل الإنترنت مؤقتاً، افحص الجهاز بمكافح الفيروسات، وغيّر جميع كلمات المرور.',
          },
        ],
        comparisonTitle: 'أشهر التهديدات السيبرانية وطريقة مواجهتها',
        comparisonHeaders: ['التهديد السيبراني', 'كيف يظهر لك؟', 'التصرف الصحيح'],
        comparisonRows: [
          ['برمجيات التخويف (Scareware)', 'نافذة منبثقة مرعبة تدعي وجود فيروسات.', 'أغلق النافذة ولا تحمّل شيئاً منها.'],
          ['التصيد الاحتيالي (Phishing)', 'رسالة مزورة تطلب كلمة السر أو رقم البطاقة.', 'تجاهل الرابط وتحقق من الموقع الرسمي.'],
          ['البرمجيات الخبيثة (Malware)', 'ملفات ضارة تتلف الجهاز أو تتجسس عليه.', 'الفحص الدوري ببرامج مكافحة الفيروسات.'],
        ],
        examTipTitle: 'نصيحة ذهبية للامتحان',
        examTip:
          'انتبه للفرق: التصيد (Phishing) يغريك برسالة مزيفة لسرقة بياناتك، أما برمجيات التخويف (Scareware) فتخيفك بإنذار كاذب لتحميل برنامج ضار.',
      },
      terms: [
        { term: 'برمجيات التخويف (Scareware)', def: 'رسائل منبثقة مزيفة تخيف المستخدم بأن جهازه مخترق لحثه على تنزيل ملف ضار.' },
        { term: 'التصيد الاحتيالي (Phishing)', def: 'رسائل أو روابط خادعة تتنكر كجهات موثوقة لسرقة كلمات المرور والبيانات.' },
        { term: 'الأمن السيبراني', def: 'مجموعة الإجراءات والأدوات لحماية الشبكات والأجهزة من الهجمات الإلكترونية.' },
      ],
      examples: [
        { text: 'رفض نافذة منبثقة تقول "جهازك في خطر اضغط هنا لتنظيفه فوراً".', enriched: false },
        { text: 'تحديث نظام التشغيل وتطبيقات الهاتف لإغلاق الثغرات الأمنية.', enriched: false },
        { text: 'فصل الإنترنت وتغيير كلمات المرور وإبلاغ ولي الأمر عند ملاحظة نشاط غريب.', enriched: false },
      ],
      mindMap: {
        center: 'بطل الأمن السيبراني',
        branches: [
          {
            title: 'أشهر التهديدات',
            color: '#c53030',
            children: [
              { label: 'التصيد Phishing', info: 'رسائل مزورة تطلب تحديث بياناتك أو الدخول لرابط.' },
              { label: 'التخويف Scareware', info: 'إنذارات كاذبة لإجبارك على تحميل برمجية خبيثة.' },
            ],
          },
          {
            title: 'الوقاية',
            color: '#007ea8',
            children: [
              { label: 'مكافحة الفيروسات', info: 'تفحص الملفات وتمنع البرمجيات الضارة.' },
              { label: 'تحديث البرامج', info: 'يسد الثغرات التي يستغلها المخترقون.' },
            ],
          },
          {
            title: 'عند الاختراق',
            color: '#7c52aa',
            children: [
              { label: 'إبلاغ راشد', info: 'أخبر والديك أو معلمك أو الجهات المختصة فوراً.' },
              { label: 'تغيير الأسرار', info: 'تبديل كلمات المرور وفحص الجهاز.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'ظهرت نافذة تزعم أن جهازك مصاب بـ 10 فيروسات وتطلب منك الضغط لتحميل برنامج مجاني، هذا يُسمى:',
          opts: ['برمجيات التخويف (Scareware)', 'التخزين السحابي', 'لغة HTML', 'المحولات'],
          ans: 0,
          exp: 'برمجيات التخويف تستخدم الذعر لخداعك وتحميل برامج ضارة.',
        },
        {
          q: 'ما الخطوة الأولى الأصح عند الشك في تعرض حسابك للاختراق؟',
          opts: ['إهمال الأمر', 'إبلاغ شخص بالغ وتغيير كلمة المرور', 'نشر الخبر للغرباء', 'إرسال بياناتك للمخترق'],
          ans: 1,
          exp: 'إبلاغ والديك وتغيير كلمة المرور وفحص الجهاز يحمي حسابك بسرعة.',
        },
        {
          q: 'كيف تحمي جهازك من الثغرات الأمنية الجديدة؟',
          opts: ['إبقاء البرامج قديمة', 'تحديث نظام التشغيل ومكافح الفيروسات', 'فتح كل الروابط', 'مشاركة الواي فاي مع الجميع'],
          ans: 1,
          exp: 'التحديثات الدورية تسد الثغرات الأمنية وتضيف حماية محدثة.',
        },
      ],
    },
    en: {
      unitTitle: 'Unit 2: Digital Safety & Security Precautions',
      title: 'Be a Cybersecurity Hero',
      heroHost: 'Hero Zain',
      intro:
        'Hackers send sneaky trick messages! Let’s put on our Cybersecurity Shield and learn how to spot and stop online threats.',
      objectives: [
        'Recognize cyber threats such as Phishing, Malware, Spoofing, and Scareware.',
        'Apply daily protection habits like antivirus software and regular OS updates.',
        'Follow the right emergency steps if a device or account appears hacked.',
      ],
      summary:
        'Cybersecurity is the practice of protecting devices and data from digital attacks. Major threats include: Malware (malicious software), Scareware (fake pop-ups claiming your device has a virus to trick you into downloading harmful software), Phishing (fake emails or links disguised as trusted organizations to steal passwords), and Spoofing. To stay protected: run antivirus software, keep your operating system updated, and never click unknown links. If hacked: inform a trusted adult, change passwords, and scan your device.',
      detailedExplanation: {
        coreTitle: 'What Is Cybersecurity and How Do Hackers Trick Users?',
        coreBody:
          'Cybersecurity is the shield guarding your devices and accounts from digital thieves. Hackers rarely break hardware—they use psychological tricks or exploit outdated software. Learning to spot their traps makes you a true Cybersecurity Hero!',
        stepsTitle: 'Spotting Threats & Responding Safely',
        steps: [
          {
            title: '1. Spotting Scareware',
            detail:
              'A sudden pop-up yells: "Warning! 10 viruses detected—click here to clean now!" Its goal is to scare you into installing real malware. Close it and never click!',
          },
          {
            title: '2. Spotting Phishing & Spoofing',
            detail:
              'An email or text pretends to be a bank or famous company asking you to "verify your password" through a suspicious link. Never enter credentials from unknown links.',
          },
          {
            title: '3. Daily Prevention (Antivirus + Updates)',
            detail:
              'Keep antivirus protection running and install OS/app updates promptly because updates patch security loopholes.',
          },
          {
            title: '4. Emergency Plan if Hacked',
            detail:
              'Tell a parent or teacher right away, disconnect from the Internet if needed, scan with antivirus, and change all passwords.',
          },
        ],
        comparisonTitle: 'Common Cyber Threats & Correct Responses',
        comparisonHeaders: ['Cyber Threat', 'How It Appears', 'Safe Action'],
        comparisonRows: [
          ['Scareware', 'Alarming pop-up claiming fake virus infections.', 'Close the window and download nothing.'],
          ['Phishing', 'Fake email/message asking for passwords or bank info.', 'Ignore links and check the official website directly.'],
          ['Malware', 'Harmful files that damage or spy on your device.', 'Run regular scans using trusted antivirus software.'],
        ],
        examTipTitle: 'Golden Exam Tip',
        examTip:
          'Remember the contrast: Phishing lures you with a fake message to steal info, while Scareware frightens you with a fake virus warning to make you download harmful software.',
      },
      terms: [
        { term: 'Scareware', def: 'Fake pop-up warnings that frighten users into downloading harmful software.' },
        { term: 'Phishing', def: 'Deceptive emails or links disguised as trusted sources to steal passwords and personal data.' },
        { term: 'Cybersecurity', def: 'Tools and practices used to protect networks and devices from electronic attacks.' },
      ],
      examples: [
        { text: 'Closing a fake pop-up saying "Your PC is at risk—click here to clean immediately".', enriched: false },
        { text: 'Updating your operating system and mobile apps to close security gaps.', enriched: false },
        { text: 'Disconnecting Wi-Fi, changing passwords, and alerting parents when noticing strange account activity.', enriched: false },
      ],
      mindMap: {
        center: 'Cybersecurity Hero',
        branches: [
          {
            title: 'Top Threats',
            color: '#c53030',
            children: [
              { label: 'Phishing', info: 'Fake messages asking you to update details via a link.' },
              { label: 'Scareware', info: 'False alarms pushing you to install malware.' },
            ],
          },
          {
            title: 'Prevention',
            color: '#007ea8',
            children: [
              { label: 'Antivirus', info: 'Scans files and blocks malicious programs.' },
              { label: 'Software Updates', info: 'Patches holes that hackers try to exploit.' },
            ],
          },
          {
            title: 'If Hacked',
            color: '#7c52aa',
            children: [
              { label: 'Tell an Adult', info: 'Inform parents, teachers, or authorities immediately.' },
              { label: 'Reset Passwords', info: 'Change all passwords and scan the device.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'A pop-up claims your computer has 10 viruses and urges you to click to download a free cleaner. This is:',
          opts: ['Scareware', 'Cloud Storage', 'HTML', 'Network Switches'],
          ans: 0,
          exp: 'Scareware uses fear to trick users into downloading malicious software.',
        },
        {
          q: 'What is the best first action if you suspect your account has been hacked?',
          opts: ['Ignore it', 'Tell a trusted adult and change your password', 'Post about it to strangers', 'Reply to the hacker'],
          ans: 1,
          exp: 'Alerting parents, changing passwords, and scanning your device secures your account fast.',
        },
        {
          q: 'How do you protect your device from newly discovered security loopholes?',
          opts: ['Keep software outdated', 'Update your OS and antivirus software', 'Click every link', 'Share Wi-Fi with everyone'],
          ans: 1,
          exp: 'Regular updates patch security vulnerabilities and keep protections current.',
        },
      ],
    },
  },
  {
    id: 9,
    unit: 2,
    num: 4,
    modelType: 'stocks',
    activityType: 'stockSim',
    ar: {
      unitTitle: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية',
      title: 'التداول المالي',
      heroHost: 'الروبوت بيتو',
      intro: 'كيف تبيع الشركات أسهمها وكيف يتابع المستثمرون السوق بأمان عبر الإنترنت؟ لنتعرف على أساسيات التداول المالي الإلكتروني.',
      objectives: [
        'التعرف على مفهوم البورصة والأسهم والتداول المالي الإلكتروني.',
        'معرفة دور الوسطاء الماليين والروبوتات الاستشارية (Robo-advisors).',
        'التمييز بين التداول الآمن والمخاطر المالية عبر الإنترنت.',
      ],
      summary:
        'التداول المالي الإلكتروني هو شراء وبيع الأسهم والسندات عبر الإنترنت. البورصة (مثل البورصة المصرية) هي سوق منظم يتم فيه بيع وشراء أسهم الشركات؛ والسهم هو حصة أو جزء من ملكية شركة. في الماضي كان التداول يتم حضورياً عبر وسطاء ماليين فقط، أما اليوم فيمكن عبر المنصات الرقمية الموثوقة متابعة الأسعار وتنفيذ الصفقات بمساعدة الوسطاء الماليين المعتمدين أو تطبيقات التداول المالي والروبوتات الاستشارية التي تقدم تحليلات. وللأمان المالي يجب التحقق من ترخيص المنصة وعدم تصديق وعود الربح السريع المجهولة.',
      detailedExplanation: {
        coreTitle: 'كيف تعمل البورصة والتداول المالي الإلكتروني؟',
        coreBody:
          'تخيل شركة ناجحة لصناعة السيارات الكهربائية تريد التوسع وبناء مصانع جديدة؛ فتطرح أجزاء صغيرة من ملكيتها للبيع، ويُسمى كل جزء "سهماً" (Stock). المكان الرسمي المنظم الذي يشتري فيه الناس هذه الأسهم ويبيعونها يُسمى "البورصة" مثل البورصة المصرية.',
        stepsTitle: 'من التداول التقليدي إلى التداول الإلكتروني الذكي',
        steps: [
          {
            title: '1. ما هو السهم (Stock)؟',
            detail:
              'السهم يعني أنك تملك حصة صغيرة في شركة؛ إذا نجحت الشركة وزادت أرباحها، تزيد قيمة سهمك، وإذا خسرت قد ينخفض سعره.',
          },
          {
            title: '2. التداول التقليدي عبر الوسطاء الماليين',
            detail:
              'قديماً كان المستثمرون يتصلون بوسيط مالي (Broker) أو يحضرون في قاعة البورصة لإتمام عمليات البيع والشراء.',
          },
          {
            title: '3. التداول الإلكتروني والروبوتات الاستشارية',
            detail:
              'اليوم تسمح المنصات والتطبيقات المعتمدة بمتابعة الأسعار لحظة بلحظة من أي مكان، وتساعد الروبوتات الاستشارية (Robo-advisors) في تحليل البيانات وتقديم نصائح استثمارية.',
          },
          {
            title: '4. قواعد الأمان المالي الرقمي',
            detail:
              'تأكد دائماً أن المنصة مرخصة رسمياً، ولا ترسل أموالك أو بياناتك لإعلانات تعد بمضاعفة المال في دقائق لأنها غالباً احتيال.',
          },
        ],
        comparisonTitle: 'أطراف وأدوات السوق المالي الرقمي',
        comparisonHeaders: ['المفهوم', 'دوره في السوق', 'مثال تطبيقي'],
        comparisonRows: [
          ['البورصة (Stock Exchange)', 'السوق المنظم لتداول الأسهم والسندات.', 'البورصة المصرية (EGX).'],
          ['الوسيط المالي (Broker)', 'شخص أو شركة مرخصة تنفذ وتوجه الصفقات.', 'استشارة وسيط مالي معتمد قبل الشراء.'],
          ['الروبوتات الاستشارية', 'تطبيقات ذكية تحلل السوق وتقترح خططاً.', 'تطبيق تحليل الأسهم للمستثمرين.'],
        ],
        examTipTitle: 'نصيحة ذهبية للامتحان',
        examTip:
          'تذكر: البورصة هي "سوق منظم لبيع وشراء الأسهم"، والسهم هو "حصة من ملكية الشركة"، ولا نتعامل أبداً مع منصات تداول غير مرخصة.',
      },
      terms: [
        { term: 'البورصة', def: 'سوق منظم لبيع وشراء أسهم الشركات والسندات المالية.' },
        { term: 'السهم (Stock)', def: 'جزء أو حصة صغيرة من ملكية شركة معينة.' },
        { term: 'التداول الإلكتروني', def: 'إجراء عمليات البيع والشراء في السوق المالي عبر الإنترنت.' },
      ],
      examples: [
        { text: 'متابعة مؤشرات البورصة المصرية عبر موقعها الرسمي المعتمد.', enriched: false },
        { text: 'استشارة وسيط مالي مرخص قبل اتخاذ قرار استثماري.', enriched: false },
        { text: 'رفض إعلان عبر التواصل الاجتماعي يعد بمضاعفة النقود خلال ساعة.', enriched: true },
      ],
      mindMap: {
        center: 'التداول المالي الإلكتروني',
        branches: [
          {
            title: 'المفاهيم الأساسية',
            color: '#c2207f',
            children: [
              { label: 'البورصة', info: 'سوق منظم لتداول الأوراق المالية مثل البورصة المصرية.' },
              { label: 'الأسهم', info: 'حصص في ملكية الشركات تتغير قيمتها وفق الأداء.' },
            ],
          },
          {
            title: 'أدوات التداول',
            color: '#007ea8',
            children: [
              { label: 'الوسيط المالي', info: 'خبير مرخص ينفذ ويوجه عمليات البيع والشراء.' },
              { label: 'المنصات الذكية', info: 'تطبيقات موثوقة وروبوتات استشارية للتحليل.' },
            ],
          },
          {
            title: 'الأمان المالي',
            color: '#7c52aa',
            children: [
              { label: 'الترخيص', info: 'التعامل فقط مع منصات خاضعة للرقابة.' },
              { label: 'الحذر من الاحتيال', info: 'تجنب عروض الثراء السريع الوهمية.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'ماذا يُطلق على حصة صغيرة من ملكية شركة مطروحة للتداول؟',
          opts: ['السهم', 'المودم', 'الوسم', 'الإنترانت'],
          ans: 0,
          exp: 'السهم يمثل جزءاً من ملكية الشركة في سوق البورصة.',
        },
        {
          q: 'ما القاعدة الذهبية قبل استخدام أي تطبيق للتداول المالي؟',
          opts: ['التأكد من أنه مرخص وموثوق', 'مشاركة كلمة المرور', 'إغلاق مكافح الفيروسات', 'تصديق الإعلانات المجهولة'],
          ans: 0,
          exp: 'يجب التعامل فقط مع الوسطاء والمنصات المالية المرخصة.',
        },
        {
          q: 'السوق المنظم لبيع وشراء أسهم الشركات في مصر يُسمى:',
          opts: ['البورصة المصرية', 'الشبكة العنكبوتية', 'جدار الحماية', 'الواقع المعزز'],
          ans: 0,
          exp: 'البورصة المصرية هي السوق المنظم لتداول الأسهم والسندات.',
        },
      ],
    },
    en: {
      unitTitle: 'Unit 2: Digital Safety & Security Precautions',
      title: 'Financial Trading',
      heroHost: 'Bito the Robot',
      intro:
        'How do companies sell shares and how do investors follow markets safely online? Let’s explore the basics of electronic financial trading.',
      objectives: [
        'Understand the stock exchange, stocks, and electronic financial trading.',
        'Learn the roles of financial brokers and robo-advisors.',
        'Distinguish safe, licensed trading from online financial scams.',
      ],
      summary:
        'Electronic financial trading is buying and selling stocks and bonds over the Internet. A Stock Exchange (such as the Egyptian Exchange) is an organized market where company shares are bought and sold; a Stock (share) represents a small part of a company’s ownership. Previously, trading happened mainly in person through financial brokers, whereas today licensed digital platforms let investors track prices and execute trades with certified brokers or financial apps and Robo-advisors that offer automated analysis. For safety, always verify platform licensing and ignore get-rich-quick scams.',
      detailedExplanation: {
        coreTitle: 'How Do Stock Exchanges & E-Trading Work?',
        coreBody:
          'Imagine a successful electric-car company that wants to grow and build new factories; it sells tiny slices of ownership called "Stocks" (or shares). The official, regulated marketplace where people buy and sell these shares is called a "Stock Exchange", such as the Egyptian Exchange (EGX).',
        stepsTitle: 'From Traditional Trading Floors to Smart E-Trading',
        steps: [
          {
            title: '1. What Is a Stock?',
            detail:
              'Owning a stock means owning a tiny share of a company. When the company grows and performs well, the stock value can rise; if it struggles, the price can fall.',
          },
          {
            title: '2. Financial Brokers',
            detail:
              'Traditionally, investors worked through licensed financial brokers in person or by phone to buy and sell shares.',
          },
          {
            title: '3. E-Trading Platforms & Robo-Advisors',
            detail:
              'Today, trusted apps let users follow live prices anywhere, while Robo-advisors analyze data to offer investment guidance.',
          },
          {
            title: '4. Digital Financial Safety Rules',
            detail:
              'Only use officially licensed platforms and brokers. Never trust social media ads promising to double your money overnight—those are scams.',
          },
        ],
        comparisonTitle: 'Key Players & Tools in Financial Trading',
        comparisonHeaders: ['Term', 'Role in the Market', 'Practical Example'],
        comparisonRows: [
          ['Stock Exchange', 'Regulated marketplace for buying and selling stocks.', 'The Egyptian Exchange (EGX).'],
          ['Financial Broker', 'Licensed expert who guides and executes trades.', 'Consulting a certified broker before investing.'],
          ['Robo-Advisors', 'Smart apps analyzing market data to guide plans.', 'Automated portfolio analysis tools.'],
        ],
        examTipTitle: 'Golden Exam Tip',
        examTip:
          'Remember: a Stock Exchange is an "organized market for buying and selling stocks", a Stock is "part ownership of a company", and investors must only use licensed platforms.',
      },
      terms: [
        { term: 'Stock Exchange', def: 'An organized market for buying and selling company stocks and financial bonds.' },
        { term: 'Stock (Share)', def: 'A small part or share of ownership in a specific company.' },
        { term: 'Electronic Trading', def: 'Conducting financial market buying and selling over the Internet.' },
      ],
      examples: [
        { text: 'Checking Egyptian Exchange (EGX) market indexes on its official certified website.', enriched: false },
        { text: 'Consulting a licensed financial broker before making an investment decision.', enriched: false },
        { text: 'Rejecting a social media ad promising to double your money in one hour.', enriched: true },
      ],
      mindMap: {
        center: 'Electronic Financial Trading',
        branches: [
          {
            title: 'Core Concepts',
            color: '#c2207f',
            children: [
              { label: 'Stock Exchange', info: 'Regulated market for securities like the Egyptian Exchange.' },
              { label: 'Stocks', info: 'Ownership shares whose value shifts with performance.' },
            ],
          },
          {
            title: 'Trading Tools',
            color: '#007ea8',
            children: [
              { label: 'Financial Broker', info: 'Licensed expert executing and advising on trades.' },
              { label: 'Smart Platforms', info: 'Trusted apps and Robo-advisors for analysis.' },
            ],
          },
          {
            title: 'Financial Safety',
            color: '#7c52aa',
            children: [
              { label: 'Licensing', info: 'Deal only with regulated, licensed platforms.' },
              { label: 'Scam Alert', info: 'Avoid fake get-rich-quick promises.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'What do we call a small share of ownership in a company traded on the market?',
          opts: ['Stock', 'Modem', 'HTML Tag', 'Intranet'],
          ans: 0,
          exp: 'A stock represents partial ownership of a company on the stock exchange.',
        },
        {
          q: 'What is the golden rule before using any financial trading app?',
          opts: ['Verify it is licensed and trusted', 'Share your password', 'Turn off antivirus', 'Trust anonymous ads'],
          ans: 0,
          exp: 'Always deal exclusively with licensed, regulated brokers and platforms.',
        },
        {
          q: 'The organized market for buying and selling company shares in Egypt is called:',
          opts: ['The Egyptian Exchange', 'World Wide Web', 'Firewall', 'Augmented Reality'],
          ans: 0,
          exp: 'The Egyptian Exchange is the regulated market for stocks and bonds.',
        },
      ],
    },
  },
  {
    id: 10,
    unit: 2,
    num: 5,
    modelType: 'cloud',
    activityType: 'cloudPlanner',
    ar: {
      unitTitle: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية',
      title: 'الحوسبة السحابية',
      heroHost: 'البطلة نورة',
      intro: 'هل يمكنك فتح ملفاتك المدرسية من أي جهاز دون فلاشة USB؟ نعم، بفضل الحوسبة السحابية!',
      objectives: [
        'توضيح مفهوم الحوسبة السحابية (Cloud Computing) ومبدأ عملها.',
        'تحديد مميزات الحوسبة السحابية مثل توفير المساحة وسهولة المشاركة.',
        'معرفة عيوبها أو تحدياتها مثل الحاجة للإنترنت وتكلفة المساحات الكبيرة.',
      ],
      summary:
        'الحوسبة السحابية (Cloud Computing) هي تقنية تتيح تخزين البيانات والبرامج والوصول إليها عبر خوادم بعيدة متصلة بالإنترنت بدلاً من تخزينها فقط على القرص الصلب لجهازك. من مميزاتها: تحرير مساحة على جهازك، إمكانية الوصول لملفاتك من أي مكان وفي أي وقت، النسخ الاحتياطي التلقائي، وسهولة مشاركة الملفات مع الزملاء وتشفيرها. ومن تحدياتها: تتطلب اتصالاً مستقراً بالإنترنت، وقد تتطلب رسوماً عند الحاجة لمساحة تخزين أكبر، كما يجب حماية الحساب بكلمة مرور قوية ومصادقة متعددة العوامل لحماية الخصوصية.',
      detailedExplanation: {
        coreTitle: 'ما هي السحابة (The Cloud) وأين تُحفظ ملفاتنا حقاً؟',
        coreBody:
          'لا توجد ملفاتنا في السحاب الحقيقي في السماء! بل كلمة "السحابة" تعني خوادم عملاقة (Servers) موجودة في مراكز بيانات آمنة ومتصلة بالإنترنت على مدار الساعة. عندما ترفع صورة أو بحثاً إلى السحابة، يمكنك فتحه من هاتفك أو حاسوب المدرسة في أي وقت دون الحاجة لفلاشة USB.',
        stepsTitle: 'كيف تعمل الحوسبة السحابية؟ وما إيجابياتها وتحدياتها؟',
        steps: [
          {
            title: '1. التخزين والوصول من أي مكان',
            detail:
              'بدلاً من ملء ذاكرة هاتفك أو حاسوبك، تُحفظ الملفات على خوادم الإنترنت لتصل إليها من أي جهاز مسجل بحسابك.',
          },
          {
            title: '2. النسخ الاحتياطي والمشاركة السهلة',
            detail:
              'لو تعطل جهازك فجأة، تبقى ملفاتك آمنة في السحابة! كما يمكنك مشاركة ملف كبير مع فريقك برابط سريع.',
          },
          {
            title: '3. تحديات السحابة (الإنترنت والتكلفة)',
            detail:
              'تحتاج لاتصال بالإنترنت لفتح الملفات السحابية غير المحفوظة محلياً، والمساحة المجانية محدودة وقد تحتاج اشتراكاً مدفوعاً للمساحات الضخمة.',
          },
          {
            title: '4. أمان الملفات في السحابة',
            detail:
              'قد تتعرض الحسابات الضعيفة للاختراق، لذا احمِ حسابك السحابي بكلمة مرور قوية + المصادقة متعددة العوامل MFA + التشفير.',
          },
        ],
        comparisonTitle: 'مقارنة: التخزين المحلي (على الجهاز) مقابل الحوسبة السحابية',
        comparisonHeaders: ['المعيار', 'التخزين المحلي (القرص الصلب)', 'التخزين السحابي (Cloud)'],
        comparisonRows: [
          ['الاتصال بالإنترنت', 'يعمل دون إنترنت دائماً.', 'يحتاج إنترنت للرفع والمزامنة والوصول.'],
          ['الوصول من أجهزة أخرى', 'تحتاج لنقل الملف بفلاشة USB.', 'متاح من أي جهاز في أي مكان.'],
          ['الأمان عند تلف الجهاز', 'قد تُفقد الملفات إذا تلف القرص.', 'محفوظة كنسخة احتياطية على الخوادم.'],
        ],
        examTipTitle: 'نصيحة ذهبية للامتحان',
        examTip:
          'تذكر دائماً أن للحوسبة السحابية مميزات (توفير المساحة، النسخ الاحتياطي، الوصول من أي مكان) وعيوباً/تحديات (تتطلب اتصالاً بالإنترنت، تكلفة المساحات الإضافية).',
      },
      terms: [
        { term: 'الحوسبة السحابية', def: 'تخزين البيانات وتشغيل البرامج عبر خوادم على الإنترنت للوصول إليها من أي جهاز.' },
        { term: 'النسخ الاحتياطي السحابي', def: 'حفظ نسخة من ملفاتك تلقائياً على السحابة لحمايتها من الفقدان.' },
        { term: 'الخوادم (Servers)', def: 'أجهزة حاسوب عملاقة تخزن بيانات المستخدمين وتدير خدمات السحابة.' },
      ],
      examples: [
        { text: 'فتح عرض تقديمي أعددته في المنزل على جهاز الفصل عبر السحابة.', enriched: false },
        { text: 'حفظ صور المشروع المدرسي سحابياً لتوفير مساحة على الهاتف.', enriched: false },
        { text: 'تفعيل تشفير الحساب والمصادقة بخطوتين قبل رفع أي مستندات مهمة.', enriched: true },
      ],
      mindMap: {
        center: 'الحوسبة السحابية',
        branches: [
          {
            title: 'المميزات',
            color: '#15803d',
            children: [
              { label: 'الوصول من أي مكان', info: 'فتح الملفات من الهاتف أو اللوحي أو الحاسوب.' },
              { label: 'النسخ الاحتياطي', info: 'حماية الملفات إذا تعطل جهازك.' },
            ],
          },
          {
            title: 'التحديات',
            color: '#b45309',
            children: [
              { label: 'الاعتماد على الإنترنت', info: 'تحتاج اتصالاً للوصول للملفات غير المحفوظة محلياً.' },
              { label: 'التكلفة والأمان', info: 'المساحات الكبيرة مدفوعة وتلزمها حماية قوية.' },
            ],
          },
          {
            title: 'حماية السحابة',
            color: '#7c52aa',
            children: [
              { label: 'كلمة مرور قوية', info: 'تمنع الوصول غير المصرح به.' },
              { label: 'المصادقة MFA', info: 'تضيف طبقة تأكيد إضافية عند تسجيل الدخول.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'أي من الآتي يُعد من أهم مميزات الحوسبة السحابية؟',
          opts: ['الوصول للملفات من أي مكان عبر الإنترنت', 'العمل دون كهرباء للأبد', 'إلغاء الحاجة لكلمات المرور', 'زيادة وزن الجهاز'],
          ans: 0,
          exp: 'تتيح السحابة الوصول إلى ملفاتك من أي جهاز متصل بالإنترنت.',
        },
        {
          q: 'ما أبرز تحدٍّ قد يواجهك عند استخدام التخزين السحابي؟',
          opts: ['انقطاع الاتصال بالإنترنت', 'صغر حجم الشاشة', 'تغير لون لوحة المفاتيح', 'سرعة الطابعة'],
          ans: 0,
          exp: 'الوصول إلى الملفات السحابية يتطلب غالباً اتصالاً بالإنترنت.',
        },
        {
          q: 'لحماية ملفاتك المخزنة على السحابة من السرقة يجب استخدام:',
          opts: ['كلمة مرور قوية ومصادقة MFA', 'كلمة مرور 1111', 'مشاركة الرابط مع الغرباء', 'إيقاف التحديثات'],
          ans: 0,
          exp: 'كلمة المرور القوية وMFA تحميان حسابك السحابي من الاختراق.',
        },
      ],
    },
    en: {
      unitTitle: 'Unit 2: Digital Safety & Security Precautions',
      title: 'Cloud Computing',
      heroHost: 'Hero Noura',
      intro:
        'Can you open your school files from any device without carrying a USB flash drive? Yes—thanks to Cloud Computing!',
      objectives: [
        'Explain Cloud Computing and how remote servers work.',
        'Identify advantages of cloud computing such as saving device space and easy file sharing.',
        'Recognize challenges such as requiring Internet access and fees for extra storage.',
      ],
      summary:
        'Cloud Computing is a technology that allows storing data and running programs over remote servers connected to the Internet instead of relying only on your device’s hard drive. Advantages include freeing up local storage, accessing files anywhere anytime, automatic backups, and easy encrypted sharing with classmates. Challenges include needing a stable Internet connection, potential costs for larger storage plans, and the need to protect accounts with strong passwords and Multi-Factor Authentication (MFA).',
      detailedExplanation: {
        coreTitle: 'What Is "The Cloud" and Where Are Files Really Saved?',
        coreBody:
          'Your files are not floating in real sky clouds! "The Cloud" refers to powerful remote computer servers housed in secure data centers connected to the Internet 24/7. When you save a project to the cloud, you can open it from home or from a school computer without needing a USB drive.',
        stepsTitle: 'How Cloud Computing Works: Benefits & Challenges',
        steps: [
          {
            title: '1. Save Space & Access Anywhere',
            detail:
              'Instead of filling up your phone or laptop drive, files live on Internet servers accessible from any signed-in device.',
          },
          {
            title: '2. Automatic Backups & Easy Sharing',
            detail:
              'Even if your computer breaks, your cloud files stay safe! You can also share large projects with teammates using a link.',
          },
          {
            title: '3. Key Challenges (Internet & Cost)',
            detail:
              'You usually need an Internet connection to reach cloud files, and free storage is limited—larger capacities may require a fee.',
          },
          {
            title: '4. Keeping Cloud Data Safe',
            detail:
              'Protect your cloud account using a strong unique password, Multi-Factor Authentication (MFA), and data encryption.',
          },
        ],
        comparisonTitle: 'Local Storage vs. Cloud Storage',
        comparisonHeaders: ['Factor', 'Local Storage (Hard Drive)', 'Cloud Storage'],
        comparisonRows: [
          ['Internet Needed?', 'Works offline at all times.', 'Needs Internet to sync, upload, and access.'],
          ['Multi-Device Access', 'Requires copying files via USB drive.', 'Available from any device anywhere.'],
          ['If Device Breaks', 'Files may be lost without a backup.', 'Safely backed up on remote servers.'],
        ],
        examTipTitle: 'Golden Exam Tip',
        examTip:
          'Remember both sides of Cloud Computing: Pros (saves space, backups, anywhere access) and Cons/Challenges (depends on Internet access, extra storage can cost money).',
      },
      terms: [
        { term: 'Cloud Computing', def: 'Storing data and running programs on Internet servers so they can be accessed from any device.' },
        { term: 'Cloud Backup', def: 'Automatically saving copies of your files on the cloud to protect against loss.' },
        { term: 'Servers', def: 'Powerful computers in data centers that store user files and run cloud services.' },
      ],
      examples: [
        { text: 'Opening a presentation you created at home on a classroom computer via the cloud.', enriched: false },
        { text: 'Saving school project photos in the cloud to free up phone storage.', enriched: false },
        { text: 'Enabling account encryption and two-step MFA before uploading important documents.', enriched: true },
      ],
      mindMap: {
        center: 'Cloud Computing',
        branches: [
          {
            title: 'Advantages',
            color: '#15803d',
            children: [
              { label: 'Access Anywhere', info: 'Open files from a phone, tablet, or computer.' },
              { label: 'Auto Backup', info: 'Protects files if your device breaks or is lost.' },
            ],
          },
          {
            title: 'Challenges',
            color: '#b45309',
            children: [
              { label: 'Internet Required', info: 'Needs connectivity for non-local cloud files.' },
              { label: 'Cost & Security', info: 'Large storage tiers cost money and need strong locks.' },
            ],
          },
          {
            title: 'Cloud Security',
            color: '#7c52aa',
            children: [
              { label: 'Strong Password', info: 'Blocks unauthorized access.' },
              { label: 'MFA Protection', info: 'Adds a second verification step at sign-in.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'Which of the following is a major advantage of Cloud Computing?',
          opts: ['Access files from anywhere via the Internet', 'Works forever without electricity', 'Removes the need for passwords', 'Makes devices heavier'],
          ans: 0,
          exp: 'The cloud allows you to access your files from any Internet-connected device.',
        },
        {
          q: 'What is a key challenge when using cloud storage?',
          opts: ['Losing Internet connectivity', 'Small screen size', 'Keyboard color', 'Printer speed'],
          ans: 0,
          exp: 'Accessing cloud-stored files typically requires an active Internet connection.',
        },
        {
          q: 'To protect files stored in the cloud from theft, you should use:',
          opts: ['A strong password and MFA', 'Password 1111', 'Public links for strangers', 'Disabled updates'],
          ans: 0,
          exp: 'Strong passwords and MFA protect cloud accounts from unauthorized access.',
        },
      ],
    },
  },
  {
    id: 11,
    unit: 2,
    num: 6,
    modelType: 'drive',
    activityType: 'driveShareLab',
    ar: {
      unitTitle: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية',
      title: 'تطبيقات التخزين السحابي',
      heroHost: 'البطل زين',
      intro: 'ختامها مسك! لنتعلم كيف نستخدم تطبيقات التخزين السحابي مثل OneDrive وGoogle Drive لنعمل معاً في فريق واحد!',
      objectives: [
        'التعرف على أشهر تطبيقات التخزين السحابي مثل Microsoft OneDrive وGoogle Drive.',
        'تطبيق خطوات رفع الملفات وتنظيم المجلدات السحابية.',
        'ضبط أذونات المشاركة (للعرض فقط أو للتعديل) بأمان.',
      ],
      summary:
        'من أشهر تطبيقات التخزين السحابي الموثوقة: Microsoft OneDrive (المدمج مع حزمة Microsoft 365) وGoogle Drive. لرفع ملف إلى OneDrive أو Drive: نسجل الدخول، ننشئ مجلداً منظماً، نضغط على "جديد" أو "تحميل" (Upload)، ثم نختار الملف أو المجلد من جهازنا. وعند مشاركة ملف مع زملاء أو معلم، نحدد الصلاحيات بدقة: "للعرض فقط" (View) لمنع التعديل غير المرغوب، أو "للتعديل" (Edit) للعمل الجماعي المتزامن على المشروع. ونختار دائماً ألا نمنح صلاحية التعديل أو الرابط العام إلا للأشخاص الموثوقين.',
      detailedExplanation: {
        coreTitle: 'تطبيقات التخزين السحابي العملية: OneDrive وGoogle Drive',
        coreBody:
          'بعد أن عرفنا فكرة الحوسبة السحابية، نتعلم اليوم التطبيق العملي! تطبيقات مثل Microsoft OneDrive وGoogle Drive تمنحك مكتباً رقمياً متكاملاً على الإنترنت: تحفظ ملفاتك، ترتبها في مجلدات، وتعمل على نفس العرض التقديمي أو البحث مع أصدقائك في نفس اللحظة.',
        stepsTitle: 'خطوات رفع ومشاركة ملف على OneDrive أو Google Drive بأمان',
        steps: [
          {
            title: '1. تسجيل الدخول وتنظيم المجلدات',
            detail:
              'ادخل بحسابك الموثوق وأنشئ مجلدات بأسماء واضحة (مثل: "مشروعات الصف السادس - تكنولوجيا") لسهولة العثور عليها.',
          },
          {
            title: '2. تحميل/رفع الملف (Upload)',
            detail:
              'اضغط على زر "جديد" (New) أو "تحميل" (Upload)، ثم اختر "ملف" أو "مجلد" من جهازك ليتم رفعه إلى السحابة.',
          },
          {
            title: '3. مشاركة الملف وضبط الصلاحيات',
            detail:
              'اضغط على "مشاركة" (Share)، واكتب البريد الإلكتروني للزميل أو المعلم، ثم حدد الإذن المناسب بدقة.',
          },
          {
            title: '4. اختيار الإذن الآمن: عرض فقط أم تعديل؟',
            detail:
              'إذا كان الملف نهائياً ولا تريد تغييره (مثل واجب مكتمل للمعلم)، اختر "للعرض فقط" (View). وإذا كنتم فريقاً تكتبون البحث معاً، اختر "للتعديل" (Edit) للأشخاص الموثوقين فقط.',
          },
        ],
        comparisonTitle: 'جدول أذونات المشاركة في تطبيقات السحابة',
        comparisonHeaders: ['نوع الإذن (Permission)', 'ماذا يستطيع المستلم فعله؟', 'متى نستخدمه؟'],
        comparisonRows: [
          ['للعرض فقط (Can View)', 'يقرأ الملف أو يشاهده دون تغيير أو حذف.', 'عند تسليم واجب مكتمل أو إرسال ملف نهائي.'],
          ['للتعديل (Can Edit)', 'يكتب ويضيف ويعدل داخل الملف معك.', 'عند العمل الجماعي على بحث مع زملاء الفريق الموثوقين.'],
        ],
        examTipTitle: 'نصيحة ذهبية للامتحان',
        examTip:
          'احفظ الخطوتين جيداً: رفع الملف من جهازك إلى السحابة يُسمى (Upload / تحميل)، وتحديد من يقرأ أو يغير الملف يُسمى (أذونات المشاركة: View للعرض فقط وEdit للتعديل).',
      },
      terms: [
        { term: 'OneDrive / Google Drive', def: 'من أشهر تطبيقات التخزين السحابي لرفع الملفات ومشاركتها والعمل عليها عبر الإنترنت.' },
        { term: 'التحميل (Upload)', def: 'رفع ملف أو مجلد من جهازك الشخصي لحفظه داخل السحابة.' },
        { term: 'أذونات المشاركة', def: 'تحديد صلاحية المستخدمين الآخرين للملف: عرض فقط أو تعليق أو تعديل.' },
      ],
      examples: [
        { text: 'مشاركة ملف بحث جماعي في OneDrive مع فريقك بصلاحية "يمكنه التعديل".', enriched: false },
        { text: 'إرسال واجب مكتمل للمعلم بصلاحية "للعرض فقط" أو عبر رابط محدد له.', enriched: false },
        { text: 'ترتيب مجلدات السحابة حسب المواد الدراسية لتسهيل الوصول قبل الاختبارات.', enriched: true },
      ],
      mindMap: {
        center: 'تطبيقات التخزين السحابي',
        branches: [
          {
            title: 'أشهر التطبيقات',
            color: '#007ea8',
            children: [
              { label: 'Microsoft OneDrive', info: 'يرتبط بـ Word وPowerPoint ويتيح التحرير المتزامن.' },
              { label: 'Google Drive', info: 'يوفر مساحة مجانية ومشاركة سلسة للملفات.' },
            ],
          },
          {
            title: 'إدارة الملفات',
            color: '#c2207f',
            children: [
              { label: 'رفع Upload', info: 'نقل الملفات والمجلدات من الجهاز للسحابة.' },
              { label: 'تنظيم المجلدات', info: 'تسمية المجلدات بوضوح لسهولة البحث.' },
            ],
          },
          {
            title: 'إعدادات المشاركة',
            color: '#7c52aa',
            children: [
              { label: 'عرض فقط View', info: 'يقرأ الشخص الملف دون تغييره.' },
              { label: 'تعديل Edit', info: 'يسمح للفريق بالتعاون والكتابة معاً.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'عند مشاركة ملف نهائي للقراءة فقط دون تغيير محتواه نختار صلاحية:',
          opts: ['التعديل الكامل', 'للعرض فقط (View)', 'الحذف', 'الترقية'],
          ans: 1,
          exp: 'صلاحية للعرض فقط تسمح بالقراءة دون تعديل الملف.',
        },
        {
          q: 'أي من التطبيقات التالية يُعد تطبيق تخزين سحابي شهيراً من مايكروسوفت؟',
          opts: ['OneDrive', 'Paint', 'Calculator', 'HTML'],
          ans: 0,
          exp: 'Microsoft OneDrive من أشهر تطبيقات التخزين السحابي.',
        },
        {
          q: 'عملية نقل ملف من حاسوبك إلى مجلدك في Google Drive تُسمى:',
          opts: ['التحميل/الرفع (Upload)', 'التشفير', 'الواقع المعزز', 'التصيد'],
          ans: 0,
          exp: 'الرفع (Upload) يرسل الملف من جهازك إلى الخادم السحابي.',
        },
      ],
    },
    en: {
      unitTitle: 'Unit 2: Digital Safety & Security Precautions',
      title: 'Cloud Storage Applications',
      heroHost: 'Hero Zain',
      intro:
        'Saving the best for last! Let’s learn how to use cloud storage apps like Microsoft OneDrive and Google Drive to collaborate safely as a team!',
      objectives: [
        'Recognize popular cloud storage apps such as Microsoft OneDrive and Google Drive.',
        'Follow steps to upload files and organize cloud folders neatly.',
        'Set sharing permissions (View Only vs. Edit) safely.',
      ],
      summary:
        'Popular trusted cloud storage apps include Microsoft OneDrive (integrated with Microsoft 365) and Google Drive. To upload a file to OneDrive or Drive: sign in, create an organized folder, click "New" or "Upload", and choose the file or folder from your device. When sharing with classmates or teachers, set permissions carefully: "View" prevents unwanted changes, while "Edit" lets trusted teammates collaborate in real time. Never grant public edit access to strangers.',
      detailedExplanation: {
        coreTitle: 'Cloud Storage in Action: OneDrive & Google Drive',
        coreBody:
          'Now that we understand how the cloud works, let’s put it into practice! Apps like Microsoft OneDrive and Google Drive give you an online digital desk where you store files, organize them into subject folders, and co-edit presentations or reports with teammates at the same time.',
        stepsTitle: 'Steps to Upload & Share Safely on OneDrive or Google Drive',
        steps: [
          {
            title: '1. Sign In & Organize Folders',
            detail:
              'Sign into your trusted account and create clearly named folders (e.g., "Grade 6 ICT Projects") so files stay easy to find.',
          },
          {
            title: '2. Upload Your File',
            detail:
              'Click "New" or "Upload", then choose a file or folder from your computer to send it to the cloud.',
          },
          {
            title: '3. Share with Specific People',
            detail:
              'Click "Share", type the email address of your teacher or teammate, and choose the right permission level.',
          },
          {
            title: '4. Choose Safe Permissions: View vs. Edit',
            detail:
              'For a finished homework file that shouldn’t be altered, pick "Can View". For live group teamwork with trusted classmates, pick "Can Edit".',
          },
        ],
        comparisonTitle: 'Cloud Sharing Permissions Guide',
        comparisonHeaders: ['Permission Level', 'What Can Recipients Do?', 'When to Use It'],
        comparisonRows: [
          ['Can View', 'Read or inspect the file without modifying or deleting it.', 'Submitting completed homework or sharing final reports.'],
          ['Can Edit', 'Write, add content, and update the file together.', 'Collaborating on a group project with trusted teammates.'],
        ],
        examTipTitle: 'Golden Exam Tip',
        examTip:
          'Remember these two actions: moving a file from your PC to the cloud is called "Upload", and choosing who can read or change a shared file is setting "Sharing Permissions" (View vs. Edit).',
      },
      terms: [
        { term: 'OneDrive / Google Drive', def: 'Popular cloud storage apps for uploading, organizing, sharing, and collaborating on files online.' },
        { term: 'Upload', def: 'Sending a file or folder from your personal device to store it in the cloud.' },
        { term: 'Sharing Permissions', def: 'Controlling what others can do with your shared file: View only, Comment, or Edit.' },
      ],
      examples: [
        { text: 'Sharing a group research file in OneDrive with your team using "Can Edit" permission.', enriched: false },
        { text: 'Sending a completed assignment to your teacher set to "Can View" only.', enriched: false },
        { text: 'Organizing cloud folders by school subject to find study files fast before exams.', enriched: true },
      ],
      mindMap: {
        center: 'Cloud Storage Apps',
        branches: [
          {
            title: 'Popular Apps',
            color: '#007ea8',
            children: [
              { label: 'Microsoft OneDrive', info: 'Connects with Word & PowerPoint for live co-editing.' },
              { label: 'Google Drive', info: 'Provides free storage and smooth file sharing.' },
            ],
          },
          {
            title: 'File Management',
            color: '#c2207f',
            children: [
              { label: 'Upload', info: 'Transfers files and folders from your device to the cloud.' },
              { label: 'Folder Structure', info: 'Label folders clearly for quick searching.' },
            ],
          },
          {
            title: 'Sharing Settings',
            color: '#7c52aa',
            children: [
              { label: 'View Only', info: 'Lets people read without changing your file.' },
              { label: 'Can Edit', info: 'Allows teammates to collaborate and write together.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'When sharing a final file for reading only without changes, which permission should you select?',
          opts: ['Full Edit', 'Can View (View Only)', 'Delete', 'Upgrade'],
          ans: 1,
          exp: 'View Only permission lets others read the file without modifying it.',
        },
        {
          q: 'Which of the following is a well-known cloud storage app by Microsoft?',
          opts: ['OneDrive', 'Paint', 'Calculator', 'HTML'],
          ans: 0,
          exp: 'Microsoft OneDrive is one of the most popular cloud storage applications.',
        },
        {
          q: 'Transferring a file from your computer into your Google Drive folder is called:',
          opts: ['Upload', 'Encryption', 'Augmented Reality', 'Phishing'],
          ans: 0,
          exp: 'Uploading sends a file from your local device to the cloud server.',
        },
      ],
    },
  },
];
