import { useEffect, useState } from 'react';
import { BookOpen, Bot, Gamepad2, Globe, Languages, Volume2, VolumeX } from 'lucide-react';
import type { AppState, AppView, Language, LessonProgressEntry, TutorMode } from './types';
import { LESSONS } from './data/curriculum';
import { UI_STRINGS } from './data/i18n';
import { playSfx } from './utils/audio';
import { World3DView } from './components/World3DView';
import { LessonWorkspace } from './components/LessonWorkspace';
import { GamesCenterView } from './components/GamesCenterView';
import { AiTutorView } from './components/AiTutorView';

const STORAGE_KEY = 'ict3d_academy_bilingual_v1';

const DEFAULT_STATE: AppState = {
  lang: 'ar',
  stars: 0,
  xp: 0,
  soundEnabled: true,
  currentView: 'world',
  currentLessonId: 0,
  lessonProgress: {},
};

function loadSavedState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      lang: parsed.lang === 'en' ? 'en' : 'ar',
      lessonProgress: parsed.lessonProgress ?? {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadSavedState());
  const [resetArmed, setResetArmed] = useState(false);

  const [pendingGameReq, setPendingGameReq] = useState<{
    gameId: number;
    lessonId?: number;
    nonce: number;
  } | null>(null);

  const [pendingAiPrompt, setPendingAiPrompt] = useState<{
    text: string;
    mode: TutorMode;
    lessonId: number | null;
    nonce: number;
  } | null>(null);

  const lang = state.lang;
  const ui = UI_STRINGS[lang];

  // Sync HTML lang, dir, and title
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = ui.pageTitle;
  }, [lang, ui.pageTitle]);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const handlePlaySfx = (type: 'ok' | 'bad' | 'win' | 'click') => {
    playSfx(type, state.soundEnabled);
  };

  const handleReward = (stars: number, xp: number) => {
    setState((prev) => ({
      ...prev,
      stars: prev.stars + stars,
      xp: prev.xp + xp,
    }));
  };

  const handleMarkPart = (lessonId: number, part: keyof LessonProgressEntry) => {
    setState((prev) => {
      const existing = prev.lessonProgress[lessonId] || {
        read: false,
        explained: false,
        mindmap: false,
        activity: false,
        quiz: false,
      };
      const alreadyDone = existing[part];
      const nextEntry = { ...existing, [part]: true };
      return {
        ...prev,
        stars: alreadyDone ? prev.stars : prev.stars + 1,
        xp: alreadyDone ? prev.xp : prev.xp + 25,
        lessonProgress: {
          ...prev.lessonProgress,
          [lessonId]: nextEntry,
        },
      };
    });
  };

  const getLessonCompletion = (id: number) => {
    const p = state.lessonProgress[id];
    if (!p) return 0;
    return (
      (p.explained ? 20 : 0) +
      (p.read ? 20 : 0) +
      (p.mindmap ? 20 : 0) +
      (p.activity ? 20 : 0) +
      (p.quiz ? 20 : 0)
    );
  };

  const completedLessonsCount = LESSONS.filter((l) => getLessonCompletion(l.id) === 100).length;

  const rankLabel =
    state.xp >= 500
      ? ui.ranks.cyberLeader
      : state.xp >= 250
        ? ui.ranks.cloudEngineer
        : state.xp >= 100
          ? ui.ranks.networkHero
          : ui.ranks.explorer;

  const switchView = (view: AppView) => {
    handlePlaySfx('click');
    setState((prev) => ({ ...prev, currentView: view }));
  };

  const switchLanguage = (nextLang: Language) => {
    if (nextLang === state.lang) return;
    handlePlaySfx('click');
    setState((prev) => ({ ...prev, lang: nextLang }));
  };

  const handleReset = () => {
    if (!resetArmed) {
      setResetArmed(true);
      setTimeout(() => setResetArmed(false), 3500);
      return;
    }
    setResetArmed(false);
    handlePlaySfx('click');
    setState((prev) => ({
      ...DEFAULT_STATE,
      lang: prev.lang,
    }));
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-4 pb-16 grid gap-5">
      {/* Header & Student HUD */}
      <header
        className="bg-white rounded-3xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 border border-[#dcc8e0]"
        style={{ boxShadow: 'var(--shadow-pink)' }}
      >
        <div>
          <h1 className="m-0 font-black text-2xl sm:text-3xl leading-tight text-[#2e1a28]">
            {ui.brandTitleStart}
            <em className="not-italic text-[#c2207f]">{ui.brandTitleEm}</em>
            {ui.brandTitleEnd}
          </h1>
          <p className="mt-1 mb-0 text-sm text-[#604868]">{ui.brandSub}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#f7c6e4] text-[#2e1a28] px-3.5 py-1.5 text-sm font-extrabold tabular-nums">
            ★ {state.stars} {ui.starUnit}
          </span>
          <span className="rounded-full bg-[#f8eef8] text-[#2e1a28] px-3.5 py-1.5 text-sm font-extrabold tabular-nums">
            {state.xp} XP
          </span>
          <span className="rounded-full bg-[#f8eef8] text-[#2e1a28] px-3.5 py-1.5 text-sm font-extrabold tabular-nums">
            {completedLessonsCount} / 12 {ui.lessonUnit}
          </span>

          <button
            type="button"
            onClick={() => {
              setState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
              if (!state.soundEnabled) playSfx('click', true);
            }}
            className="sticker-btn rounded-full bg-[#f8eef8] text-[#2e1a28] px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            {state.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span>{state.soundEnabled ? ui.soundOn : ui.soundOff}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className={`sticker-btn rounded-full px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
              resetArmed ? 'bg-[#c53030] text-white' : 'bg-[#f8eef8] text-[#2e1a28]'
            }`}
          >
            {resetArmed ? ui.confirmReset : ui.reset}
          </button>
        </div>
      </header>

      {/* Main Navigation + Bilingual Switcher */}
      <nav
        className="bg-white rounded-3xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 border border-[#dcc8e0]"
        style={{ boxShadow: 'var(--shadow-grape)' }}
      >
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => switchView('world')}
            className={`sticker-btn rounded-full px-4 py-2 text-sm font-extrabold flex items-center gap-2 cursor-pointer whitespace-nowrap ${
              state.currentView === 'world'
                ? 'bg-[#c2207f] text-white'
                : 'bg-[#f8eef8] text-[#2e1a28]'
            }`}
          >
            <Globe className="w-4 h-4 shrink-0" />
            <span>{ui.navWorld}</span>
          </button>
          <button
            type="button"
            onClick={() => switchView('lessons')}
            className={`sticker-btn rounded-full px-4 py-2 text-sm font-extrabold flex items-center gap-2 cursor-pointer whitespace-nowrap ${
              state.currentView === 'lessons'
                ? 'bg-[#c2207f] text-white'
                : 'bg-[#f8eef8] text-[#2e1a28]'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>{ui.navLessons}</span>
          </button>
          <button
            type="button"
            onClick={() => switchView('games')}
            className={`sticker-btn rounded-full px-4 py-2 text-sm font-extrabold flex items-center gap-2 cursor-pointer whitespace-nowrap ${
              state.currentView === 'games'
                ? 'bg-[#c2207f] text-white'
                : 'bg-[#f8eef8] text-[#2e1a28]'
            }`}
          >
            <Gamepad2 className="w-4 h-4 shrink-0" />
            <span>{ui.navGames}</span>
          </button>
          <button
            type="button"
            onClick={() => switchView('ai')}
            className={`sticker-btn rounded-full px-4 py-2 text-sm font-extrabold flex items-center gap-2 cursor-pointer whitespace-nowrap ${
              state.currentView === 'ai'
                ? 'bg-[#7c52aa] text-white'
                : 'bg-[#f8eef8] text-[#7c52aa]'
            }`}
          >
            <Bot className="w-4 h-4 shrink-0" />
            <span>{ui.navAi}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Language Toggle */}
          <div
            className="flex items-center gap-1 bg-[#f8eef8] p-1 rounded-full border border-[#dcc8e0]"
            role="group"
            aria-label="Language Switcher"
          >
            <Languages className="w-4 h-4 text-[#7c52aa] ms-2 me-1 shrink-0" />
            <button
              type="button"
              onClick={() => switchLanguage('ar')}
              className={`rounded-full px-3 py-1 text-xs font-extrabold cursor-pointer transition-colors ${
                lang === 'ar' ? 'bg-[#c2207f] text-white' : 'text-[#2e1a28] hover:bg-[#f2e8f2]'
              }`}
            >
              العربية
            </button>
            <button
              type="button"
              onClick={() => switchLanguage('en')}
              className={`rounded-full px-3 py-1 text-xs font-extrabold cursor-pointer transition-colors ${
                lang === 'en' ? 'bg-[#c2207f] text-white' : 'text-[#2e1a28] hover:bg-[#f2e8f2]'
              }`}
            >
              English
            </button>
          </div>

          <span className="text-xs font-extrabold text-[#7c52aa] border-2 border-[#7c52aa] rounded-full px-3 py-1 bg-[#f8eef8]">
            {ui.levelPrefix} {rankLabel}
          </span>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        {state.currentView === 'world' && (
          <World3DView
            lang={lang}
            lessonProgress={state.lessonProgress}
            onOpenLesson={(lessonId) => {
              handlePlaySfx('click');
              setState((prev) => ({
                ...prev,
                currentLessonId: lessonId,
                currentView: 'lessons',
              }));
            }}
            onOpenGames={() => switchView('games')}
            onReward={handleReward}
            onPlaySfx={handlePlaySfx}
          />
        )}

        {state.currentView === 'lessons' && (
          <LessonWorkspace
            lang={lang}
            lessonId={state.currentLessonId}
            lessonProgress={state.lessonProgress}
            onSelectLesson={(id) => {
              handlePlaySfx('click');
              setState((prev) => ({ ...prev, currentLessonId: id }));
            }}
            onMarkPart={handleMarkPart}
            onReward={handleReward}
            onPlaySfx={handlePlaySfx}
            onLaunchLessonGame={(lessonId) => {
              setPendingGameReq({ gameId: 23, lessonId, nonce: Date.now() });
              switchView('games');
            }}
            onAskAi={(text, mode, lessonId) => {
              setPendingAiPrompt({ text, mode, lessonId, nonce: Date.now() });
              switchView('ai');
            }}
          />
        )}

        {state.currentView === 'games' && (
          <GamesCenterView
            lang={lang}
            initialGameRequest={pendingGameReq}
            onReward={handleReward}
            onPlaySfx={handlePlaySfx}
          />
        )}

        {state.currentView === 'ai' && (
          <AiTutorView
            lang={lang}
            selectedLessonId={state.currentLessonId}
            pendingPrompt={pendingAiPrompt}
            onPlaySfx={handlePlaySfx}
          />
        )}
      </main>

      <footer className="text-center text-xs text-[#604868] py-4 grid gap-1.5">
        <p className="m-0">{ui.footerNote}</p>
        <p className="m-0 font-bold text-[#2e1a28]">{ui.copyrightNotice}</p>
      </footer>
    </div>
  );
}
