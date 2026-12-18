import React, { useEffect, useRef, useState } from 'react';
import { Bot, Send, Sparkles, Trash2 } from 'lucide-react';
import type { ChatMessage, Language, TutorMode } from '../types';
import { LESSONS } from '../data/curriculum';
import { UI_STRINGS } from '../data/i18n';

interface AiTutorViewProps {
  lang: Language;
  selectedLessonId: number | null;
  pendingPrompt?: { text: string; mode: TutorMode; lessonId: number | null; nonce: number } | null;
  onPlaySfx: (type: 'ok' | 'bad' | 'win' | 'click') => void;
}

export const AiTutorView: React.FC<AiTutorViewProps> = ({
  lang,
  selectedLessonId,
  pendingPrompt,
  onPlaySfx,
}) => {
  const ui = UI_STRINGS[lang].ai;
  const lessonsUi = UI_STRINGS[lang].lessons;

  const [contextLessonId, setContextLessonId] = useState<number | 'all'>(
    selectedLessonId !== null ? selectedLessonId : 0,
  );
  const [mode, setMode] = useState<TutorMode>('chat');
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: ui.welcomeMessage,
    },
  ]);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Sync welcome greeting when switching language on a fresh chat
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [{ id: 'welcome', role: 'assistant', text: UI_STRINGS[lang].ai.welcomeMessage }];
      }
      return prev;
    });
  }, [lang]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const sendToTutor = async (
    textToSend: string,
    overrideMode?: TutorMode,
    overrideLessonId?: number | 'all',
  ) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    const activeMode = overrideMode ?? mode;
    const activeLessonId = overrideLessonId ?? contextLessonId;
    const lessonObj =
      typeof activeLessonId === 'number' ? LESSONS[activeLessonId]?.[lang] : undefined;
    const lessonMeta =
      typeof activeLessonId === 'number' ? LESSONS[activeLessonId] : undefined;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages.filter((m) => m.id !== 'welcome'), userMsg];
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setErrorMsg(null);
    setIsLoading(true);
    onPlaySfx('click');

    try {
      const resp = await fetch('/api/ai-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lang,
          mode: activeMode,
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
          lessonContext:
            lessonObj && lessonMeta
              ? {
                  unit: lessonMeta.unit,
                  num: lessonMeta.num,
                  title: lessonObj.title,
                  summary: lessonObj.summary,
                  terms: lessonObj.terms,
                }
              : undefined,
        }),
      });

      const data = (await resp.json()) as { reply?: string; error?: string };
      if (!resp.ok || !data.reply) {
        throw new Error(data.error || `HTTP ${resp.status}`);
      }

      const botMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: data.reply,
      };
      setMessages((prev) => [...prev, botMsg]);
      onPlaySfx('ok');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      setErrorMsg(`${ui.errorPrefix} ${msg}`);
      onPlaySfx('bad');
    } finally {
      setIsLoading(false);
    }
  };

  // Triggered when user clicks "Ask AI" inside a lesson or quiz question
  const lastHandledNonce = useRef<number>(0);
  useEffect(() => {
    if (pendingPrompt && pendingPrompt.nonce !== lastHandledNonce.current) {
      lastHandledNonce.current = pendingPrompt.nonce;
      const targetLesson =
        pendingPrompt.lessonId !== null ? pendingPrompt.lessonId : 'all';
      setContextLessonId(targetLesson);
      setMode(pendingPrompt.mode);
      void sendToTutor(pendingPrompt.text, pendingPrompt.mode, targetLesson);
    }
  }, [pendingPrompt]);

  const handleClear = () => {
    setMessages([{ id: 'welcome', role: 'assistant', text: ui.welcomeMessage }]);
    setErrorMsg(null);
    onPlaySfx('click');
  };

  return (
    <div className="grid gap-5">
      {/* Header & Controls Card */}
      <div className="sticker-card p-6 grid gap-4">
        <div className="flex flex-wrap justify-between items-start gap-4">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#f7c6e4] text-[#c2207f] flex items-center justify-center shrink-0">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold m-0 text-[#2e1a28]">{ui.title}</h2>
              <p className="text-sm text-[#604868] m-0 mt-1">{ui.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClear}
            className="sticker-btn rounded-full bg-[#f8eef8] text-[#2e1a28] px-4 py-2 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>{ui.clearChat}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="grid gap-1.5">
            <label htmlFor="ai-lesson-ctx" className="text-xs font-extrabold text-[#604868]">
              {ui.lessonContextLabel}
            </label>
            <select
              id="ai-lesson-ctx"
              value={contextLessonId}
              onChange={(e) => {
                const v = e.target.value;
                setContextLessonId(v === 'all' ? 'all' : Number(v));
              }}
              className="rounded-full bg-[#f8eef8] border-2 border-[#907898] px-4 py-2.5 text-sm font-bold text-[#2e1a28] min-h-[44px]"
            >
              <option value="all">{ui.allLessonsOpt}</option>
              {LESSONS.map((l) => (
                <option key={l.id} value={l.id}>
                  {lessonsUi.unitLabel} {l.unit} — {lessonsUi.lessonLabel} {l.num}: {l[lang].title}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-1.5">
            <span className="text-xs font-extrabold text-[#604868]">{ui.modeLabel}</span>
            <div className="flex flex-wrap gap-1.5 p-1 bg-[#f8eef8] rounded-2xl">
              {(['chat', 'explain', 'solve', 'practice'] as TutorMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`flex-1 min-w-[110px] rounded-xl px-3 py-2 text-xs font-bold cursor-pointer transition-colors ${
                    mode === m
                      ? 'bg-[#c2207f] text-white'
                      : 'text-[#2e1a28] hover:bg-[#f2e8f2]'
                  }`}
                >
                  {ui.modes[m]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Starter Chips */}
        <div className="grid gap-2">
          <span className="text-xs font-extrabold text-[#604868] flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-[#c2207f]" />
            <span>{ui.starterChipsTitle}</span>
          </span>
          <div className="flex flex-wrap gap-2">
            {ui.starterChips.map((chip, idx) => (
              <button
                key={idx}
                type="button"
                disabled={isLoading}
                onClick={() => void sendToTutor(chip)}
                className="sticker-btn rounded-full bg-[#f8eef8] hover:bg-[#f7c6e4] text-[#2e1a28] px-3.5 py-1.5 text-xs font-bold cursor-pointer text-start"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chat Stream */}
      <div className="sticker-card-sky p-5 grid gap-4">
        <div className="grid gap-3 max-h-[460px] overflow-y-auto pe-1">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm whitespace-pre-wrap leading-relaxed ${
                    isUser
                      ? 'bg-[#c2207f] text-white'
                      : 'bg-[#f8eef8] text-[#2e1a28] border border-[#dcc8e0]'
                  }`}
                >
                  <div
                    className={`text-[11px] font-extrabold mb-1 ${
                      isUser ? 'text-[#f7c6e4]' : 'text-[#007ea8]'
                    }`}
                  >
                    {isUser ? ui.studentLabel : ui.tutorLabel}
                  </div>
                  <div>{msg.text}</div>
                </div>
              </div>
            );
          })}
          {isLoading && (
            <div className="flex justify-start">
              <div className="rounded-2xl px-4 py-3 text-sm bg-[#f8eef8] text-[#604868] font-bold">
                {ui.sendingBtn}
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {errorMsg && (
          <div className="rounded-xl bg-[#fee2e2] text-[#c53030] px-4 py-3 text-sm font-bold">
            {errorMsg}
          </div>
        )}

        {/* Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendToTutor(input);
          }}
          className="flex flex-wrap sm:flex-nowrap gap-2 items-center"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={ui.placeholder}
            disabled={isLoading}
            className="flex-1 min-w-[200px] rounded-full bg-[#f8eef8] border-2 border-[#907898] focus:border-[#c2207f] px-5 py-3 text-sm font-semibold text-[#2e1a28] min-h-[46px]"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="sticker-btn rounded-full bg-[#c2207f] text-white px-6 py-3 text-sm font-bold flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>{isLoading ? ui.sendingBtn : ui.sendBtn}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
