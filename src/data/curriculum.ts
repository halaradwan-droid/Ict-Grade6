import type { Language, LessonRecord } from '../types';
import { UNIT_1_LESSONS } from './curriculumUnit1';
import { UNIT_2_LESSONS } from './curriculumUnit2';

export const LESSONS: LessonRecord[] = [...UNIT_1_LESSONS, ...UNIT_2_LESSONS];

export interface ActivityScenarioData {
  prompt: string;
  steps: string[];
}

export const ACTIVITY_SCENARIOS: Record<Language, Record<string, ActivityScenarioData>> = {
  ar: {
    networkBuilder: {
      prompt: 'رتّب مسار الإشارة من مزود الخدمة إلى حاسوبك (اضغط بالترتيب لاكتمال المسار):',
      steps: [
        'مزود خدمة الإنترنت (ISP)',
        'المودم (Modem)',
        'المحول (Switch)',
        'جهاز الكمبيوتر',
      ],
    },
    techClassifier: {
      prompt: 'طابق كل تقنية مستقبلية بتطبيقها العملي:',
      steps: [
        'VR: زيارة متحف ثلاثي الأبعاد بسماعة الرأس',
        'AR: عرض مجسم رقمي فوق المكتب عبر الكاميرا',
        'AI: التعرف الذكي على الوجوه والترجمة الفورية',
      ],
    },
    assistiveMatcher: {
      prompt: 'اضغط لتفعيل الأداة المساعدة المناسبة لكل حالة:',
      steps: [
        'ضعيف البصر ← قارئ الشاشة وبرايل الرقمية',
        'الأصم ← القفازات الذكية للترجمة الفورية',
        'ضعيف السمع ← سماعات الأذن الذكية المتصلة بالهاتف',
      ],
    },
    searchLab: {
      prompt: 'طبّق خطوات البحث الرقمي الموثوق بالضغط عليها:',
      steps: [
        'تحديد الكلمات المفتاحية الدقيقة',
        'البحث في بنك المعرفة المصري EKB',
        'التحقق من المؤلف وتاريخ النشر',
      ],
    },
    osSelector: {
      prompt: 'استكشف طبقات تشغيل الجهاز بالضغط عليها:',
      steps: [
        'المستخدم يضغط أيقونة التطبيق',
        'نظام التشغيل OS يدير الذاكرة والمكونات',
        'المعالج ينفذ التطبيق وتُعرض النتيجة',
      ],
    },
    safetyAudit: {
      prompt: 'فعّل درع اللعب الآمن عبر مراجعة القواعد الثلاث:',
      steps: [
        'استخدام اسم مستعار وإخفاء البيانات الشخصية',
        'رفض الدردشة والروابط المجهولة من الغرباء',
        'أخذ استراحة كل 30-45 دقيقة لحماية العين والجسم',
      ],
    },
    phishingSpotter: {
      prompt: 'اكتشف العلامات التحذيرية للرسائل والمواقع المزيفة:',
      steps: [
        'رابط غريب غير رسمي أو اسم نطاق مقلّد',
        'طلب عاجل ومخيف لإدخال كلمة المرور فوراً',
        'وعود غير منطقية بجوائز مجانية أو أخطاء إملائية',
      ],
    },
    stockSim: {
      prompt: 'نفّذ خطوات الاستثمار الآمن في البورصة:',
      steps: [
        'التحقق من ترخيص المنصة والجهة الرقابية',
        'دراسة أداء الشركة وحركة الأسهم',
        'استشارة وسيط مالي مرخص وتجاهل وعود الثراء السريع',
      ],
    },
    cloudPlanner: {
      prompt: 'طبّق خطوات حفظ مشروعك في السحابة بأمان:',
      steps: [
        'تسجيل الدخول بكلمة مرور قوية + المصادقة MFA',
        'إنشاء مجلد منظم ومشفر للمادة الدراسية',
        'رفع الملفات لعمل نسخة احتياطية سحابية دائمة',
      ],
    },
    driveShareLab: {
      prompt: 'اضبط مشاركة واجب نهائي للمعلم على OneDrive / Drive:',
      steps: [
        'رفع الملف باستخدام زر تحميل (Upload)',
        'فتح قائمة المشاركة واختيار حساب المعلم',
        'تعيين الصلاحية: للعرض فقط (Can View)',
      ],
    },
  },
  en: {
    networkBuilder: {
      prompt: 'Trace the Internet signal path from your ISP to your PC (click each step):',
      steps: [
        'Internet Service Provider (ISP)',
        'Modem (converts to digital signal)',
        'Network Switch (routes to target device)',
        'Your Computer or Tablet',
      ],
    },
    techClassifier: {
      prompt: 'Activate and review each future technology application:',
      steps: [
        'VR: Immersive 3D museum tour via headset',
        'AR: 3D model overlaid on your desk via camera',
        'AI: Smart face unlock and instant translation',
      ],
    },
    assistiveMatcher: {
      prompt: 'Click to pair each need with the right Assistive Technology:',
      steps: [
        'Blind / Low Vision → Screen Reader & Digital Braille',
        'Deaf / Non-Verbal → Smart Gloves translating sign language',
        'Hard of Hearing → Smart Hearing Aids paired with phone',
      ],
    },
    searchLab: {
      prompt: 'Practice the 3 steps of reliable digital research:',
      steps: [
        'Choose accurate, specific Keywords',
        'Search trusted databases like the EKB',
        'Verify author, organization, and publish date',
      ],
    },
    osSelector: {
      prompt: 'Explore how an Operating System runs your apps:',
      steps: [
        'User taps or clicks an application icon',
        'Operating System (OS) allocates memory & hardware',
        'Processor executes the app and updates the display',
      ],
    },
    safetyAudit: {
      prompt: 'Activate the Safe Gaming Shield by reviewing all 3 rules:',
      steps: [
        'Use a nickname and keep personal details private',
        'Reject stranger chats and suspicious gift links',
        'Take a break every 30–45 minutes for eye and posture health',
      ],
    },
    phishingSpotter: {
      prompt: 'Spot the red flags of Phishing and Scareware traps:',
      steps: [
        'Unusual or misspelled unofficial web link',
        'Urgent scary demand for your password right away',
        'Unrealistic free-prize promises or pop-up virus warnings',
      ],
    },
    stockSim: {
      prompt: 'Follow the safe electronic trading checklist:',
      steps: [
        'Verify the platform is officially licensed',
        'Study company performance and stock trends',
        'Consult a certified financial broker and reject scams',
      ],
    },
    cloudPlanner: {
      prompt: 'Securely store your school project in the Cloud:',
      steps: [
        'Sign in with a strong password + MFA',
        'Create an organized, encrypted subject folder',
        'Upload files for automatic cloud backup',
      ],
    },
    driveShareLab: {
      prompt: 'Configure safe sharing for a final homework file on OneDrive / Drive:',
      steps: [
        'Upload the file using the Upload button',
        'Open Share settings and enter your teacher’s email',
        'Set permission to: Can View (View Only)',
      ],
    },
  },
};
