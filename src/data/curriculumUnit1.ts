import type { LessonRecord } from '../types';

export const UNIT_1_LESSONS: LessonRecord[] = [
  {
    id: 0,
    unit: 1,
    num: 1,
    modelType: 'network',
    activityType: 'networkBuilder',
    ar: {
      unitTitle: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا',
      title: 'شبكات الكمبيوتر',
      heroHost: 'الروبوت بيتو',
      intro:
        'أهلاً بك في الدرس الأول! هل تساءلت يوماً كيف تنتقل رسالتك أو صورتك عبر العالم في ثوانٍ؟ سرّ ذلك هو شبكات الكمبيوتر!',
      objectives: [
        'توضيح مفهوم شبكات الكمبيوتر والفرق بين الشبكات السلكية واللاسلكية.',
        'التعرف على دور المودم والمحولات (Switches) والذكاء الاصطناعي في الشبكات.',
        'التمييز بين الشبكة المحلية (LAN) والإنترنت والشبكة العنكبوتية (WWW) والإنترانت.',
      ],
      summary:
        'شبكات الكمبيوتر هي مجموعات من الأجهزة أو الأشياء المرتبطة معاً لأهداف مشتركة مثل تبادل المعلومات والموارد. تنقسم إلى شبكات سلكية تستخدم الأسلاك والكابلات (منافذ Ports)، وشبكات لاسلكية (Wi-Fi) تربط الأجهزة دون أسلاك. يحتاج الاتصال بالإنترنت إلى المودم (Modem) الذي يحول الإشارة القادمة من مزود خدمة الإنترنت (ISP) إلى إشارة رقمية، كما تعمل المحولات (Switches) بذكاء لإرسال البيانات إلى جهاز معين داخل الشبكة مما يسهل التواصل. ومن المفاهيم الأساسية: الإنترنت (شبكة عالمية)، والشبكة العنكبوتية العالمية (WWW) وهي جزء من الإنترنت يتكون من صفحات الويب المترابطة، والإنترانت وهي شبكة مغلقة تقتصر على مؤسسة أو مدرسة. كما يساعد الذكاء الاصطناعي (AI) اليوم في تحسين أداء الشبكات واكتشاف الأعطال.',
      detailedExplanation: {
        coreTitle: 'ما هي شبكات الكمبيوتر ولماذا نحتاجها؟',
        coreBody:
          'تخيل أن لديك 30 جهاز كمبيوتر في معمل المدرسة وتريدون جميعاً طباعة مشروع على طابعة واحدة، أو مشاركة ملفات الدرس بسرعة دون نقل فلاشة USB من جهاز لآخر. هنا يأتي دور شبكة الكمبيوتر! الشبكة تربط الأجهزة ببعضها البعض لتتبادل البيانات والموارد (مثل الطابعات والإنترنت) بسهولة وسرعة. تنقسم طرق التوصيل إلى نوعين: شبكات سلكية تعتمد على كابلات موصلة بمنافذ (Ports) لضمان سرعة وثبات عالٍ، وشبكات لاسلكية (Wi-Fi) تستخدم موجات الراديو لربط الهواتف والأجهزة اللوحية دون أسلاك.',
        stepsTitle: 'كيف تصل رسالة الإنترنت إلى جهازك خطوة بخطوة؟',
        steps: [
          {
            title: '1. مزود خدمة الإنترنت (ISP)',
            detail:
              'هو الشركة التي توفر لك خدمة الإنترنت في المنزل أو المدرسة عبر كابلات الألياف الضوئية أو خطوط الهاتف.',
          },
          {
            title: '2. المودم (Modem)',
            detail:
              'يستقبل الإشارة القادمة من مزود الخدمة ويحولها إلى إشارة رقمية (أصفار وآحاد) يفهمها الحاسوب والهاتف.',
          },
          {
            title: '3. المحولات (Switches)',
            detail:
              'أجهزة ذكية داخل الشبكة ترسل البيانات مباشرة إلى الجهاز المقصود فقط بدلاً من إرسالها لكل الأجهزة عشوائياً، مما يسرّع التواصل.',
          },
          {
            title: '4. الذكاء الاصطناعي في الشبكات (AI)',
            detail:
              'تستخدم الشبكات الحديثة الذكاء الاصطناعي لمراقبة حركة البيانات، وتقليل الازدحام، واكتشاف الأعطال وإصلاحها تلقائياً.',
          },
        ],
        comparisonTitle: 'مقارنة مهمة: الإنترنت vs الشبكة العنكبوتية vs الإنترانت',
        comparisonHeaders: ['المفهوم', 'النطاق ومن يستخدمه؟', 'مثال واضح'],
        comparisonRows: [
          ['الإنترنت (Internet)', 'شبكة عالمية عامة مفتوحة للجميع حول العالم.', 'استخدام البريد الإلكتروني أو مكالمات الفيديو عبر العالم.'],
          ['الشبكة العنكبوتية (WWW)', 'جزء من الإنترنت يتكون من صفحات ويب مرتبطة بروابط تشعبية.', 'تصفح موقع بنك المعرفة المصري (EKB) عبر المتصفح.'],
          ['الإنترانت (Intranet)', 'شبكة خاصة مغلقة تقتصر على أعضاء مدرسة أو شركة واحدة.', 'منصة داخلية لنتائج الطلاب خاصة بمدرسة واحدة فقط.'],
        ],
        examTipTitle: 'نصيحة ذهبية للامتحان',
        examTip:
          'انتبه جيداً للفرق بين كلمة (الإنترنت) و(الإنترانت): الإنترنت مفتوح للعالم كله، أما الإنترانت فمغلق داخل مؤسسة أو مدرسة. كما أن المودم هو المسؤول عن تحويل إشارة ISP إلى إشارة رقمية.',
      },
      terms: [
        {
          term: 'المودم (Modem)',
          def: 'جهاز يربط الشبكة المحلية بالإنترنت ويحول الإشارة من مزود الخدمة إلى إشارة رقمية تفهمها الأجهزة.',
        },
        {
          term: 'المحولات (Switches)',
          def: 'أجهزة ذكية ترسل البيانات إلى جهاز معين عبر الشبكة مما يجعل التواصل أسرع وأكثر كفاءة.',
        },
        {
          term: 'الشبكة العنكبوتية (WWW)',
          def: 'جزء من شبكة الإنترنت يتكون من صفحات ويب ومستندات مرتبطة بروابط تشعبية.',
        },
        {
          term: 'الإنترانت (Intranet)',
          def: 'شبكة خاصة مغلقة تقتصر على الأشخاص المنتمين إلى عمل أو مدرسة أو مؤسسة واحدة.',
        },
      ],
      examples: [
        { text: 'اتصال أجهزة حاسوب معمل المدرسة بطابعة واحدة مشتركة عبر شبكة محلية سلكية.', enriched: false },
        { text: 'تصفح موقع بنك المعرفة المصري عبر متصفح الويب باستخدام شبكة Wi-Fi المنزلية.', enriched: false },
        { text: 'استخدام نظام ذكاء اصطناعي في موجه المنزل لتقليل التقطيع أثناء مكالمة فيديو جماعية.', enriched: true },
      ],
      mindMap: {
        center: 'شبكات الكمبيوتر',
        branches: [
          {
            title: 'أنواع الاتصال',
            color: '#c2207f',
            children: [
              { label: 'سلكية', info: 'تستخدم كابلات ومنافذ (Ports) لتوصيل الأجهزة بثبات.' },
              { label: 'لاسلكية Wi-Fi', info: 'تربط الأجهزة بموجات لاسلكية دون كابلات.' },
            ],
          },
          {
            title: 'أجهزة الشبكة',
            color: '#7c52aa',
            children: [
              { label: 'المودم', info: 'يحول إشارة مزود خدمة الإنترنت ISP إلى إشارة رقمية.' },
              { label: 'المحولات Switches', info: 'توجه البيانات للجهاز المقصود بدقة.' },
            ],
          },
          {
            title: 'الشبكات الكبرى',
            color: '#007ea8',
            children: [
              { label: 'الإنترنت وWWW', info: 'شبكة عالمية مفتوحة تضم ملايين المواقع.' },
              { label: 'الإنترانت', info: 'شبكة داخلية خاصة بمؤسسة أو مدرسة.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'ما الجهاز الذي يحول إشارة مزود خدمة الإنترنت (ISP) إلى إشارة رقمية؟',
          opts: ['الطابعة', 'المودم (Modem)', 'الماسح الضوئي', 'لوحة المفاتيح'],
          ans: 1,
          exp: 'المودم يحول الإشارة القادمة من مزود الخدمة إلى إشارة رقمية تقرأها الأجهزة.',
        },
        {
          q: 'أي مما يلي يصف شبكة خاصة تقتصر على طلاب ومعلمي مدرسة واحدة فقط؟',
          opts: ['الإنترانت', 'الشبكة العنكبوتية', 'الشبكة العالمية', 'الواقع المعزز'],
          ans: 0,
          exp: 'الإنترانت شبكة مغلقة خاصة بمؤسسة أو مدرسة واحدة.',
        },
        {
          q: 'ما وظيفة المحولات (Switches) داخل الشبكة؟',
          opts: ['تبريد الجهاز', 'إرسال البيانات إلى جهاز معين', 'حذف الملفات', 'تشغيل الصوت'],
          ans: 1,
          exp: 'المحولات توجه حزم البيانات مباشرة نحو الجهاز المستهدف داخل الشبكة.',
        },
      ],
    },
    en: {
      unitTitle: 'Unit 1: The Role of ICT in Our Lives',
      title: 'Computer Networks',
      heroHost: 'Bito the Robot',
      intro:
        'Welcome to Lesson 1! Have you ever wondered how your message or photo travels across the world in seconds? The secret is Computer Networks!',
      objectives: [
        'Explain the concept of computer networks and the difference between wired and wireless networks.',
        'Identify the roles of a Modem, Switches, and Artificial Intelligence (AI) in networks.',
        'Distinguish between a Local Area Network (LAN), the Internet, the World Wide Web (WWW), and an Intranet.',
      ],
      summary:
        'Computer networks are groups of devices or things connected together for common goals such as sharing information and resources. They are divided into wired networks that use physical cables and ports, and wireless networks (Wi-Fi) that connect devices without cables. Connecting to the Internet requires a Modem, which converts the signal from an Internet Service Provider (ISP) into a digital signal. Switches work intelligently to send data to a specific device inside a network, making communication easier. Key concepts include the Internet (a global network), the World Wide Web (WWW, part of the Internet made up of linked web pages), and an Intranet (a private closed network limited to one school or organization). Today, Artificial Intelligence (AI) also helps optimize network traffic and detect faults.',
      detailedExplanation: {
        coreTitle: 'What Are Computer Networks and Why Do We Need Them?',
        coreBody:
          'Imagine you have 30 computers in your school lab and everyone wants to print a project on one shared printer or share lesson files quickly without passing around a USB flash drive. That is what a computer network does! It links devices together to share data and resources (like printers and internet access) rapidly. Connections are either Wired (using Ethernet cables plugged into ports for high stability) or Wireless (using Wi-Fi radio waves so phones and tablets can connect freely).',
        stepsTitle: 'How Does an Internet Signal Reach Your Device Step-by-Step?',
        steps: [
          {
            title: '1. Internet Service Provider (ISP)',
            detail:
              'The company that supplies internet access to your home or school through fiber-optic cables or phone lines.',
          },
          {
            title: '2. The Modem',
            detail:
              'Receives the incoming signal from your ISP and converts it into a digital signal (1s and 0s) that your computer or phone understands.',
          },
          {
            title: '3. Switches',
            detail:
              'Smart network devices that send data packets directly to the intended target device instead of broadcasting to every device, speeding up communication.',
          },
          {
            title: '4. AI in Modern Networks',
            detail:
              'Modern networks use Artificial Intelligence to monitor traffic, reduce lag, and automatically detect or fix connection issues.',
          },
        ],
        comparisonTitle: 'Key Comparison: Internet vs. World Wide Web vs. Intranet',
        comparisonHeaders: ['Concept', 'Scope & Who Uses It?', 'Clear Example'],
        comparisonRows: [
          ['Internet', 'A global public network open to everyone worldwide.', 'Sending emails or making international video calls.'],
          ['World Wide Web (WWW)', 'A part of the Internet made of web pages connected by hyperlinks.', 'Browsing the Egyptian Knowledge Bank (EKB) in a web browser.'],
          ['Intranet', 'A private, closed network restricted to one school or company.', 'An internal school portal showing student grades only inside school.'],
        ],
        examTipTitle: 'Golden Exam Tip',
        examTip:
          'Pay close attention to Internet vs. Intranet: the Internet is open globally, while an Intranet is private and closed to one organization or school. Also remember: the Modem converts the ISP signal into a digital signal.',
      },
      terms: [
        {
          term: 'Modem',
          def: 'A device that connects a local network to the Internet and converts the ISP signal into a digital signal devices can read.',
        },
        {
          term: 'Switches',
          def: 'Smart devices that send data directly to a specific device on a network, making communication faster and more efficient.',
        },
        {
          term: 'World Wide Web (WWW)',
          def: 'A part of the Internet consisting of web pages and documents linked together by hyperlinks.',
        },
        {
          term: 'Intranet',
          def: 'A private, closed network limited to people belonging to a single business, school, or organization.',
        },
      ],
      examples: [
        { text: 'Connecting school computer lab PCs to a single shared printer over a wired local network.', enriched: false },
        { text: 'Browsing the Egyptian Knowledge Bank (EKB) website using a home Wi-Fi connection.', enriched: false },
        { text: 'Using an AI-powered home router feature to reduce lag during a group video call.', enriched: true },
      ],
      mindMap: {
        center: 'Computer Networks',
        branches: [
          {
            title: 'Connection Types',
            color: '#c2207f',
            children: [
              { label: 'Wired', info: 'Uses cables and ports for steady, reliable connections.' },
              { label: 'Wireless (Wi-Fi)', info: 'Connects devices using wireless radio waves without cables.' },
            ],
          },
          {
            title: 'Network Hardware',
            color: '#7c52aa',
            children: [
              { label: 'Modem', info: 'Converts the ISP signal into a digital signal.' },
              { label: 'Switches', info: 'Direct data accurately to the target device.' },
            ],
          },
          {
            title: 'Major Networks',
            color: '#007ea8',
            children: [
              { label: 'Internet & WWW', info: 'Global open network hosting millions of websites.' },
              { label: 'Intranet', info: 'Private internal network for a school or organization.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'Which device converts the signal from an Internet Service Provider (ISP) into a digital signal?',
          opts: ['Printer', 'Modem', 'Scanner', 'Keyboard'],
          ans: 1,
          exp: 'A Modem converts the incoming ISP signal into a digital signal devices can understand.',
        },
        {
          q: 'Which term describes a private network limited only to students and teachers of one school?',
          opts: ['Intranet', 'World Wide Web', 'Global Network', 'Augmented Reality'],
          ans: 0,
          exp: 'An Intranet is a closed private network for a single school or organization.',
        },
        {
          q: 'What is the main function of Switches inside a network?',
          opts: ['Cooling the computer', 'Sending data to a specific device', 'Deleting files', 'Playing audio'],
          ans: 1,
          exp: 'Switches direct data packets specifically to the target device inside the network.',
        },
      ],
    },
  },
  {
    id: 1,
    unit: 1,
    num: 2,
    modelType: 'vr',
    activityType: 'techClassifier',
    ar: {
      unitTitle: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا',
      title: 'التكنولوجيا المستقبلية',
      heroHost: 'البطلة نورة',
      intro: 'تخيّل أنك تزور الأهرامات أو تستكشف الفضاء وأنت جالس في فصلك! هيا نتعرف على التكنولوجيا المستقبلية المتطورة.',
      objectives: [
        'التمييز بين الواقع الافتراضي (VR) والواقع المعزز (AR) والذكاء الاصطناعي (AI).',
        'استنتاج تطبيقات التكنولوجيا المستقبلية في التعليم والحياة اليومية.',
        'التعرف على معايير تقييم التكنولوجيا المتطورة وتأثيرها.',
      ],
      summary:
        'تشهد التكنولوجيا تطوراً مذهلاً يساعدنا في التعلم والعمل. من أبرز هذه التقنيات: الواقع الافتراضي (VR) وهو بيئة افتراضية ثلاثية الأبعاد تسمح للمستخدم باستكشاف محيطه والتفاعل معه وكأنه حقيقة عبر ارتداء سماعة الرأس VR. والواقع المعزز (AR) الذي يجمع بين العالم الحقيقي والواقع الافتراضي بإضافة صور ومجسمات ثلاثية الأبعاد إلى البيئة الحقيقية عبر كاميرا الهاتف أو الجهاز اللوحي. والذكاء الاصطناعي (AI) وهو قدرة الكمبيوتر على التفكير والتعلم واستنتاج الحلول. وعند تقييم التكنولوجيا المتطورة ننظر إلى سهولة استخدامها وموثوقيتها ومدى إفادتها في تحسين حياة الناس.',
      detailedExplanation: {
        coreTitle: 'ثلاث تقنيات تغيّر شكل المستقبل',
        coreBody:
          'في الماضي كان التعلم يعتمد على الكتب والصور المسطحة فقط، أما اليوم فتوفر التكنولوجيا المستقبلية تجارب تفاعلية حية. ثلاث تقنيات رئيسية تقود هذا التغيير: الواقع الافتراضي (VR)، والواقع المعزز (AR)، والذكاء الاصطناعي (AI). فهم الفرق بينها سهل جداً إذا ركزت على: هل تحجب العالم الحقيقي أم تضيف إليه أم تفكر وتتعلم؟',
        stepsTitle: 'كيف تعمل كل تقنية في الواقع العملي؟',
        steps: [
          {
            title: '1. الواقع الافتراضي (VR - Virtual Reality)',
            detail:
              'ترتدي سماعة رأس خاصة (VR Headset) تحجب الغرفة التي تجلس فيها، لتجد نفسك داخل بيئة ثلاثية الأبعاد كاملة مثل متحف فرعوني أو داخل جسم الإنسان.',
          },
          {
            title: '2. الواقع المعزز (AR - Augmented Reality)',
            detail:
              'لا تحجب عالمك الحقيقي! بل توجه كاميرا الهاتف أو التابلت نحو مكتبك، فتظهر مجسمات ثلاثية الأبعاد (مثل كوكب أو قلب ينبض) فوق المكتب الحقيقي.',
          },
          {
            title: '3. الذكاء الاصطناعي (AI - Artificial Intelligence)',
            detail:
              'برامج تتعلم من البيانات وتستنتج الحلول مثل الترجمة الفورية، والتعرف على الوجه، والتنبؤ بالطقس، ومساعدتك في الشرح والدراسة.',
          },
          {
            title: '4. كيف نقيّم التكنولوجيا المتطورة؟',
            detail:
              'نسأل ثلاثة أسئلة: هل هي سهلة الاستخدام للجميع؟ هل معلوماتها موثوقة وآمنة؟ وهل تحسن حياة الناس فعلاً وتساعد ذوي الهمم؟',
          },
        ],
        comparisonTitle: 'جدول المقارنة السريع: VR مقابل AR مقابل AI',
        comparisonHeaders: ['التقنية', 'كيف نستخدمها؟', 'تطبيق تعليمي'],
        comparisonRows: [
          ['الواقع الافتراضي (VR)', 'ارتداء نظارة/سماعة VR تغمرك بالكامل.', 'رحلة افتراضية إلى الفضاء أو المتاحف القديمة.'],
          ['الواقع المعزز (AR)', 'كاميرا الهاتف أو التابلت تدمج المجسم بالواقع.', 'عرض مجسم ثلاثي الأبعاد لدرس العلوم على طاولة الفصل.'],
          ['الذكاء الاصطناعي (AI)', 'خوارزميات تتعلم وتفكر وتحلل البيانات.', 'تطبيق ذكي يترجم النصوص أو يتعرف على الوجوه.'],
        ],
        examTipTitle: 'نصيحة ذهبية للامتحان',
        examTip:
          'إذا رأيت في السؤال "تحجب العالم الحقيقي / سماعة رأس" فالإجابة VR. وإذا رأيت "تجمع بين العالم الحقيقي والافتراضي / تضيف صوراً ثلاثية الأبعاد عبر الكاميرا" فالإجابة AR.',
      },
      terms: [
        { term: 'الواقع الافتراضي (VR)', def: 'بيئة افتراضية ثلاثية الأبعاد تحجب العالم الحقيقي وتجعلك تشعر وكأنك داخل مكان آخر.' },
        { term: 'الواقع المعزز (AR)', def: 'تقنية تدمج عناصر رقمية ثلاثية الأبعاد مع العالم الحقيقي عبر شاشة الكاميرا.' },
        { term: 'الذكاء الاصطناعي (AI)', def: 'قدرة الآلة أو الكمبيوتر على التعلم والتفكير وحل المشكلات.' },
      ],
      examples: [
        { text: 'استخدام نظارة VR لزيارة المتاحف الأثرية البعيدة افتراضياً.', enriched: false },
        { text: 'تطبيق هاتف يعرض مجسم قلب ثلاثي الأبعاد فوق طاولة الفصل بالواقع المعزز.', enriched: false },
        { text: 'تطبيق فتح قفل الهاتف بالتعرف على الوجه باستخدام خوارزميات الذكاء الاصطناعي.', enriched: true },
      ],
      mindMap: {
        center: 'التكنولوجيا المستقبلية',
        branches: [
          {
            title: 'الواقع الافتراضي VR',
            color: '#c2207f',
            children: [
              { label: 'سماعة VR', info: 'تغمر المستخدم في بيئة ثلاثية الأبعاد بالكامل.' },
              { label: 'التطبيقات', info: 'المحاكاة الطبية والرحلات الافتراضية.' },
            ],
          },
          {
            title: 'الواقع المعزز AR',
            color: '#007ea8',
            children: [
              { label: 'دمج الواقع', info: 'يعرض مجسمات رقمية فوق البيئة الحقيقية.' },
              { label: 'التعليم التفاعلي', info: 'يجعل الأشكال الهندسية والتشريحية مرئية.' },
            ],
          },
          {
            title: 'الذكاء الاصطناعي AI',
            color: '#7c52aa',
            children: [
              { label: 'التعلم والاستنتاج', info: 'يحاكي التفكير البشري في تحليل البيانات.' },
              { label: 'التنبؤ', info: 'يساعد في التوقعات والترجمة الفورية.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'أي تقنية تدمج مجسمات رقمية مع العالم الحقيقي عبر كاميرا الهاتف؟',
          opts: ['الواقع الافتراضي VR', 'الواقع المعزز AR', 'المودم', 'الإنترانت'],
          ans: 1,
          exp: 'الواقع المعزز يضيف عناصر رقمية إلى العالم الحقيقي أمامك.',
        },
        {
          q: 'ماذا نحتاج لخوض تجربة غامرة بالكامل تحجب المحيط الحقيقي؟',
          opts: ['سماعة الواقع الافتراضي VR', 'لوحة مفاتيح', 'محول شبكة', 'كابل توصيل'],
          ans: 0,
          exp: 'سماعة الواقع الافتراضي VR تنقلك إلى بيئة ثلاثية الأبعاد كاملة.',
        },
        {
          q: 'قدرة الكمبيوتر على التعلم واستنتاج الحلول وتقليد التفكير البشري تُسمى:',
          opts: ['الذكاء الاصطناعي', 'التخزين السحابي', 'الإنترانت', 'المصادقة'],
          ans: 0,
          exp: 'الذكاء الاصطناعي AI يمكّن الأنظمة من التعلم وحل المشكلات.',
        },
      ],
    },
    en: {
      unitTitle: 'Unit 1: The Role of ICT in Our Lives',
      title: 'Future Technology',
      heroHost: 'Hero Noura',
      intro:
        'Imagine visiting the Pyramids or exploring outer space while sitting right in your classroom! Let’s explore cutting-edge future technology.',
      objectives: [
        'Distinguish between Virtual Reality (VR), Augmented Reality (AR), and Artificial Intelligence (AI).',
        'Identify applications of future technology in education and everyday life.',
        'Learn criteria for evaluating cutting-edge technology and its impact.',
      ],
      summary:
        'Technology is advancing rapidly to help us learn and work better. Key technologies include: Virtual Reality (VR), a 3D virtual environment that lets users explore and interact with surroundings as if real by wearing a VR headset; Augmented Reality (AR), which combines the real world with virtual elements by overlaying 3D images and models onto the real environment via a phone or tablet camera; and Artificial Intelligence (AI), the ability of a computer to think, learn, and deduce solutions. When evaluating cutting-edge technology, we examine ease of use, reliability, and how effectively it improves people’s lives.',
      detailedExplanation: {
        coreTitle: 'Three Technologies Shaping the Future',
        coreBody:
          'In the past, learning relied mostly on flat textbook pages. Today, future technology brings lessons to life! Three major technologies lead this transformation: Virtual Reality (VR), Augmented Reality (AR), and Artificial Intelligence (AI). Telling them apart is easy when you ask: does it block out the real world, add objects onto it, or think and learn?',
        stepsTitle: 'How Each Technology Works in Practice',
        steps: [
          {
            title: '1. Virtual Reality (VR)',
            detail:
              'You wear a special VR headset that blocks out your physical room and places you inside a full 3D digital world—like touring an ancient museum or exploring space.',
          },
          {
            title: '2. Augmented Reality (AR)',
            detail:
              'It does NOT block the real world! You point your phone or tablet camera at your desk, and a 3D model (such as a beating heart or a solar system) appears right on top of your real desk.',
          },
          {
            title: '3. Artificial Intelligence (AI)',
            detail:
              'Software that learns from data and deduces answers—powering instant translation, facial recognition, weather prediction, and smart study tutors.',
          },
          {
            title: '4. Evaluating Cutting-Edge Technology',
            detail:
              'We evaluate new tools by asking three questions: Is it easy to use? Is it reliable and safe? Does it genuinely improve daily life and empower everyone?',
          },
        ],
        comparisonTitle: 'Quick Comparison: VR vs. AR vs. AI',
        comparisonHeaders: ['Technology', 'How Do We Use It?', 'Educational Example'],
        comparisonRows: [
          ['Virtual Reality (VR)', 'Wearing a VR headset for full 3D immersion.', 'Taking a virtual field trip to space or ancient monuments.'],
          ['Augmented Reality (AR)', 'Using a camera screen to blend 3D models into reality.', 'Viewing a 3D science organ model on a classroom desk.'],
          ['Artificial Intelligence (AI)', 'Algorithms that learn, reason, and analyze data.', 'Smart apps that translate text or unlock phones by face ID.'],
        ],
        examTipTitle: 'Golden Exam Tip',
        examTip:
          'If a question mentions "blocks out the real world / VR headset", the answer is VR. If it mentions "combines real world and virtual 3D models via camera", the answer is AR.',
      },
      terms: [
        { term: 'Virtual Reality (VR)', def: 'A 3D virtual environment that blocks out the real world and makes you feel immersed in another place.' },
        { term: 'Augmented Reality (AR)', def: 'Technology that combines digital 3D elements with the real world through a camera screen.' },
        { term: 'Artificial Intelligence (AI)', def: 'The ability of a machine or computer to learn, reason, and solve problems.' },
      ],
      examples: [
        { text: 'Using a VR headset to virtually tour distant archaeological museums.', enriched: false },
        { text: 'A phone app displaying a 3D beating heart above a classroom desk using AR.', enriched: false },
        { text: 'Unlocking a smartphone with facial recognition powered by AI algorithms.', enriched: true },
      ],
      mindMap: {
        center: 'Future Technology',
        branches: [
          {
            title: 'Virtual Reality (VR)',
            color: '#c2207f',
            children: [
              { label: 'VR Headset', info: 'Immerses the user completely inside a 3D environment.' },
              { label: 'Applications', info: 'Medical simulations and virtual field trips.' },
            ],
          },
          {
            title: 'Augmented Reality (AR)',
            color: '#007ea8',
            children: [
              { label: 'Blended Reality', info: 'Displays 3D digital models over the real environment.' },
              { label: 'Interactive Learning', info: 'Makes geometry and anatomy visible in class.' },
            ],
          },
          {
            title: 'Artificial Intelligence (AI)',
            color: '#7c52aa',
            children: [
              { label: 'Learning & Reasoning', info: 'Simulates human thinking to analyze data.' },
              { label: 'Prediction', info: 'Supports forecasts and instant language translation.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'Which technology blends 3D digital models with the real world through a phone camera?',
          opts: ['Virtual Reality (VR)', 'Augmented Reality (AR)', 'Modem', 'Intranet'],
          ans: 1,
          exp: 'Augmented Reality adds digital elements onto the real world in front of you.',
        },
        {
          q: 'What do we need for a fully immersive experience that blocks out physical surroundings?',
          opts: ['VR Headset', 'Keyboard', 'Network Switch', 'Ethernet Cable'],
          ans: 0,
          exp: 'A VR headset places you completely inside a 3D virtual environment.',
        },
        {
          q: 'The ability of a computer to learn, deduce solutions, and mimic human thinking is called:',
          opts: ['Artificial Intelligence (AI)', 'Cloud Storage', 'Intranet', 'Authentication'],
          ans: 0,
          exp: 'Artificial Intelligence (AI) enables systems to learn and solve problems.',
        },
      ],
    },
  },
  {
    id: 2,
    unit: 1,
    num: 3,
    modelType: 'assistive',
    activityType: 'assistiveMatcher',
    ar: {
      unitTitle: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا',
      title: 'التكنولوجيا المتطورة لذوي الاحتياجات الخاصة',
      heroHost: 'البطل زين',
      intro: 'التكنولوجيا تفتح أبواب الأمل للجميع! هيا نستكشف التكنولوجيا المساعدة التي تدعم أصحاب الهمم في حياتهم اليومية.',
      objectives: [
        'توضيح مفهوم التكنولوجيا المساعدة وأهميتها لأصحاب الهمم.',
        'ذكر أمثلة على أجهزة وبرمجيات مساعدة مثل القفازات الذكية وقارئات الشاشة.',
        'تقدير دور التقنية في تحقيق الاستقلالية والدمج المجتمعي.',
      ],
      summary:
        'تساعد التكنولوجيا المتطورة الأشخاص ذوي الهمم على أداء مهامهم اليومية واستقلالية التعلم والعمل. تشمل التكنولوجيا المساعدة (Assistive Technology): برامج قارئ الشاشة التي تحول النصوص الرقمية إلى صوت لضعاف البصر والمكفوفين، وطريقة برايل الرقمية للكتابة والقراءة. وكذلك القفازات الذكية التي تترجم لغة الإشارة إلى نص مكتوب أو صوت منطوق فوراً. وهناك أيضاً سماعات الأذن الذكية التي تساعد ضعاف السمع ويمكن ربطها بالهواتف الذكية، وأجهزة تكبير الشاشة، وبرامج تحويل الصوت إلى نص.',
      detailedExplanation: {
        coreTitle: 'ما هي التكنولوجيا المساعدة ولماذا هي مهمة؟',
        coreBody:
          'التكنولوجيا المساعدة هي أي جهاز أو برنامج ذكي صُمم خصيصاً لمساعدة الأشخاص ذوي الهمم (أصحاب الاحتياجات الخاصة) على التعلم والعمل والتواصل باستقلالية تامة دون عوائق. بفضل هذه الأدوات، يستطيع الطالب الكفيف قراءة الكتب الرقمية، ويستطيع الشخص الأصم التحدث مع أي شخص بسهولة.',
        stepsTitle: 'كيف تخدم التقنية كل فئة من أصحاب الهمم؟',
        steps: [
          {
            title: '1. دعم المكفوفين وضعاف البصر',
            detail:
              'تعمل برامج قارئ الشاشة (Screen Readers) على قراءة كل ما يظهر على الشاشة بصوت واضح، كما تعرض أجهزة برايل الرقمية الحروف كنقاط بارزة تلمسها الأصابع، وتكبّر برمجيات التكبير النصوص والصور.',
          },
          {
            title: '2. دعم الصم وضعاف السمع',
            detail:
              'تقوم القفازات الذكية (Smart Gloves) المزودة بمستشعرات بالتقاط حركة يد الشخص الأصم وترجمة لغة الإشارة إلى نص مكتوب أو صوت منطوق فوراً! كما تتصل سماعات الأذن الذكية بالهاتف لتحسين وضوح الصوت.',
          },
          {
            title: '3. دعم ذوي التحديات الحركية أو صعوبات التعلم',
            detail:
              'تتيح برامج تحويل الصوت إلى نص كتابة الواجبات بالتحدث فقط، كما تساعد الأطراف الصناعية الذكية على الحركة بمرونة عبر استشعار إشارات العضلات.',
          },
        ],
        comparisonTitle: 'دليل المطابقة السريع للتكنولوجيا المساعدة',
        comparisonHeaders: ['الفئة المستفيدة', 'الأداة المساعدة المناسبة', 'كيف تساعدهم؟'],
        comparisonRows: [
          ['ضعاف البصر والمكفوفون', 'قارئ الشاشة + برايل الرقمية', 'تحويل النصوص إلى كلام مسموع أو نقاط بارزة للمس.'],
          ['الصم وضعاف النطق', 'القفازات الذكية (Smart Gloves)', 'ترجمة حركات لغة الإشارة إلى نص أو صوت فوري.'],
          ['ضعاف السمع', 'سماعات الأذن الذكية', 'تضخيم الصوت وربطه بالهاتف الذكي بنقاء.'],
        ],
        examTipTitle: 'نصيحة ذهبية للامتحان',
        examTip:
          'تذكر الربط الدقيق: القفازات الذكية مخصصة لترجمة لغة الإشارة (للمساعدة في السمع والنطق)، أما قارئات الشاشة وبرايل فمخصصة لضعاف البصر والمكفوفين.',
      },
      terms: [
        { term: 'التكنولوجيا المساعدة', def: 'أجهزة وبرامج مصممة لمساعدة الأشخاص ذوي الهمم على أداء المهام بسهولة واستقلالية.' },
        { term: 'القفازات الذكية', def: 'أجهزة استشعار ترتدى باليد لترجمة إشارات الصم إلى كلام أو نص فوري.' },
        { term: 'قارئات الشاشة', def: 'برمجيات تقرأ النصوص المعروضة على الشاشة بصوت واضح للمكفوفين.' },
      ],
      examples: [
        { text: 'استخدام طالب كفيف لبرنامج قارئ الشاشة مع لوحة مفاتيح برايل لقراءة دروسه.', enriched: false },
        { text: 'تواصل شخص أصم مع موظف الاستقبال عبر قفاز ذكي يترجم الإشارة إلى صوت.', enriched: false },
        { text: 'تفعيل خاصية الترجمة النصية الفورية (Live Captions) أثناء حضور ندوة تعليمية.', enriched: true },
      ],
      mindMap: {
        center: 'التكنولوجيا لذوي الهمم',
        branches: [
          {
            title: 'دعم البصر',
            color: '#c2207f',
            children: [
              { label: 'قارئات الشاشة', info: 'تحول النص المكتوب إلى كلام مسموع.' },
              { label: 'شاشات برايل', info: 'تعرض الحروف كنقاط بارزة قابلة للّمس.' },
            ],
          },
          {
            title: 'دعم السمع والنطق',
            color: '#007ea8',
            children: [
              { label: 'القفازات الذكية', info: 'تترجم لغة الإشارة إلى نص أو صوت.' },
              { label: 'سماعات الأذن الذكية', info: 'تتصل بالهاتف لتحسين وضوح الصوت.' },
            ],
          },
          {
            title: 'الحركة والتعلم',
            color: '#7c52aa',
            children: [
              { label: 'تحويل الصوت لنص', info: 'يساعد من يواجهون صعوبة في الكتابة اليدوية.' },
              { label: 'الأطراف الذكية', info: 'تستجيب لإشارات العضلات بمرونة.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'ما الأداة المناسبة لترجمة لغة الإشارة إلى نص أو صوت فوري؟',
          opts: ['المودم', 'القفازات الذكية', 'قارئ الباركود', 'الفأرة التقليدية'],
          ans: 1,
          exp: 'القفازات الذكية تلتقط حركة اليد وتترجم لغة الإشارة فوراً.',
        },
        {
          q: 'أي برنامج يساعد ضعاف البصر على سماع النصوص المكتوبة على الكمبيوتر؟',
          opts: ['جدار الحماية', 'قارئ الشاشة', 'متصفح الألعاب', 'برنامج الرسم'],
          ans: 1,
          exp: 'قارئ الشاشة يحول المحتوى النصي إلى صوت مسموع.',
        },
        {
          q: 'تهدف التكنولوجيا المساعدة بشكل رئيسي إلى:',
          opts: ['زيادة استقلالية ذوي الهمم', 'زيادة حجم الملفات', 'إبطاء الإنترنت', 'تقليل الذاكرة'],
          ans: 0,
          exp: 'التكنولوجيا المساعدة تمكّن أصحاب الهمم من التعلم والتواصل باستقلالية.',
        },
      ],
    },
    en: {
      unitTitle: 'Unit 1: The Role of ICT in Our Lives',
      title: 'Cutting-Edge Technology for People of Determination',
      heroHost: 'Hero Zain',
      intro:
        'Technology opens doors of opportunity for everyone! Let’s discover Assistive Technology that supports People of Determination in daily life.',
      objectives: [
        'Explain the concept of Assistive Technology and its importance for People of Determination.',
        'Identify assistive tools and software such as Smart Gloves and Screen Readers.',
        'Appreciate the role of technology in achieving independence and inclusion.',
      ],
      summary:
        'Cutting-edge technology helps People of Determination complete daily tasks and learn or work independently. Assistive Technology includes Screen Readers that convert digital text into spoken audio for blind and visually impaired users, and digital Braille displays for reading and writing. Smart Gloves translate sign language gestures into written text or spoken audio instantly. Smart hearing aids help people with hearing loss and can connect directly to smartphones, alongside screen magnifiers and speech-to-text programs.',
      detailedExplanation: {
        coreTitle: 'What Is Assistive Technology and Why Does It Matter?',
        coreBody:
          'Assistive Technology refers to any smart hardware or software specifically designed to help People of Determination (people with disabilities) learn, work, and communicate independently without barriers. Thanks to these tools, a visually impaired student can read digital textbooks, and a deaf person can converse effortlessly with anyone.',
        stepsTitle: 'How Assistive Technology Empowers Different Needs',
        steps: [
          {
            title: '1. Supporting Blind & Low-Vision Users',
            detail:
              'Screen Readers read everything on screen aloud clearly, digital Braille displays raise tactile dots under the fingertips, and screen magnifiers enlarge text and images.',
          },
          {
            title: '2. Supporting Deaf & Hard-of-Hearing Users',
            detail:
              'Sensor-equipped Smart Gloves capture hand movements and translate sign language into text or spoken audio immediately. Smart hearing aids pair with smartphones for crystal-clear sound.',
          },
          {
            title: '3. Supporting Mobility & Learning Needs',
            detail:
              'Speech-to-text software lets students write assignments just by speaking, while smart prosthetics respond smoothly to muscle signals.',
          },
        ],
        comparisonTitle: 'Quick Matching Guide for Assistive Tools',
        comparisonHeaders: ['User Group', 'Assistive Tool', 'How It Helps'],
        comparisonRows: [
          ['Blind / Low Vision', 'Screen Reader + Digital Braille', 'Converts on-screen text to speech or raised tactile dots.'],
          ['Deaf / Non-Verbal', 'Smart Gloves', 'Translates sign language gestures into instant text or speech.'],
          ['Hard of Hearing', 'Smart Hearing Aids', 'Amplifies sound and pairs directly with smartphones.'],
        ],
        examTipTitle: 'Golden Exam Tip',
        examTip:
          'Remember the key pairing: Smart Gloves translate sign language (hearing/speech support), while Screen Readers and Braille support blind and low-vision users.',
      },
      terms: [
        { term: 'Assistive Technology', def: 'Devices and software designed to help People of Determination perform tasks easily and independently.' },
        { term: 'Smart Gloves', def: 'Sensor gloves worn on the hand to translate sign language gestures into instant speech or text.' },
        { term: 'Screen Readers', def: 'Software programs that read on-screen text aloud clearly for visually impaired users.' },
      ],
      examples: [
        { text: 'A blind student using a Screen Reader together with a Braille keyboard to study lessons.', enriched: false },
        { text: 'A deaf visitor communicating with a receptionist through a Smart Glove that speaks sign language.', enriched: false },
        { text: 'Turning on Live Captions during an online educational webinar.', enriched: true },
      ],
      mindMap: {
        center: 'Assistive Technology',
        branches: [
          {
            title: 'Vision Support',
            color: '#c2207f',
            children: [
              { label: 'Screen Readers', info: 'Converts written on-screen text into spoken audio.' },
              { label: 'Braille Displays', info: 'Presents letters as raised tactile dots.' },
            ],
          },
          {
            title: 'Hearing & Speech',
            color: '#007ea8',
            children: [
              { label: 'Smart Gloves', info: 'Translates sign language into text or speech.' },
              { label: 'Smart Hearing Aids', info: 'Connects to phones to boost audio clarity.' },
            ],
          },
          {
            title: 'Mobility & Learning',
            color: '#7c52aa',
            children: [
              { label: 'Speech-to-Text', info: 'Helps users who find typing or handwriting hard.' },
              { label: 'Smart Prosthetics', info: 'Respond flexibly to muscle signals.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'Which tool is designed to translate sign language into instant text or spoken audio?',
          opts: ['Modem', 'Smart Gloves', 'Barcode Scanner', 'Standard Mouse'],
          ans: 1,
          exp: 'Smart Gloves detect hand gestures and translate sign language immediately.',
        },
        {
          q: 'Which program helps visually impaired users hear written text on a computer?',
          opts: ['Firewall', 'Screen Reader', 'Game Browser', 'Paint App'],
          ans: 1,
          exp: 'A Screen Reader converts on-screen text content into spoken audio.',
        },
        {
          q: 'The primary goal of Assistive Technology is to:',
          opts: ['Increase independence for People of Determination', 'Make files larger', 'Slow down the Internet', 'Reduce memory'],
          ans: 0,
          exp: 'Assistive Technology empowers People of Determination to learn and communicate independently.',
        },
      ],
    },
  },
  {
    id: 3,
    unit: 1,
    num: 4,
    modelType: 'search',
    activityType: 'searchLab',
    ar: {
      unitTitle: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا',
      title: 'أدوات البحث الرقمي',
      heroHost: 'الروبوت بيتو',
      intro: 'كيف نصل إلى المعلومة الصحيحة بسرعة من بين ملايين الصفحات؟ لنتعلم أسرار البحث الرقمي وقواعد البيانات الموثوقة!',
      objectives: [
        'التمييز بين محركات البحث وقواعد البيانات والفهارس الإلكترونية.',
        'التعرف على أمثلة موثوقة مثل بنك المعرفة المصري ومكتبة الإسكندرية.',
        'استخدام كلمات مفتاحية دقيقة للحصول على نتائج بحث موثوقة.',
      ],
      summary:
        'أدوات البحث الرقمي تساعدنا في العثور على المعلومات بسرعة ودقة. تشمل محركات البحث العامة التي تبحث في الويب باستخدام الكلمات المفتاحية (Keywords)، ويجب تقييم نتائجها للتأكد من موثوقيتها. كما توجد قواعد البيانات (Databases) وهي مجموعات ضخمة من المعلومات المنظمة والمخزنة في أنظمة حاسوب، ومن أبرزها بنك المعرفة المصري (EKB) الذي يوفر مصادر علمية موثوقة ومجانية للمصريين، ومكتبة الإسكندرية الرقمية. وتوفر المكتبات أيضاً الفهارس الإلكترونية للبحث عن الكتب والمراجع المتوفرة داخل المكتبة عبر العنوان أو اسم المؤلف.',
      detailedExplanation: {
        coreTitle: 'كيف نبحث بذكاء عن معلومات صحيحة وموثوقة؟',
        coreBody:
          'عندما نبحث في الإنترنت، لا تكفي مجرد كتابة أي كلمة ثم تصديق أول نتيجة! فأدوات البحث الرقمي تتنوع بين محركات البحث العامة وقواعد البيانات العلمية والفهارس الإلكترونية للمكتبات. اختيار الأداة المناسبة واستخدام كلمات مفتاحية دقيقة يوفران وقتك ويحميانك من المعلومات المغلوطة.',
        stepsTitle: 'خطوات البحث الرقمي الاحترافي',
        steps: [
          {
            title: '1. تحديد الكلمات المفتاحية (Keywords)',
            detail:
              'اكتب كلمات محددة وواضحة تصف موضوعك بدلاً من الجمل الطويلة (مثلاً: "فوائد الطاقة الشمسية مصر").',
          },
          {
            title: '2. البحث في قواعد البيانات الموثوقة',
            detail:
              'للموضوعات الدراسية والعلمية، ابدأ بقاعدة بيانات منظمة وموثوقة مثل بنك المعرفة المصري (EKB) أو مكتبة الإسكندرية الرقمية.',
          },
          {
            title: '3. استخدام الفهارس الإلكترونية للمكتبات',
            detail:
              'إذا كنت تبحث عن كتاب ورقي أو مرجع داخل مكتبة معينة، استخدم الفهرس الإلكتروني للبحث باسم الكتاب أو المؤلف.',
          },
          {
            title: '4. تقييم المعلومة في محركات البحث',
            detail:
              'تأكد دائماً من اسم المؤلف، والجهة الناشرة، وحداثة التاريخ قبل الاعتماد على أي مقال من محرك بحث عام.',
          },
        ],
        comparisonTitle: 'الفرق بين أدوات البحث الرقمي الثلاث',
        comparisonHeaders: ['الأداة الرقمية', 'ما الذي تبحث فيه؟', 'أبرز مثال'],
        comparisonRows: [
          ['محركات البحث (Search Engines)', 'تبحث في مليارات صفحات الويب العامة.', 'البحث عن أخبار عامة أو مواقع مؤسسات.'],
          ['قواعد البيانات (Databases)', 'معلومات علمية منظمة ومراجعة ومخزنة رقمياً.', 'بنك المعرفة المصري (EKB).'],
          ['الفهارس الإلكترونية (Library Catalogs)', 'قوائم الكتب والمصادر الموجودة داخل مكتبة معينة.', 'فهرس مكتبة الإسكندرية.'],
        ],
        examTipTitle: 'نصيحة ذهبية للامتحان',
        examTip:
          'تذكر: بنك المعرفة المصري (EKB) مثال على "قاعدة بيانات موثوقة"، بينما للبحث عن كتاب موجود داخل مكتبة نستخدم "الفهرس الإلكتروني".',
      },
      terms: [
        { term: 'محرك البحث', def: 'أداة رقمية تبحث في صفحات الإنترنت عبر الكلمات المفتاحية لعرض النتائج المرتبطة.' },
        { term: 'قاعدة البيانات', def: 'مجموعة منظمة من البيانات والمعلومات الموثوقة المخزنة إلكترونياً لسهولة البحث فيها.' },
        { term: 'بنك المعرفة المصري (EKB)', def: 'منصة رقمية مصرية تضم كتباً ومقالات ومصادر تعليمية موثوقة ومجانية.' },
      ],
      examples: [
        { text: 'البحث في بنك المعرفة المصري عن مقال علمي موثوق حول الطاقة الشمسية.', enriched: false },
        { text: 'استخدام الفهرس الإلكتروني لمكتبة الإسكندرية للتحقق من وجود كتاب معين.', enriched: false },
        { text: 'وضع علامتي تنصيص حول عبارة البحث لإيجاد تطابق حرفي دقيق.', enriched: true },
      ],
      mindMap: {
        center: 'أدوات البحث الرقمي',
        branches: [
          {
            title: 'محركات البحث',
            color: '#c2207f',
            children: [
              { label: 'الكلمات المفتاحية', info: 'تحديد كلمات دقيقة يختصر وقت الوصول للمعلومة.' },
              { label: 'تقييم المصدر', info: 'التحقق من تاريخ النشر والمؤلف والجهة.' },
            ],
          },
          {
            title: 'قواعد البيانات',
            color: '#007ea8',
            children: [
              { label: 'بنك المعرفة المصري', info: 'مصدر علمي مجاني وموثوق في مصر.' },
              { label: 'التنظيم', info: 'نتائجها مراجعة ومصنفة حسب الموضوع.' },
            ],
          },
          {
            title: 'الفهارس الإلكترونية',
            color: '#7c52aa',
            children: [
              { label: 'مكتبة الإسكندرية', info: 'تتيح البحث عن المراجع داخل المكتبة.' },
              { label: 'طرق البحث', info: 'بالعنوان أو المؤلف أو رقم التصنيف.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'أي منصة توفر مصادر تعليمية وعلمية موثوقة ومجانية في مصر؟',
          opts: ['موقع عشوائي', 'بنك المعرفة المصري (EKB)', 'دردشة ألعاب', 'منشور مجهول'],
          ans: 1,
          exp: 'بنك المعرفة المصري قاعدة بيانات وطنية موثوقة ومجانية.',
        },
        {
          q: 'للبحث عن كتاب داخل مكتبة معينة نستخدم:',
          opts: ['الفهرس الإلكتروني للمكتبة', 'القفاز الذكي', 'جدار الحماية', 'سماعة VR'],
          ans: 0,
          exp: 'الفهرس الإلكتروني يعرض الكتب والمراجع المتاحة في المكتبة.',
        },
        {
          q: 'مجموعة كبيرة ومنظمة من المعلومات المخزنة على الكمبيوتر تُسمى:',
          opts: ['قاعدة بيانات', 'فيروس', 'شاشة توقف', 'لوحة ألعاب'],
          ans: 0,
          exp: 'قاعدة البيانات تنظم المعلومات الموثوقة وتسهل استرجاعها.',
        },
      ],
    },
    en: {
      unitTitle: 'Unit 1: The Role of ICT in Our Lives',
      title: 'Digital Research Tools',
      heroHost: 'Bito the Robot',
      intro:
        'How do we find accurate information fast among millions of web pages? Let’s master digital search engines and trusted databases!',
      objectives: [
        'Distinguish between search engines, databases, and online library catalogs.',
        'Recognize trusted examples such as the Egyptian Knowledge Bank (EKB) and Bibliotheca Alexandrina.',
        'Use precise keywords to retrieve reliable search results.',
      ],
      summary:
        'Digital research tools help us locate information quickly and accurately. They include general Search Engines that scan the web using Keywords (whose results must always be evaluated for reliability). We also have Databases—large organized collections of verified information stored on computer systems—most notably the Egyptian Knowledge Bank (EKB), which offers free trusted scientific resources, and the Bibliotheca Alexandrina digital library. Libraries also provide Online Catalogs to search for books and references inside the library by title or author.',
      detailedExplanation: {
        coreTitle: 'How Do We Search Smartly for Trusted Information?',
        coreBody:
          'When researching online, typing random words and trusting the very first link is not enough! Digital search tools include general search engines, curated scientific databases, and library catalogs. Picking the right tool and choosing exact keywords saves time and protects you from misinformation.',
        stepsTitle: 'Steps for Smart Digital Research',
        steps: [
          {
            title: '1. Choose Exact Keywords',
            detail:
              'Type specific, clear keywords describing your topic instead of long vague sentences (e.g., "solar energy benefits Egypt").',
          },
          {
            title: '2. Start with Trusted Databases',
            detail:
              'For school reports and science topics, search organized, peer-reviewed databases such as the Egyptian Knowledge Bank (EKB) or Bibliotheca Alexandrina.',
          },
          {
            title: '3. Use Library Online Catalogs',
            detail:
              'When looking for a physical book or reference inside a specific library, search its online catalog by title, author, or subject.',
          },
          {
            title: '4. Evaluate Search Engine Results',
            detail:
              'Always check the author, publisher organization, and publication date before trusting any website from a general search engine.',
          },
        ],
        comparisonTitle: 'Comparing the Three Digital Research Tools',
        comparisonHeaders: ['Digital Tool', 'What Does It Search?', 'Best Example'],
        comparisonRows: [
          ['Search Engines', 'Billions of public web pages across the Internet.', 'Finding general news or official organization websites.'],
          ['Databases', 'Organized, reviewed collections of digital data.', 'Egyptian Knowledge Bank (EKB).'],
          ['Library Catalogs', 'Books and materials held inside a specific library.', 'Bibliotheca Alexandrina Catalog.'],
        ],
        examTipTitle: 'Golden Exam Tip',
        examTip:
          'Remember: the Egyptian Knowledge Bank (EKB) is a "trusted database", whereas searching for a book inside a specific library uses the library’s "online catalog".',
      },
      terms: [
        { term: 'Search Engine', def: 'A digital tool that searches Internet web pages using keywords to display related results.' },
        { term: 'Database', def: 'An organized collection of trusted data and information stored electronically for easy searching.' },
        { term: 'Egyptian Knowledge Bank (EKB)', def: 'A free Egyptian digital platform providing trusted educational books, articles, and resources.' },
      ],
      examples: [
        { text: 'Searching the Egyptian Knowledge Bank (EKB) for a reliable science article on solar energy.', enriched: false },
        { text: 'Using the Bibliotheca Alexandrina online catalog to check if a specific book is available.', enriched: false },
        { text: 'Putting quotation marks around a search phrase to find an exact word-for-word match.', enriched: true },
      ],
      mindMap: {
        center: 'Digital Research Tools',
        branches: [
          {
            title: 'Search Engines',
            color: '#c2207f',
            children: [
              { label: 'Keywords', info: 'Choosing accurate words saves time finding answers.' },
              { label: 'Source Evaluation', info: 'Verify date, author, and publishing organization.' },
            ],
          },
          {
            title: 'Databases',
            color: '#007ea8',
            children: [
              { label: 'EKB Platform', info: 'Free and trusted national learning resource in Egypt.' },
              { label: 'Organization', info: 'Results are reviewed and categorized by subject.' },
            ],
          },
          {
            title: 'Online Catalogs',
            color: '#7c52aa',
            children: [
              { label: 'Bibliotheca Alexandrina', info: 'Lets you search references held inside the library.' },
              { label: 'Search Filters', info: 'Search by title, author, or call number.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'Which platform offers free, trusted educational and scientific resources in Egypt?',
          opts: ['Random blog', 'Egyptian Knowledge Bank (EKB)', 'Game chat', 'Anonymous post'],
          ans: 1,
          exp: 'The Egyptian Knowledge Bank (EKB) is a free, trusted national database.',
        },
        {
          q: 'To search for a book available inside a specific library, we use:',
          opts: ['The library online catalog', 'Smart Gloves', 'Firewall', 'VR Headset'],
          ans: 0,
          exp: 'An online library catalog lists the books and references available in that library.',
        },
        {
          q: 'A large, organized collection of information stored on computers is called a:',
          opts: ['Database', 'Virus', 'Screensaver', 'Gamepad'],
          ans: 0,
          exp: 'A database organizes verified information for fast, reliable retrieval.',
        },
      ],
    },
  },
  {
    id: 4,
    unit: 1,
    num: 5,
    modelType: 'os',
    activityType: 'osSelector',
    ar: {
      unitTitle: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا',
      title: 'كيف تعمل أنظمة تشغيل الأجهزة؟',
      heroHost: 'البطلة نورة',
      intro: 'من دون نظام التشغيل، يصبح الهاتف أو الحاسوب مجرد قطعة صامتة! هيا نكتشف قائد الأوركسترا الذي يدير أجهزتنا.',
      objectives: [
        'تعريف نظام التشغيل (OS) وذكر وظائفه الأساسية.',
        'المقارنة بين أنظمة تشغيل الحواسيب والهواتف والسيارات ذاتية القيادة.',
        'التعرف على دور لغات البرمجة مثل HTML في بناء التطبيقات والمواقع.',
      ],
      summary:
        'نظام التشغيل (Operating System - OS) هو البرنامج الرئيسي الذي يدير وظائف الجهاز المادية والبرمجية ويشغل البرامج والتطبيقات ويمثل حلقة الوصل بين المستخدم والجهاز. أشهر أنظمة تشغيل الحواسيب: Windows وmacOS وLinux، وأشهر أنظمة تشغيل الهواتف والأجهزة اللوحية: Android وiOS. ولا تقتصر أنظمة التشغيل على الحواسيب والهواتف، بل توجد في الروبوتات والسيارات ذاتية القيادة التي تعتمد على مستشعرات وأنظمة ذكية لاتخاذ القرارات. وتستخدم لغات البرمجة مثل لغة ترميز النص التشعبي HTML لإنشاء صفحات الويب التي نفتحها عبر المتصفحات.',
      detailedExplanation: {
        coreTitle: 'ما هو نظام التشغيل (OS)؟',
        coreBody:
          'تخيل فرقة موسيقية فيها عازفون كثيرون؛ من الذي ينظم عملهم حتى يعزفوا لحناً جميلاً؟ إنه قائد الأوركسترا! في الأجهزة الرقمية، نظام التشغيل هو قائد الأوركسترا: يدير الشاشة، ولوحة المفاتيح، والذاكرة، والبطارية، ويشغّل تطبيقاتك في نفس الوقت دون أن تتعارض مع بعضها.',
        stepsTitle: 'كيف يتواصل المستخدم مع الجهاز عبر نظام التشغيل؟',
        steps: [
          {
            title: '1. المستخدم يطلب أمراً',
            detail:
              'عندما تلمس أيقونة تطبيق على الهاتف أو تضغط بالفأرة لفتح ملف، يلتقط نظام التشغيل هذا الأمر.',
          },
          {
            title: '2. نظام التشغيل يوزع المهام',
            detail:
              'يخصّص الذاكرة ومساحة المعالج اللازمة للتطبيق، ويتواصل مع مكونات الجهاز المادية (Hardware).',
          },
          {
            title: '3. أنظمة تشغيل متخصصة للمستقبل',
            detail:
              'السيارات ذاتية القيادة والروبوتات تستخدم أنظمة تشغيل متطورة تقرأ بيانات الكاميرات والمستشعرات لتتجنب العقبات وتحافظ على الأمان.',
          },
          {
            title: '4. لغات البرمجة وبناء المواقع',
            detail:
              'تعمل البرامج والمواقع عبر لغات برمجة وترميز؛ فأبسط وأشهر لغة لبناء صفحات الويب هي HTML التي يفسرها المتصفح فوق نظام التشغيل.',
          },
        ],
        comparisonTitle: 'أشهر أنظمة التشغيل حسب نوع الجهاز',
        comparisonHeaders: ['نوع الجهاز', 'أشهر أنظمة التشغيل', 'ميزة رئيسية'],
        comparisonRows: [
          ['أجهزة الكمبيوتر (PC / Mac)', 'Windows ، macOS ، Linux', 'تدير الملفات والبرامج المتعددة والطابعات بكفاءة.'],
          ['الهواتف الذكية والأجهزة اللوحية', 'Android ، iOS', 'مصممة لشاشات اللمس وتطبيقات الجوال والبطارية.'],
          ['السيارات ذاتية القيادة والروبوتات', 'أنظمة تشغيل مدمجة متطورة', 'تعالج إشارات المستشعرات والرادار لاتخاذ قرارات فورية.'],
        ],
        examTipTitle: 'نصيحة ذهبية للامتحان',
        examTip:
          'تذكر: Windows وmacOS للكمبيوتر، بينما Android وiOS للهواتف الذكية (Android مفتوح المصدر على أجهزة متنوعة، وiOS خاص بأجهزة Apple).',
      },
      terms: [
        { term: 'نظام التشغيل (OS)', def: 'البرنامج الذي يدير مكونات الجهاز ويشغل التطبيقات ويتيح التواصل بين المستخدم والجهاز.' },
        { term: 'Windows / macOS', def: 'أشهر أنظمة تشغيل أجهزة الكمبيوتر المكتبية والمحمولة.' },
        { term: 'Android / iOS', def: 'أشهر أنظمة تشغيل الهواتف الذكية والأجهزة اللوحية.' },
      ],
      examples: [
        { text: 'إدارة نظام Windows لفتح متصفح الويب والطابعة والملفات في وقت واحد.', enriched: false },
        { text: 'عمل نظام iOS أو Android على هاتفك الذكي لتشغيل التطبيقات عبر اللمس.', enriched: false },
        { text: 'استخدام نظام تشغيل متطور في سيارة ذاتية القيادة لقراءة إشارات المرور.', enriched: false },
      ],
      mindMap: {
        center: 'أنظمة التشغيل OS',
        branches: [
          {
            title: 'أنظمة الكمبيوتر',
            color: '#c2207f',
            children: [
              { label: 'Windows', info: 'واسع الانتشار في الحواسيب الشخصية والمدارس.' },
              { label: 'macOS', info: 'نظام تشغيل حواسيب Apple.' },
            ],
          },
          {
            title: 'أنظمة الهواتف',
            color: '#007ea8',
            children: [
              { label: 'Android', info: 'نظام مفتوح المصدر منتشر على كثير من الهواتف.' },
              { label: 'iOS', info: 'نظام خاص بهواتف iPhone وأجهزة iPad.' },
            ],
          },
          {
            title: 'أنظمة متطورة',
            color: '#7c52aa',
            children: [
              { label: 'السيارات الذاتية', info: 'تجمع بيانات المستشعرات للقيادة الآمنة.' },
              { label: 'لغة HTML', info: 'لغة ترميز لبناء صفحات الإنترنت.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'ما البرنامج المسؤول عن إدارة مكونات الجهاز وتشغيل التطبيقات؟',
          opts: ['نظام التشغيل (OS)', 'محرك البحث', 'الرسام', 'سماعة الرأس'],
          ans: 0,
          exp: 'نظام التشغيل هو المدير الرئيسي لموارد الجهاز والبرامج.',
        },
        {
          q: 'أي من الأنظمة التالية يُستخدم أساساً في الهواتف الذكية؟',
          opts: ['Windows 11', 'Android', 'macOS', 'Linux Desktop'],
          ans: 1,
          exp: 'Android (مع iOS) من أشهر أنظمة تشغيل الهواتف الذكية.',
        },
        {
          q: 'ما اللغة المستخدمة عادةً في تصميم صفحات الويب وعرضها في المتصفح؟',
          opts: ['HTML', 'PDF', 'USB', 'Wi-Fi'],
          ans: 0,
          exp: 'HTML هي لغة ترميز النص التشعبي الأساسية لبناء صفحات الويب.',
        },
      ],
    },
    en: {
      unitTitle: 'Unit 1: The Role of ICT in Our Lives',
      title: 'How Devices Work (Operating Systems)',
      heroHost: 'Hero Noura',
      intro:
        'Without an Operating System, a phone or computer is just a silent box! Let’s meet the orchestra conductor managing our devices.',
      objectives: [
        'Define an Operating System (OS) and describe its core functions.',
        'Compare operating systems for computers, smartphones, and self-driving cars.',
        'Recognize the role of coding languages like HTML in building apps and websites.',
      ],
      summary:
        'An Operating System (OS) is the main software that manages a device’s hardware and software functions, runs applications, and acts as the bridge between the user and the machine. The most common computer operating systems are Windows, macOS, and Linux, while the most popular mobile operating systems are Android and iOS. Operating systems are also found in robots and self-driving cars, which rely on sensors and smart systems to make decisions. Programming and markup languages like HTML are used to build the web pages we open in browsers.',
      detailedExplanation: {
        coreTitle: 'What Is an Operating System (OS)?',
        coreBody:
          'Imagine an orchestra full of musicians—who keeps them playing in harmony? The conductor! In digital devices, the Operating System is the conductor: it manages the screen, keyboard, memory, battery, and lets all your apps run smoothly at the same time without crashing into one another.',
        stepsTitle: 'How Users Communicate with Hardware Through an OS',
        steps: [
          {
            title: '1. User Gives a Command',
            detail:
              'When you tap a mobile app icon or click a file with your mouse, the OS receives that input.',
          },
          {
            title: '2. OS Allocates Resources',
            detail:
              'It assigns memory and processor time to the app and communicates directly with hardware components.',
          },
          {
            title: '3. Specialized Systems in Action',
            detail:
              'Self-driving cars and robots run advanced operating systems that read cameras and radar sensors to steer safely.',
          },
          {
            title: '4. Languages & Web Browsers',
            detail:
              'Apps and websites are built with coding languages; HTML is the core markup language browsers render on top of your OS.',
          },
        ],
        comparisonTitle: 'Popular Operating Systems by Device Type',
        comparisonHeaders: ['Device Type', 'Common Operating Systems', 'Key Advantage'],
        comparisonRows: [
          ['Desktop & Laptop PCs', 'Windows, macOS, Linux', 'Manages multitasking, files, and external printers smoothly.'],
          ['Smartphones & Tablets', 'Android, iOS', 'Built for touchscreens, mobile apps, and battery efficiency.'],
          ['Self-Driving Cars & Robots', 'Embedded Smart OS', 'Processes sensor data to make split-second safety decisions.'],
        ],
        examTipTitle: 'Golden Exam Tip',
        examTip:
          'Remember: Windows and macOS run computers, while Android (open-source across many brands) and iOS (exclusive to Apple devices) run smartphones and tablets.',
      },
      terms: [
        { term: 'Operating System (OS)', def: 'The software that manages device hardware, runs applications, and connects the user to the device.' },
        { term: 'Windows / macOS', def: 'The most widely used operating systems for desktop and laptop computers.' },
        { term: 'Android / iOS', def: 'The most widely used operating systems for smartphones and tablets.' },
      ],
      examples: [
        { text: 'Windows managing your web browser, printer, and folders all at the same time.', enriched: false },
        { text: 'iOS or Android running mobile apps smoothly via touchscreen gestures.', enriched: false },
        { text: 'An advanced OS inside a self-driving car reading traffic signs and road lanes.', enriched: false },
      ],
      mindMap: {
        center: 'Operating Systems (OS)',
        branches: [
          {
            title: 'Computer OS',
            color: '#c2207f',
            children: [
              { label: 'Windows', info: 'Widely used on personal and school computers.' },
              { label: 'macOS', info: 'Operating system built for Apple computers.' },
            ],
          },
          {
            title: 'Mobile OS',
            color: '#007ea8',
            children: [
              { label: 'Android', info: 'Open-source OS running on a wide range of smartphones.' },
              { label: 'iOS', info: 'Exclusive OS for iPhone and iPad devices.' },
            ],
          },
          {
            title: 'Advanced Systems',
            color: '#7c52aa',
            children: [
              { label: 'Self-Driving Cars', info: 'Collect sensor data for safe autonomous driving.' },
              { label: 'HTML Language', info: 'Markup language used to build web pages.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'Which software manages device hardware and runs applications?',
          opts: ['Operating System (OS)', 'Search Engine', 'Paint App', 'Headphones'],
          ans: 0,
          exp: 'The Operating System is the chief manager of hardware resources and applications.',
        },
        {
          q: 'Which operating system is used primarily on smartphones?',
          opts: ['Windows 11', 'Android', 'macOS', 'Linux Desktop'],
          ans: 1,
          exp: 'Android (alongside iOS) is one of the primary operating systems for smartphones.',
        },
        {
          q: 'Which language is standardly used to design web pages displayed in browsers?',
          opts: ['HTML', 'PDF', 'USB', 'Wi-Fi'],
          ans: 0,
          exp: 'HTML (HyperText Markup Language) is the foundational language for building web pages.',
        },
      ],
    },
  },
  {
    id: 5,
    unit: 1,
    num: 6,
    modelType: 'html',
    activityType: 'htmlSandbox',
    ar: {
      unitTitle: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا',
      title: 'أنا مصمم مواقع إنترنت',
      heroHost: 'البطل زين',
      intro: 'حان وقت الإبداع! اليوم ستصبح مصمم مواقع وتتعرف على وسوم لغة HTML التي تبني بها صفحات الويب.',
      objectives: [
        'التعرف على لغة HTML ودورها في بناء هيكل صفحات الويب.',
        'فهم مكونات الوسم (Tag) في HTML: وسم البداية والمحتوى ووسم النهاية.',
        'تطبيق وسوم العناوين <h1> والفقرات <p> والروابط <a> والصور <img>.',
      ],
      summary:
        'تُستخدم لغة ترميز النص التشعبي (HTML) لإنشاء صفحات الويب وتنسيق محتواها ليقرأه المتصفح. يتكون العنصر في HTML غالباً من وسم بداية (Opening Tag)، والمحتوى، ووسم نهاية (Closing Tag). من أهم الوسوم: <h1> للعنوان الرئيسي الأكبر، و<h2> للعنوان الفرعي، و<p> لإضافة فقرة نصية، و<a> لإضافة رابط تشعبي ينقل المستخدم لصفحة أخرى، و<img> لإدراج صورة مع نص بديل (alt) يفيد قارئات الشاشة لذوي الهمم، و<strong> أو <b> لإبراز النص بخط عريض. الترتيب المنظم للعناوين والفقرات يجعل الموقع سهلاً وجذاباً للقراءة.',
      detailedExplanation: {
        coreTitle: 'كيف يفهم المتصفح كود HTML؟',
        coreBody:
          'عندما تفتح أي موقع إنترنت، فإن المتصفح (مثل Chrome أو Edge) يقرأ ملفاً مكتوباً بلغة HTML (اختصار HyperText Markup Language). تخيل أن صفحة الويب مثل صحيفة أو مقال: نحتاج فيها عنواناً كبيراً في الأعلى، وعناوين فرعية، وفقرات مرتبة، وصوراً، وروابط. الوسوم (Tags) هي التعليمات التي تخبر المتصفح: "هذا عنوان!" أو "هذه فقرة!".',
        stepsTitle: 'تشريح الوسم في HTML وأهم الوسوم الأساسية',
        steps: [
          {
            title: '1. تركيب عنصر HTML',
            detail:
              'يتكون من ثلاثة أجزاء: وسم بداية مثل <p>، ثم المحتوى النصي، ثم وسم نهاية به شرطة مائلة مثل </p>.',
          },
          {
            title: '2. وسوم العناوين من <h1> إلى <h6>',
            detail:
              'الوسم <h1> هو أكبر عنوان رئيسي في الصفحة، و<h2> للعنوان الفرعي، ويصغر الحجم تدريجياً حتى <h6>.',
          },
          {
            title: '3. الفقرات <p> والخط العريض <strong>',
            detail:
              'نضع كل فقرة كلام داخل <p>...</p> لتظهر بشكل منظم ومريح للعين، ونستخدم <strong> لإبراز الكلمات المهمة.',
          },
          {
            title: '4. الصور <img> والروابط <a> وإمكانية الوصول',
            detail:
              'الوسم <a href="..."> ينشئ رابطاً لصفحة أخرى، والوسم <img src="..." alt="..."> يدرج صورة، وسمة alt ضرورية ليقرأ قارئ الشاشة وصف الصورة لذوي الهمم!',
          },
        ],
        comparisonTitle: 'دليل سريع لأهم وسوم HTML',
        comparisonHeaders: ['الوسم (Tag)', 'الوظيفة في الصفحة', 'مثال مكتوب'],
        comparisonRows: [
          ['<h1> ... </h1>', 'العنوان الرئيسي الأكبر', '<h1>أكاديمية التكنولوجيا</h1>'],
          ['<p> ... </p>', 'إضافة فقرة نصية منظمة', '<p>أتعلم تصميم المواقع.</p>'],
          ['<a href="...">', 'إنشاء رابط تشعبي لصفحة أخرى', '<a href="https://ekb.eg">بنك المعرفة</a>'],
          ['<img src="..." alt="...">', 'عرض صورة مع وصف بديل لذوي الهمم', '<img src="robot.png" alt="صورة الروبوت بيتو">'],
        ],
        examTipTitle: 'نصيحة ذهبية للامتحان',
        examTip:
          'تذكر دائماً: وسم النهاية يبدأ بشرطة مائلة (/) مثل </h1>. ولا تنسَ أن سمة alt داخل <img> تساعد الأشخاص ضعاف البصر عبر قارئات الشاشة!',
      },
      terms: [
        { term: 'HTML', def: 'لغة ترميز النص التشعبي المستخدمة لإنشاء صفحات الويب.' },
        { term: 'الوسم <h1>', def: 'وسم كتابة العنوان الرئيسي الأكبر في صفحة الويب.' },
        { term: 'الوسم <p>', def: 'وسم إنشاء فقرة نصية منظمة داخل الصفحة.' },
        { term: 'الوسم <a>', def: 'وسم إنشاء رابط تشعبي للانتقال إلى صفحة أو موقع آخر.' },
      ],
      examples: [
        { text: 'كتابة عنوان مدرستك داخل وسم <h1> ونبذة عنها داخل وسم <p>.', enriched: false },
        { text: 'إضافة سمة alt داخل وسم الصورة <img> لوصف الصورة لقارئات الشاشة.', enriched: false },
        { text: 'تنسيق صفحة تعريفية بسيطة عن مشروع علوم بالصف السادس باستخدام محرر نصوص.', enriched: true },
      ],
      mindMap: {
        center: 'تصميم الويب بـ HTML',
        branches: [
          {
            title: 'وسوم النصوص',
            color: '#c2207f',
            children: [
              { label: '<h1> - <h6>', info: 'العناوين من الأكبر <h1> إلى الأصغر <h6>.' },
              { label: '<p>', info: 'تحديد الفقرات النصية بوضوح.' },
            ],
          },
          {
            title: 'الوسائط والروابط',
            color: '#007ea8',
            children: [
              { label: '<a>', info: 'إنشاء الروابط التشعبية href.' },
              { label: '<img>', info: 'إدراج الصور مع وصف alt.' },
            ],
          },
          {
            title: 'قواعد التصميم الجيد',
            color: '#7c52aa',
            children: [
              { label: 'التنظيم', info: 'تقسيم المحتوى إلى فقرات وعناوين واضحة.' },
              { label: 'إمكانية الوصول', info: 'استخدام النص البديل لدعم ذوي الهمم.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'أي وسم في HTML يُستخدم لكتابة العنوان الرئيسي الأكبر؟',
          opts: ['<p>', '<h1>', '<a>', '<img>'],
          ans: 1,
          exp: 'الوسم <h1> مخصص للعنوان الرئيسي الأكبر في صفحة الويب.',
        },
        {
          q: 'ما وظيفة الوسم <p> في صفحة الويب؟',
          opts: ['إضافة فيديو', 'كتابة فقرة نصية', 'إغلاق المتصفح', 'رسم جدول'],
          ans: 1,
          exp: 'الحرف p اختصار لكلمة Paragraph أي فقرة نصية.',
        },
        {
          q: 'لماذا نضيف النص البديل (alt) للصور في HTML؟',
          opts: ['لوصف الصورة لقارئات الشاشة', 'لتسريع البطارية', 'لتغيير لون المودم', 'لحذف الرابط'],
          ans: 0,
          exp: 'النص البديل يصف الصورة لذوي الهمم ويظهر عند تعذر تحميلها.',
        },
      ],
    },
    en: {
      unitTitle: 'Unit 1: The Role of ICT in Our Lives',
      title: 'I Am a Web Designer',
      heroHost: 'Hero Zain',
      intro:
        'Time to get creative! Today you become a web designer and explore the HTML tags used to build real web pages.',
      objectives: [
        'Understand HTML and its role in structuring web pages.',
        'Learn the parts of an HTML element: opening tag, content, and closing tag.',
        'Apply heading tags <h1>, paragraphs <p>, links <a>, and images <img>.',
      ],
      summary:
        'HyperText Markup Language (HTML) is used to create web pages and organize their content for browsers to read. An HTML element usually consists of an opening tag, content, and a closing tag. Key tags include: <h1> for the largest main heading, <h2> for subheadings, <p> for paragraphs, <a> for hyperlinks to other pages, <img> for images with alternative text (alt) to assist Screen Readers for visually impaired users, and <strong> or <b> for bold emphasis. Clean heading and paragraph structure makes websites easy and engaging to read.',
      detailedExplanation: {
        coreTitle: 'How Does a Browser Read HTML Code?',
        coreBody:
          'Whenever you open a website, your browser (such as Chrome or Edge) reads a file written in HTML (HyperText Markup Language). Think of a web page like a newspaper article: it needs a big headline at the top, subheadings, clean paragraphs, pictures, and links. HTML tags are the instructions telling the browser: "This is a heading!" or "This is a paragraph!"',
        stepsTitle: 'Anatomy of an HTML Tag & Essential Elements',
        steps: [
          {
            title: '1. Structure of an HTML Element',
            detail:
              'It has three parts: an opening tag like <p>, the text content, and a closing tag with a forward slash like </p>.',
          },
          {
            title: '2. Headings from <h1> to <h6>',
            detail:
              '<h1> creates the biggest main page title, <h2> creates subheadings, and sizes scale down gently through <h6>.',
          },
          {
            title: '3. Paragraphs <p> & Bold <strong>',
            detail:
              'Wrap each block of text inside <p>...</p> for tidy spacing, and use <strong> to highlight important words.',
          },
          {
            title: '4. Images <img>, Links <a> & Accessibility',
            detail:
              '<a href="..."> creates clickable hyperlinks, while <img src="..." alt="..."> embeds an image—the alt text lets Screen Readers describe the image to visually impaired users!',
          },
        ],
        comparisonTitle: 'Quick Reference of Core HTML Tags',
        comparisonHeaders: ['HTML Tag', 'Role on the Web Page', 'Code Example'],
        comparisonRows: [
          ['<h1> ... </h1>', 'Largest main heading', '<h1>ICT Academy</h1>'],
          ['<p> ... </p>', 'Structured text paragraph', '<p>I am learning web design.</p>'],
          ['<a href="...">', 'Hyperlink to another page', '<a href="https://ekb.eg">Visit EKB</a>'],
          ['<img src="..." alt="...">', 'Image with accessible alt description', '<img src="robot.png" alt="Bito the Robot">'],
        ],
        examTipTitle: 'Golden Exam Tip',
        examTip:
          'Always remember: closing tags include a forward slash (/) such as </h1>. And adding the alt attribute to <img> makes web pages accessible for Screen Readers!',
      },
      terms: [
        { term: 'HTML', def: 'HyperText Markup Language used to create and structure web pages.' },
        { term: '<h1> Tag', def: 'Tag used to write the largest main heading on a web page.' },
        { term: '<p> Tag', def: 'Tag used to create an organized text paragraph on a page.' },
        { term: '<a> Tag', def: 'Tag used to create a hyperlink to navigate to another page or site.' },
      ],
      examples: [
        { text: 'Writing your school title inside <h1> and an introduction inside <p>.', enriched: false },
        { text: 'Adding an alt attribute inside <img> to describe the picture for Screen Readers.', enriched: false },
        { text: 'Formatting a simple Grade 6 science project page using a text editor.', enriched: true },
      ],
      mindMap: {
        center: 'Web Design with HTML',
        branches: [
          {
            title: 'Text Tags',
            color: '#c2207f',
            children: [
              { label: '<h1> - <h6>', info: 'Headings from largest <h1> down to smallest <h6>.' },
              { label: '<p>', info: 'Defines clear paragraphs of text.' },
            ],
          },
          {
            title: 'Media & Links',
            color: '#007ea8',
            children: [
              { label: '<a>', info: 'Creates hyperlinks using the href attribute.' },
              { label: '<img>', info: 'Embeds images with an alt text description.' },
            ],
          },
          {
            title: 'Good Design Rules',
            color: '#7c52aa',
            children: [
              { label: 'Organization', info: 'Divide content into clear headings and paragraphs.' },
              { label: 'Accessibility', info: 'Use alt text to support People of Determination.' },
            ],
          },
        ],
      },
      quiz: [
        {
          q: 'Which HTML tag is used to write the largest main heading?',
          opts: ['<p>', '<h1>', '<a>', '<img>'],
          ans: 1,
          exp: 'The <h1> tag is reserved for the largest main heading on a web page.',
        },
        {
          q: 'What is the purpose of the <p> tag on a web page?',
          opts: ['Add a video', 'Write a text paragraph', 'Close the browser', 'Draw a chart'],
          ans: 1,
          exp: 'The letter p stands for Paragraph.',
        },
        {
          q: 'Why do we add alternative text (alt) to images in HTML?',
          opts: ['To describe the image for Screen Readers', 'To charge the battery', 'To change modem color', 'To delete links'],
          ans: 0,
          exp: 'Alternative text describes images for visually impaired users and appears if an image fails to load.',
        },
      ],
    },
  },
];
