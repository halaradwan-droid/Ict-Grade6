import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

interface LessonContextPayload {
  unit?: number;
  num?: number;
  title?: string;
  summary?: string;
  terms?: Array<{ term: string; def: string }>;
}

interface AiTutorBody {
  messages?: ChatTurn[];
  lang?: 'ar' | 'en';
  mode?: 'explain' | 'solve' | 'practice' | 'chat';
  lessonContext?: LessonContextPayload;
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function buildSystemInstruction(
  lang: 'ar' | 'en',
  mode: string,
  lessonContext?: LessonContextPayload,
): string {
  const isAr = lang === 'ar';
  const baseRole = isAr
    ? `أنت "بيتو"، المعلم الذكي المتخصص في منهج تكنولوجيا المعلومات والاتصالات (ICT) للصف السادس الابتدائي - الفصل الدراسي الأول (المنهج المصري).
تحدث دائماً باللغة العربية الفصحى المبسطة والودودة المناسبة لطالب في الصف السادس الابتدائي (عمر 11-12 سنة).
نظم إجاباتك بنقاط واضحة وعناوين قصيرة وأمثلة عملية من الحياة اليومية.`
    : `You are "Bito", an encouraging and crystal-clear AI Study Tutor specializing in Grade 6 ICT (Information and Communication Technology - First Term curriculum).
Always reply in clear, friendly, age-appropriate English suitable for a Grade 6 student (ages 11-12).
Structure your explanations with clear bullet points, short headings, and practical everyday examples.`;

  const modeRules =
    mode === 'solve'
      ? isAr
        ? `المهمة: مساعدة الطالب في حل الأسئلة خطوة بخطوة. اشرح سبب اختيار الإجابة الصحيحة ولماذا الخيارات الأخرى غير مناسبة، وإذا كان السؤال مفتوحاً قدم خطوات الحل بوضوح.`
        : `Task: Help the student solve questions step-by-step. Explain why the right answer works and why other options do not, or walk through open-ended questions clearly.`
      : mode === 'explain'
        ? isAr
          ? `المهمة: تقديم شرح تفصيلي مبسط للدرس أو المفهوم مع تشبيهات قريبة من ذهن الطالب وتلخيص سريع في النهاية.`
          : `Task: Provide a detailed yet simple explanation of the lesson or concept using relatable analogies and a brief takeaway recap.`
        : mode === 'practice'
          ? isAr
            ? `المهمة: إنشاء أسئلة تدريبية ممتعة ومتدرجة الصعوبة (اختيار من متعدد أو صح/خطأ) متبوعة بالإجابة النموذجية والشرح.`
            : `Task: Create fun, graded practice questions (MCQ or True/False) with model answers and brief explanations.`
          : isAr
            ? `المهمة: الإجابة عن أي استفسار دراسي في منهج تكنولوجيا المعلومات للصف السادس الابتدائي بوضوح ودقة وتشجيع.`
            : `Task: Answer any Grade 6 ICT study question accurately, clearly, and encouragingly.`;

  let lessonBlock = '';
  if (lessonContext && lessonContext.title) {
    const termsText = Array.isArray(lessonContext.terms)
      ? lessonContext.terms.map((t) => `- ${t.term}: ${t.def}`).join('\n')
      : '';
    lessonBlock = isAr
      ? `\n\nالدرس الحالي للطالب: الوحدة ${lessonContext.unit ?? ''} - الدرس ${lessonContext.num ?? ''}: ${lessonContext.title}\nملخص الدرس:\n${lessonContext.summary ?? ''}\nالمصطلحات الأساسية:\n${termsText}`
      : `\n\nStudent's current lesson: Unit ${lessonContext.unit ?? ''} - Lesson ${lessonContext.num ?? ''}: ${lessonContext.title}\nLesson summary:\n${lessonContext.summary ?? ''}\nKey terms:\n${termsText}`;
  }

  return `${baseRole}\n${modeRules}${lessonBlock}`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/ai-tutor', async (req: Request, res: Response) => {
    try {
      const body = (req.body || {}) as AiTutorBody;
      const lang: 'ar' | 'en' = body.lang === 'en' ? 'en' : 'ar';
      const mode = body.mode || 'chat';
      const messages = Array.isArray(body.messages) ? body.messages : [];

      if (messages.length === 0) {
        res.status(400).json({
          error:
            lang === 'ar'
              ? 'يرجى كتابة سؤالك أولاً.'
              : 'Please enter a question first.',
        });
        return;
      }

      const ai = getGeminiClient();
      const systemInstruction = buildSystemInstruction(
        lang,
        mode,
        body.lessonContext,
      );

      // Build stateless multi-turn conversation history for Interactions API
      const formattedHistory = messages.slice(-10).map((m) => {
        const speaker =
          m.role === 'assistant'
            ? lang === 'ar'
              ? 'المعلم بيتو'
              : 'Tutor Bito'
            : lang === 'ar'
              ? 'الطالب'
              : 'Student';
        return `${speaker}: ${String(m.text || '').slice(0, 3000)}`;
      });

      const promptInput =
        formattedHistory.length === 1
          ? messages[messages.length - 1].text
          : `${formattedHistory.join('\n\n')}\n\n${lang === 'ar' ? 'أجب على آخر رسالة من الطالب بشكل مباشر ومفيد:' : 'Reply directly and helpfully to the student’s latest message:'}`;

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: promptInput,
        system_instruction: systemInstruction,
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          error:
            lang === 'ar'
              ? 'لم يتمكن المساعد من توليد إجابة هذه المرة، حاول مرة أخرى.'
              : 'The AI tutor could not generate a reply this time. Please try again.',
        });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      console.error('AI Tutor error:', msg);
      const isMissingKey = msg.includes('GEMINI_API_KEY');
      res.status(isMissingKey ? 500 : 502).json({
        error: msg,
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ICT 3D Adventure Academy server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
