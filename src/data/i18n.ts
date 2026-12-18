import type { Language } from '../types';

export interface UiStrings {
  pageTitle: string;
  brandTitleStart: string;
  brandTitleEm: string;
  brandTitleEnd: string;
  brandSub: string;
  starUnit: string;
  lessonUnit: string;
  soundOn: string;
  soundOff: string;
  reset: string;
  confirmReset: string;
  navWorld: string;
  navLessons: string;
  navGames: string;
  navAi: string;
  levelPrefix: string;
  ranks: {
    explorer: string;
    networkHero: string;
    cloudEngineer: string;
    cyberLeader: string;
  };
  world: {
    robotName: string;
    welcomeMsg: string;
    zoneCentral: string;
    zoneUnit1: string;
    zoneUnit1Msg: string;
    zoneUnit2: string;
    zoneUnit2Msg: string;
    zoneGames: string;
    zoneGamesMsg: string;
    openedPortalMsg: string;
    btnUnit1: string;
    btnUnit2: string;
    btnGames: string;
    btnOverview: string;
    portalsTitle: string;
    portalsDesc: string;
    treasureTitle: string;
    treasureDesc: string;
    treasureBtn: string;
    treasureChallengePrefix: string;
    treasureWin: string;
    treasureLose: string;
    close: string;
    unitShort: string;
    lessonShort: string;
  };
  lessons: {
    chooseLabel: string;
    unitLabel: string;
    lessonLabel: string;
    completionLabel: string;
    nextLessonBtn: string;
    objectivesTitle: string;
    drag3dHint: string;
    tabs: {
      explain: string;
      summary: string;
      mindmap: string;
      practice: string;
    };
    detailedBadge: string;
    detailedHeader: string;
    detailedCompleteBtn: string;
    detailedDoneBtn: string;
    askAiAboutLesson: string;
    summaryTitle: string;
    summaryCompleteBtn: string;
    summaryDoneBtn: string;
    examplesTitle: string;
    badgeEnriched: string;
    badgeCurriculum: string;
    termsTitle: string;
    mindMapTitle: string;
    mindMapHint: string;
    mindMapToggleAll: string;
    mindMapExpand: string;
    mindMapCollapse: string;
    mindMapExport: string;
    mindMapIncludes: string;
    activityTitle: string;
    activityDoneMsg: string;
    quizTitle: string;
    playLessonGameBtn: string;
    quizAskAiBtn: string;
    quizCorrect: string;
    quizWrong: string;
    htmlSandboxPrompt: string;
    htmlTitleLabel: string;
    htmlParaLabel: string;
    htmlDefaultTitle: string;
    htmlDefaultPara: string;
    pwPrompt: string;
    pwLabel: string;
    pwPlaceholder: string;
    pwRuleNote: string;
    pwLevels: [string, string, string, string, string];
  };
  games: {
    title: string;
    subtitle: string;
    catLabel: string;
    diffLabel: string;
    cats: {
      all: string;
      contest: string;
      memory: string;
      match: string;
      scenario: string;
    };
    catBadges: {
      contest: string;
      memory: string;
      match: string;
      scenario: string;
    };
    diffs: {
      easy: string;
      medium: string;
      hard: string;
    };
    startPlay: string;
    points: string;
    newAttempt: string;
    closeGame: string;
    correctBanner: string;
    wrongBanner: string;
    timeUp: string;
    timeLeft: string;
    sec: string;
    streak: string;
  };
  ai: {
    title: string;
    subtitle: string;
    lessonContextLabel: string;
    allLessonsOpt: string;
    modeLabel: string;
    modes: {
      chat: string;
      explain: string;
      solve: string;
      practice: string;
    };
    placeholder: string;
    sendBtn: string;
    sendingBtn: string;
    clearChat: string;
    welcomeMessage: string;
    starterChipsTitle: string;
    starterChips: string[];
    errorPrefix: string;
    tutorLabel: string;
    studentLabel: string;
  };
  footerNote: string;
  copyrightNotice: string;
}

export const UI_STRINGS: Record<Language, UiStrings> = {
  ar: {
    pageTitle: 'أكاديمية أبطال التكنولوجيا – ICT 3D',
    brandTitleStart: 'أكاديمية ',
    brandTitleEm: 'أبطال التكنولوجيا',
    brandTitleEnd: ' — ICT 3D',
    brandSub: 'عالم تعليمي ثلاثي الأبعاد للصف السادس الابتدائي — الفصل الدراسي الأول',
    starUnit: 'نجمة',
    lessonUnit: 'درس',
    soundOn: 'الصوت: مفعل',
    soundOff: 'الصوت: صامت',
    reset: 'إعادة التعيين',
    confirmReset: 'تأكيد المسح؟',
    navWorld: 'العالم ثلاثي الأبعاد',
    navLessons: 'الدروس (12)',
    navGames: 'مركز الألعاب (30)',
    navAi: 'مساعد AI الذكي',
    levelPrefix: 'المستوى:',
    ranks: {
      explorer: 'مستكشف رقمي',
      networkHero: 'بطل الشبكات',
      cloudEngineer: 'مهندس السحابة',
      cyberLeader: 'قائد الأمن السيبراني',
    },
    world: {
      robotName: 'الروبوت بيتو',
      welcomeMsg: 'مرحباً يا بطل! اسحب لتدوير المدينة، واضغط على أي بوابة درس أو صندوق كنز!',
      zoneCentral: 'المنطقة: الساحة المركزية',
      zoneUnit1: 'المنطقة: برج الوحدة الأولى',
      zoneUnit1Msg: 'هنا برج الوحدة الأولى: الشبكات، الواقع الافتراضي، التكنولوجيا المساعدة، والويب!',
      zoneUnit2: 'المنطقة: قلعة الوحدة الثانية',
      zoneUnit2Msg: 'هنا قلعة الأمان الرقمي: الألعاب الآمنة، الأمن السيبراني، التداول، والسحابة!',
      zoneGames: 'المنطقة: جزيرة الألعاب التعليمية',
      zoneGamesMsg: 'جزيرة الألعاب تضم 30 لعبة ممتعة! اضغط على الكأس أو زر مركز الألعاب للدخول.',
      openedPortalMsg: 'تم فتح بوابة:',
      btnUnit1: 'برج الوحدة 1',
      btnUnit2: 'قلعة الوحدة 2',
      btnGames: 'جزيرة الألعاب',
      btnOverview: 'نظرة عامة',
      portalsTitle: 'بوابات الدروس الاثني عشر',
      portalsDesc: 'اضغط على أي بوابة في القائمة أو داخل المجسم للانتقال مباشرة:',
      treasureTitle: 'مهمة الكنز اليومية',
      treasureDesc: 'اضغط على الصناديق الذهبية في المدينة لجمع نجوم المكافآت!',
      treasureBtn: 'فتح صندوق كنز الآن',
      treasureChallengePrefix: 'تحدي الكنز',
      treasureWin: 'أحسنت! ربحت 3 نجوم و40 نقطة!',
      treasureLose: 'حاول في الصندوق القادم! التفسير:',
      close: 'إغلاق',
      unitShort: 'و',
      lessonShort: 'د',
    },
    lessons: {
      chooseLabel: 'اختر الدرس (الوحدة الأولى والثانية)',
      unitLabel: 'الوحدة',
      lessonLabel: 'الدرس',
      completionLabel: 'نسبة إتمام الدرس الحالي',
      nextLessonBtn: 'الدرس التالي',
      objectivesTitle: 'أهداف التعلم',
      drag3dHint: 'اسحب المجسم ثلاثي الأبعاد لتدويره 360°',
      tabs: {
        explain: 'الشرح التفصيلي للدرس',
        summary: 'الملخص والمفاهيم',
        mindmap: 'الخريطة الذهنية',
        practice: 'النشاط والاختبار',
      },
      detailedBadge: 'شرح مفصل خطوة بخطوة',
      detailedHeader: 'الشرح التفصيلي للدرس',
      detailedCompleteBtn: 'تأكيد فهم الشرح (+20%)',
      detailedDoneBtn: 'تمت دراسة الشرح ✓',
      askAiAboutLesson: 'اسأل مساعد AI عن هذا الدرس',
      summaryTitle: 'ملخص الدرس الشامل',
      summaryCompleteBtn: 'تأكيد قراءة الملخص (+20%)',
      summaryDoneBtn: 'تمت قراءة الملخص ✓',
      examplesTitle: 'أمثلة من الحياة اليومية',
      badgeEnriched: 'مثال إثرائي',
      badgeCurriculum: 'من المنهج',
      termsTitle: 'أهم المفاهيم والمصطلحات',
      mindMapTitle: 'الخريطة الذهنية التفاعلية',
      mindMapHint: 'اضغط على المحاور لفتح أو غلق الفروع، واضغط على أي مفهوم لقراءة شرحه.',
      mindMapToggleAll: 'فتح/طي الفروع',
      mindMapExpand: 'توسيع العرض',
      mindMapCollapse: 'تصغير العرض',
      mindMapExport: 'تصدير كصورة PNG',
      mindMapIncludes: 'يضم هذا المحور:',
      activityTitle: 'نشاط استكشافي تفاعلي',
      activityDoneMsg: 'ممتاز! أكملت النشاط الاستكشافي بنجاح (+20%).',
      quizTitle: 'اختبار الدرس السريع',
      playLessonGameBtn: 'العب لعبة الدرس!',
      quizAskAiBtn: 'اشرح لي هذا السؤال بالـ AI',
      quizCorrect: 'إجابة صحيحة!',
      quizWrong: 'إجابة غير دقيقة.',
      htmlSandboxPrompt: 'جرّب تعديل كود HTML وشاهد النتيجة فوراً!',
      htmlTitleLabel: 'نص العنوان <h1>',
      htmlParaLabel: 'نص الفقرة <p>',
      htmlDefaultTitle: 'مدرستي الرقمية',
      htmlDefaultPara: 'أتعلم تصميم الويب بلغة HTML!',
      pwPrompt: 'اختبر قوة كلمة المرور التجريبية (لا تكتب كلمة مرورك الحقيقية):',
      pwLabel: 'أدخل كلمة مرور تجريبية',
      pwPlaceholder: 'مثال: T3ch#Hero26',
      pwRuleNote: '(الطول ≥ 8 + حروف كبيرة وصغيرة + أرقام + رموز)',
      pwLevels: ['ضعيفة جداً', 'ضعيفة', 'متوسطة', 'قوية', 'فائقة القوة! ✓'],
    },
    games: {
      title: 'مركز الألعاب التعليمية — 30 لعبة تفاعلية',
      subtitle: 'اختر مستوى الصعوبة والفئة، واستمتع بألعاب مسابقات وذاكرة وتوصيل ومواقف!',
      catLabel: 'تصنيف اللعبة',
      diffLabel: 'مستوى الصعوبة',
      cats: {
        all: 'جميع الألعاب (30)',
        contest: 'المسابقات والتحديات (1–7)',
        memory: 'التفكير والذاكرة (8–16)',
        match: 'التوصيل والترتيب (17–22)',
        scenario: 'التحديات والمواقف (23–30)',
      },
      catBadges: {
        contest: 'مسابقات وتحديات',
        memory: 'تفكير وذاكرة',
        match: 'توصيل وترتيب',
        scenario: 'تحديات ومواقف',
      },
      diffs: {
        easy: 'سهل',
        medium: 'متوسط',
        hard: 'متقدم',
      },
      startPlay: 'ابدأ اللعب ←',
      points: 'النقاط:',
      newAttempt: 'محاولة جديدة',
      closeGame: 'إغلاق اللعبة',
      correctBanner: 'إجابة ممتازة!',
      wrongBanner: 'إجابة خاطئة! التفسير:',
      timeUp: 'انتهى الوقت! مجموع نقاطك:',
      timeLeft: 'الوقت المتبقي:',
      sec: 'ث',
      streak: 'التتابع:',
    },
    ai: {
      title: 'مساعد الذكاء الاصطناعي — المعلم بيتو',
      subtitle: 'اسأل عن أي درس، اطلب شرحاً أبسط، أو الصق أي سؤال لنحله معاً خطوة بخطوة!',
      lessonContextLabel: 'ربط المساعد بدرس محدد',
      allLessonsOpt: 'كل منهج الصف السادس (عام)',
      modeLabel: 'وضع المساعدة',
      modes: {
        chat: 'محادثة حرة',
        explain: 'اشرح لي الدرس',
        solve: 'حل سؤال خطوة بخطوة',
        practice: 'أنشئ أسئلة تدريبية',
      },
      placeholder: 'اكتب سؤالك هنا أو الصق السؤال الذي تريد حله...',
      sendBtn: 'إرسال',
      sendingBtn: 'جاري التفكير...',
      clearChat: 'محادثة جديدة',
      welcomeMessage: 'أهلاً يا بطل! أنا المعلم الذكي بيتو. كيف أساعدك اليوم في منهج تكنولوجيا المعلومات؟ يمكنك سؤالي عن أي مفهوم، أو لصق سؤال لنحله معاً خطوة بخطوة!',
      starterChipsTitle: 'اقتراحات سريعة:',
      starterChips: [
        'اشرح لي هذا الدرس بأسلوب مبسط مع مثال من حياتنا',
        'ما الفرق بين الإنترنت والإنترانت والشبكة العنكبوتية WWW؟',
        'أعطني 3 أسئلة اختيار من متعدد للتدريب مع الحل والشرح',
        'ساعدني في حل سؤال: متى نستخدم المصادقة متعددة العوامل MFA؟',
      ],
      errorPrefix: 'تعذر الاتصال بالمساعد:',
      tutorLabel: 'المعلم بيتو',
      studentLabel: 'أنت',
    },
    footerNote: 'المحتوى العلمي مستند إلى منهج تكنولوجيا المعلومات والاتصالات – الصف السادس الابتدائي (الفصل الدراسي الأول)، مع تمييز الأمثلة الإثرائية التطبيقية بوضوح.',
    copyrightNotice: '© جميع حقوق الطبع محفوظة لـ Edu Design Academy و Hala Radwan.',
  },
  en: {
    pageTitle: 'ICT 3D Adventure Academy – Grade 6',
    brandTitleStart: 'ICT 3D ',
    brandTitleEm: 'Adventure Academy',
    brandTitleEnd: '',
    brandSub: '3D Interactive Learning World for Grade 6 ICT — First Term Curriculum',
    starUnit: 'Stars',
    lessonUnit: 'Lessons',
    soundOn: 'Sound: On',
    soundOff: 'Sound: Muted',
    reset: 'Reset Progress',
    confirmReset: 'Confirm Reset?',
    navWorld: '3D World',
    navLessons: 'Lessons (12)',
    navGames: 'Game Center (30)',
    navAi: 'AI Study Tutor',
    levelPrefix: 'Rank:',
    ranks: {
      explorer: 'Digital Explorer',
      networkHero: 'Network Hero',
      cloudEngineer: 'Cloud Engineer',
      cyberLeader: 'Cyber Safety Leader',
    },
    world: {
      robotName: 'Bito the Robot',
      welcomeMsg: 'Welcome, hero! Drag to rotate the city, and click any lesson portal or treasure chest!',
      zoneCentral: 'Zone: Central Plaza',
      zoneUnit1: 'Zone: Unit 1 Tech Tower',
      zoneUnit1Msg: 'Here is Unit 1 Tower: Networks, VR & AR, Assistive Tech, Search, OS, and HTML Web Design!',
      zoneUnit2: 'Zone: Unit 2 Safety Fortress',
      zoneUnit2Msg: 'Here is Unit 2 Fortress: Safe Gaming, Data Protection, Cybersecurity, Trading, and Cloud Apps!',
      zoneGames: 'Zone: Educational Game Island',
      zoneGamesMsg: 'Game Island hosts 30 interactive games! Click the trophy or Game Center to play.',
      openedPortalMsg: 'Opened portal:',
      btnUnit1: 'Unit 1 Tower',
      btnUnit2: 'Unit 2 Fortress',
      btnGames: 'Game Island',
      btnOverview: 'Overview',
      portalsTitle: 'Twelve Lesson Portals',
      portalsDesc: 'Click any portal in the list or inside the 3D scene to jump directly to the lesson:',
      treasureTitle: 'Daily Treasure Mission',
      treasureDesc: 'Click the golden chests in the 3D city to earn bonus stars and XP!',
      treasureBtn: 'Open a Treasure Chest',
      treasureChallengePrefix: 'Treasure Challenge',
      treasureWin: 'Awesome! You earned 3 Stars and 40 XP!',
      treasureLose: 'Try the next chest! Explanation:',
      close: 'Close',
      unitShort: 'U',
      lessonShort: 'L',
    },
    lessons: {
      chooseLabel: 'Choose a Lesson (Unit 1 & Unit 2)',
      unitLabel: 'Unit',
      lessonLabel: 'Lesson',
      completionLabel: 'Current Lesson Completion',
      nextLessonBtn: 'Next Lesson',
      objectivesTitle: 'Learning Objectives',
      drag3dHint: 'Drag the 3D model to rotate 360°',
      tabs: {
        explain: 'Detailed Lesson Explanation',
        summary: 'Summary & Key Terms',
        mindmap: 'Interactive Mind Map',
        practice: 'Activity & Quiz',
      },
      detailedBadge: 'Step-by-Step Guided Lesson',
      detailedHeader: 'Detailed Lesson Explanation',
      detailedCompleteBtn: 'Mark Explanation Understood (+20%)',
      detailedDoneBtn: 'Explanation Completed ✓',
      askAiAboutLesson: 'Ask AI Tutor About This Lesson',
      summaryTitle: 'Comprehensive Lesson Summary',
      summaryCompleteBtn: 'Confirm Summary Read (+20%)',
      summaryDoneBtn: 'Summary Read ✓',
      examplesTitle: 'Everyday Real-Life Examples',
      badgeEnriched: 'Enrichment Example',
      badgeCurriculum: 'Curriculum',
      termsTitle: 'Key Concepts & Terminology',
      mindMapTitle: 'Interactive Mind Map',
      mindMapHint: 'Click any branch to expand or collapse it, and click any concept node to read its explanation.',
      mindMapToggleAll: 'Expand / Collapse All',
      mindMapExpand: 'Expand View',
      mindMapCollapse: 'Compact View',
      mindMapExport: 'Export as PNG',
      mindMapIncludes: 'This branch covers:',
      activityTitle: 'Interactive Discovery Activity',
      activityDoneMsg: 'Great job! You completed the discovery activity (+20%).',
      quizTitle: 'Quick Lesson Quiz',
      playLessonGameBtn: 'Play Lesson Game!',
      quizAskAiBtn: 'Ask AI to Explain This Question',
      quizCorrect: 'Correct Answer!',
      quizWrong: 'Not quite right.',
      htmlSandboxPrompt: 'Edit the HTML elements below and see the live browser output!',
      htmlTitleLabel: 'Heading Text <h1>',
      htmlParaLabel: 'Paragraph Text <p>',
      htmlDefaultTitle: 'My Digital School',
      htmlDefaultPara: 'I am learning web design with HTML!',
      pwPrompt: 'Test a sample password strength (never enter your real password):',
      pwLabel: 'Enter a sample password',
      pwPlaceholder: 'Example: T3ch#Hero26',
      pwRuleNote: '(Length ≥ 8 + uppercase & lowercase + numbers + symbols)',
      pwLevels: ['Very Weak', 'Weak', 'Medium', 'Strong', 'Super Strong! ✓'],
    },
    games: {
      title: 'Educational Game Center — 30 Interactive Games',
      subtitle: 'Pick your category and difficulty level, and master ICT through contests, memory, matching, and real-life scenarios!',
      catLabel: 'Game Category',
      diffLabel: 'Difficulty Level',
      cats: {
        all: 'All Games (30)',
        contest: 'Contests & Challenges (1–7)',
        memory: 'Thinking & Memory (8–16)',
        match: 'Matching & Ordering (17–22)',
        scenario: 'Scenarios & Decisions (23–30)',
      },
      catBadges: {
        contest: 'Contests & Challenges',
        memory: 'Thinking & Memory',
        match: 'Matching & Ordering',
        scenario: 'Scenarios & Decisions',
      },
      diffs: {
        easy: 'Easy',
        medium: 'Medium',
        hard: 'Advanced',
      },
      startPlay: 'Play Now →',
      points: 'Score:',
      newAttempt: 'New Round',
      closeGame: 'Close Game',
      correctBanner: 'Excellent!',
      wrongBanner: 'Incorrect! Explanation:',
      timeUp: 'Time is up! Final Score:',
      timeLeft: 'Time Left:',
      sec: 's',
      streak: 'Streak:',
    },
    ai: {
      title: 'AI Study Tutor — Coach Bito',
      subtitle: 'Ask about any ICT lesson, request a simpler explanation, or paste a homework question to solve step-by-step!',
      lessonContextLabel: 'Focus on Lesson',
      allLessonsOpt: 'All Grade 6 ICT Curriculum (General)',
      modeLabel: 'Help Mode',
      modes: {
        chat: 'Open Q&A Chat',
        explain: 'Detailed Lesson Explainer',
        solve: 'Solve Question Step-by-Step',
        practice: 'Practice Quiz Generator',
      },
      placeholder: 'Type your question here or paste a question you want help solving...',
      sendBtn: 'Send',
      sendingBtn: 'Thinking...',
      clearChat: 'New Chat',
      welcomeMessage: 'Hi there, hero! I am Bito, your AI Study Tutor for Grade 6 ICT. How can I help you today? You can ask me to explain any lesson in detail, compare concepts, or paste a question so we can solve it step-by-step!',
      starterChipsTitle: 'Quick Prompts:',
      starterChips: [
        'Explain this lesson in simple steps with a real-life example',
        'What is the difference between Internet, Intranet, and WWW?',
        'Give me 3 multiple-choice practice questions with answers and explanations',
        'Help me solve this: When and why do we use Multi-Factor Authentication (MFA)?',
      ],
      errorPrefix: 'Could not reach the AI Tutor:',
      tutorLabel: 'Tutor Bito',
      studentLabel: 'You',
    },
    footerNote: 'Curriculum content aligns with Grade 6 Information & Communication Technology (First Term), with practical enrichment examples clearly labeled.',
    copyrightNotice: '© All rights reserved to Edu Design Academy & Hala Radwan.',
  },
};
