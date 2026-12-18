import React, { useEffect, useMemo, useState } from 'react';
import { Bot, BookOpen, CheckCircle2, Compass, GitBranch, Lightbulb } from 'lucide-react';
import type { Language, LessonProgressEntry, TutorMode } from '../types';
import { ACTIVITY_SCENARIOS, LESSONS } from '../data/curriculum';
import { UI_STRINGS } from '../data/i18n';
import { Lesson3DPreview } from './Lesson3DPreview';
import { MindMapPanel } from './MindMapPanel';

interface LessonWorkspaceProps {
  lang: Language;
  lessonId: number;
  lessonProgress: Record<number, LessonProgressEntry>;
  onSelectLesson: (id: number) => void;
  onMarkPart: (id: number, part: keyof LessonProgressEntry) => void;
  onReward: (stars: number, xp: number) => void;
  onPlaySfx: (type: 'ok' | 'bad' | 'win' | 'click') => void;
  onLaunchLessonGame: (lessonId: number) => void;
  onAskAi: (text: string, mode: TutorMode, lessonId: number) => void;
}

type LessonTab = 'explain' | 'summary' | 'mindmap' | 'practice';

export const LessonWorkspace: React.FC<LessonWorkspaceProps> = ({
  lang,
  lessonId,
  lessonProgress,
  onSelectLesson,
  onMarkPart,
  onReward,
  onPlaySfx,
  onLaunchLessonGame,
  onAskAi,
}) => {
  const ui = UI_STRINGS[lang].lessons;
  const lesson = LESSONS[lessonId] || LESSONS[0];
  const loc = lesson[lang];
  const prog = lessonProgress[lesson.id] || {
    read: false,
    explained: false,
    mindmap: false,
    activity: false,
    quiz: false,
  };

  const pct =
    (prog.explained ? 20 : 0) +
    (prog.read ? 20 : 0) +
    (prog.mindmap ? 20 : 0) +
    (prog.activity ? 20 : 0) +
    (prog.quiz ? 20 : 0);

  const [activeTab, setActiveTab] = useState<LessonTab>('explain');

  // Activity state
  const [htmlTitle, setHtmlTitle] = useState(ui.htmlDefaultTitle);
  const [htmlPara, setHtmlPara] = useState(ui.htmlDefaultPara);
  const [pwInput, setPwInput] = useState('');
  const [doneSteps, setDoneSteps] = useState<number[]>([]);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  useEffect(() => {
    setHtmlTitle(UI_STRINGS[lang].lessons.htmlDefaultTitle);
    setHtmlPara(UI_STRINGS[lang].lessons.htmlDefaultPara);
  }, [lang, lesson.id]);

  useEffect(() => {
    setDoneSteps([]);
    setQuizAnswers({});
    setPwInput('');
  }, [lesson.id]);

  const shuffledQuiz = useMemo(() => {
    return loc.quiz.map((qObj) => {
      const pairs = qObj.opts.map((text, idx) => ({ text, isCorrect: idx === qObj.ans }));
      for (let i = pairs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
      }
      return {
        q: qObj.q,
        exp: qObj.exp,
        opts: pairs.map((p) => p.text),
        ans: pairs.findIndex((p) => p.isCorrect),
      };
    });
  }, [lesson.id, lang]);

  const handleToggleStep = (idx: number, total: number) => {
    onPlaySfx('ok');
    setDoneSteps((prev) => {
      const next = prev.includes(idx) ? prev : [...prev, idx];
      if (next.length >= total) {
        onMarkPart(lesson.id, 'activity');
      }
      return next;
    });
  };

  const evaluatePassword = (val: string) => {
    setPwInput(val);
    let score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;
    if (score >= 3) {
      onMarkPart(lesson.id, 'activity');
      onPlaySfx('ok');
    }
    return score;
  };

  const pwScore = useMemo(() => {
    let score = 0;
    if (pwInput.length >= 8) score++;
    if (/[A-Z]/.test(pwInput) && /[a-z]/.test(pwInput)) score++;
    if (/[0-9]/.test(pwInput)) score++;
    if (/[^A-Za-z0-9]/.test(pwInput)) score++;
    return score;
  }, [pwInput]);

  const handleQuizClick = (qIdx: number, chosen: number, correct: number) => {
    if (quizAnswers[qIdx] !== undefined) return;
    const next = { ...quizAnswers, [qIdx]: chosen };
    setQuizAnswers(next);
    if (chosen === correct) {
      onPlaySfx('ok');
      onReward(1, 15);
    } else {
      onPlaySfx('bad');
    }
    if (Object.keys(next).length === shuffledQuiz.length) {
      onMarkPart(lesson.id, 'quiz');
    }
  };

  const scenarioData = ACTIVITY_SCENARIOS[lang][lesson.activityType] || ACTIVITY_SCENARIOS[lang].networkBuilder;

  return (
    <div className="grid gap-6">
      {/* Lesson Selector & Progress Bar */}
      <div className="sticker-card p-5">
        <div className="flex flex-wrap gap-4 items-end">
          <div className="grid gap-1.5 flex-1 min-w-[240px]">
            <label htmlFor="lesson-select" className="text-xs font-extrabold text-[#604868]">
              {ui.chooseLabel}
            </label>
            <select
              id="lesson-select"
              value={lesson.id}
              onChange={(e) => onSelectLesson(Number(e.target.value))}
              className="rounded-full bg-[#f8eef8] border-2 border-[#907898] px-4 py-2.5 text-sm font-bold text-[#2e1a28] min-h-[44px]"
            >
              {LESSONS.map((l) => (
                <option key={l.id} value={l.id}>
                  {ui.unitLabel} {l.unit} — {ui.lessonLabel} {l.num}: {l[lang].title}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1 min-w-[210px]">
            <div className="flex justify-between text-xs font-extrabold mb-1.5 text-[#2e1a28]">
              <span>{ui.completionLabel}</span>
              <span className="tabular-nums">{pct}%</span>
            </div>
            <div className="bg-[#f2e8f2] rounded-full h-3.5 overflow-hidden w-full">
              <div
                className="bg-[#007ea8] h-full rounded-full transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectLesson((lesson.id + 1) % LESSONS.length)}
            className="sticker-btn rounded-full bg-[#c2207f] text-white px-5 py-2.5 text-sm font-bold cursor-pointer"
          >
            {ui.nextLessonBtn}
          </button>
        </div>
      </div>

      {/* Hero Card + 3D Model */}
      <div className="sticker-card p-6 grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6 items-center">
        <div>
          <span className="text-xs font-extrabold text-[#7c52aa]">
            {loc.unitTitle} · {ui.lessonLabel} {lesson.num}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black mt-1 mb-3 text-[#2e1a28]">{loc.title}</h2>
          <div className="flex gap-4 items-center bg-[#f8eef8] rounded-2xl p-4">
            <svg className="w-16 h-16 shrink-0 avatar-bob" viewBox="0 0 64 64" aria-hidden="true">
              <circle cx="32" cy="32" r="28" fill="#f7c6e4" />
              <rect x="18" y="20" width="28" height="22" rx="8" fill="#ffffff" />
              <circle cx="27" cy="30" r="3.5" fill="#2e1a28" />
              <circle cx="37" cy="30" r="3.5" fill="#2e1a28" />
              <path d="M25 37 Q32 42 39 37" stroke="#c2207f" strokeWidth="3" fill="none" strokeLinecap="round" />
            </svg>
            <div>
              <strong className="text-sm text-[#c2207f]">{loc.heroHost}</strong>
              <p className="m-0 mt-1 text-sm text-[#2e1a28]">{loc.intro}</p>
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-base font-extrabold m-0 mb-2 text-[#2e1a28]">{ui.objectivesTitle}</h3>
            <ul className="m-0 ps-5 grid gap-1 text-sm text-[#2e1a28] list-disc">
              {loc.objectives.map((o, i) => (
                <li key={i}>{o}</li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <Lesson3DPreview modelType={lesson.modelType} ariaLabel={loc.title} />
          <p className="text-center text-xs text-[#604868] mt-2 mb-0 font-semibold">{ui.drag3dHint}</p>
        </div>
      </div>

      {/* Lesson Workspace Tabs */}
      <div className="flex flex-wrap gap-2 bg-white rounded-2xl p-2 border border-[#dcc8e0]">
        {(
          [
            { id: 'explain', label: ui.tabs.explain, icon: BookOpen },
            { id: 'summary', label: ui.tabs.summary, icon: Lightbulb },
            { id: 'mindmap', label: ui.tabs.mindmap, icon: GitBranch },
            { id: 'practice', label: ui.tabs.practice, icon: Compass },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                onPlaySfx('click');
              }}
              className={`sticker-btn flex-1 min-w-[160px] rounded-xl px-4 py-2.5 text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer ${
                active
                  ? 'bg-[#c2207f] text-white'
                  : 'bg-[#f8eef8] text-[#2e1a28] hover:bg-[#f2e8f2]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: DETAILED LESSON EXPLANATION */}
      {activeTab === 'explain' && (
        <div className="grid gap-5">
          <div className="sticker-card-sky p-6 grid gap-5">
            <div className="flex flex-wrap justify-between items-center gap-3">
              <div>
                <span className="text-xs font-extrabold text-[#007ea8]">{ui.detailedBadge}</span>
                <h3 className="text-xl font-black m-0 mt-0.5 text-[#2e1a28]">
                  {ui.detailedHeader}: {loc.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onAskAi(
                      lang === 'ar'
                        ? `اشرح لي درس "${loc.title}" بالتفصيل وبأمثلة مبسطة للصف السادس.`
                        : `Please explain the lesson "${loc.title}" in detail with simple Grade 6 examples.`,
                      'explain',
                      lesson.id,
                    )
                  }
                  className="sticker-btn rounded-full bg-[#7c52aa] text-white px-4 py-2 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Bot className="w-4 h-4" />
                  <span>{ui.askAiAboutLesson}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onMarkPart(lesson.id, 'explained');
                    onPlaySfx('ok');
                  }}
                  className={`sticker-btn rounded-full px-4 py-2 text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                    prog.explained
                      ? 'bg-[#dcfce7] text-[#15803d]'
                      : 'bg-[#c2207f] text-white'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{prog.explained ? ui.detailedDoneBtn : ui.detailedCompleteBtn}</span>
                </button>
              </div>
            </div>

            {/* Core Concept Deep-Dive */}
            <div className="bg-[#f8eef8] rounded-2xl p-5">
              <h4 className="text-base font-extrabold text-[#c2207f] m-0 mb-2">
                {loc.detailedExplanation.coreTitle}
              </h4>
              <p className="m-0 text-sm sm:text-base text-[#2e1a28] leading-relaxed">
                {loc.detailedExplanation.coreBody}
              </p>
            </div>

            {/* Step-by-Step Breakdown */}
            <div className="grid gap-3">
              <h4 className="text-base font-extrabold text-[#2e1a28] m-0">
                {loc.detailedExplanation.stepsTitle}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {loc.detailedExplanation.steps.map((st, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl p-4 border border-[#dcc8e0] grid gap-1.5 content-start"
                  >
                    <strong className="text-sm font-extrabold text-[#007ea8]">{st.title}</strong>
                    <p className="m-0 text-sm text-[#2e1a28] leading-relaxed">{st.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Structured Comparison Table */}
            <div className="grid gap-2">
              <h4 className="text-base font-extrabold text-[#2e1a28] m-0">
                {loc.detailedExplanation.comparisonTitle}
              </h4>
              <div className="overflow-x-auto rounded-2xl border border-[#dcc8e0]">
                <table className="w-full text-sm text-start border-collapse bg-white">
                  <thead>
                    <tr className="bg-[#f8eef8] text-[#2e1a28]">
                      {loc.detailedExplanation.comparisonHeaders.map((h, i) => (
                        <th key={i} className="px-4 py-3 font-extrabold text-start border-b border-[#dcc8e0]">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {loc.detailedExplanation.comparisonRows.map((row, rIdx) => (
                      <tr key={rIdx} className="border-b border-[#f2e8f2] last:border-b-0">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 ${cIdx === 0 ? 'font-bold text-[#c2207f]' : 'text-[#2e1a28]'}`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Exam & Study Tip */}
            <div className="rounded-2xl bg-[#ffedd5] text-[#9a3412] p-4 grid gap-1">
              <strong className="text-sm font-extrabold">{loc.detailedExplanation.examTipTitle}</strong>
              <p className="m-0 text-sm font-semibold">{loc.detailedExplanation.examTip}</p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SUMMARY, EXAMPLES & KEY TERMS */}
      {activeTab === 'summary' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="sticker-card-sky p-6 grid gap-4 content-start">
            <div className="flex flex-wrap justify-between items-center gap-2">
              <h3 className="text-lg font-extrabold m-0 text-[#2e1a28]">{ui.summaryTitle}</h3>
              <button
                type="button"
                onClick={() => {
                  onMarkPart(lesson.id, 'read');
                  onPlaySfx('ok');
                }}
                className={`sticker-btn rounded-full px-4 py-1.5 text-xs font-bold cursor-pointer ${
                  prog.read ? 'bg-[#dcfce7] text-[#15803d]' : 'bg-[#c2207f] text-white'
                }`}
              >
                {prog.read ? ui.summaryDoneBtn : ui.summaryCompleteBtn}
              </button>
            </div>
            <p className="m-0 text-sm sm:text-base text-[#2e1a28] leading-relaxed">{loc.summary}</p>
            <div>
              <h4 className="text-base font-extrabold mt-2 mb-2 text-[#2e1a28]">{ui.examplesTitle}</h4>
              <ul className="m-0 ps-5 grid gap-2 text-sm list-disc">
                {loc.examples.map((ex, i) => (
                  <li key={i} className="text-[#2e1a28]">
                    {ex.text}{' '}
                    <span
                      className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded-full ms-1 ${
                        ex.enriched
                          ? 'bg-[#ffedd5] text-[#b45309]'
                          : 'bg-[#f7c6e4] text-[#2e1a28]'
                      }`}
                    >
                      {ex.enriched ? ui.badgeEnriched : ui.badgeCurriculum}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="sticker-card-grape p-6 grid gap-3 content-start">
            <h3 className="text-lg font-extrabold m-0 text-[#2e1a28]">{ui.termsTitle}</h3>
            {loc.terms.map((t, i) => (
              <div key={i} className="bg-[#f8eef8] rounded-xl p-4">
                <strong className="text-sm font-extrabold text-[#c2207f]">{t.term}</strong>
                <p className="m-0 mt-1 text-sm text-[#2e1a28]">{t.def}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: INTERACTIVE MIND MAP */}
      {activeTab === 'mindmap' && (
        <MindMapPanel
          lang={lang}
          lesson={lesson}
          onMarkExplored={() => onMarkPart(lesson.id, 'mindmap')}
          onPlaySfx={onPlaySfx}
        />
      )}

      {/* TAB 4: INTERACTIVE ACTIVITY & QUICK QUIZ */}
      {activeTab === 'practice' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Interactive Discovery Activity */}
          <div className="sticker-card-sky p-6 grid gap-4 content-start">
            <h3 className="text-lg font-extrabold m-0 text-[#2e1a28]">{ui.activityTitle}</h3>

            {lesson.activityType === 'htmlSandbox' ? (
              <div className="grid gap-3">
                <p className="m-0 text-sm text-[#2e1a28]">{ui.htmlSandboxPrompt}</p>
                <div className="grid gap-1">
                  <label htmlFor="html-title-in" className="text-xs font-extrabold text-[#604868]">
                    {ui.htmlTitleLabel}
                  </label>
                  <input
                    id="html-title-in"
                    value={htmlTitle}
                    onChange={(e) => {
                      setHtmlTitle(e.target.value);
                      onMarkPart(lesson.id, 'activity');
                    }}
                    className="rounded-full bg-[#f8eef8] border-2 border-[#907898] px-4 py-2 text-sm font-semibold text-[#2e1a28]"
                  />
                </div>
                <div className="grid gap-1">
                  <label htmlFor="html-para-in" className="text-xs font-extrabold text-[#604868]">
                    {ui.htmlParaLabel}
                  </label>
                  <input
                    id="html-para-in"
                    value={htmlPara}
                    onChange={(e) => {
                      setHtmlPara(e.target.value);
                      onMarkPart(lesson.id, 'activity');
                    }}
                    className="rounded-full bg-[#f8eef8] border-2 border-[#907898] px-4 py-2 text-sm font-semibold text-[#2e1a28]"
                  />
                </div>
                <div className="bg-[#f8eef8] rounded-xl p-4 border border-[#dcc8e0]">
                  <div className="font-mono-code text-xs text-[#604868] mb-2" dir="ltr">
                    &lt;h1&gt;{htmlTitle}&lt;/h1&gt; &lt;p&gt;{htmlPara}&lt;/p&gt;
                  </div>
                  <h4 className="m-0 text-lg font-black text-[#c2207f]">{htmlTitle}</h4>
                  <p className="m-0 mt-1 text-sm text-[#2e1a28]">{htmlPara}</p>
                </div>
              </div>
            ) : lesson.activityType === 'passwordLab' ? (
              <div className="grid gap-3">
                <p className="m-0 text-sm text-[#2e1a28]">{ui.pwPrompt}</p>
                <label htmlFor="pw-lab-in" className="text-xs font-extrabold text-[#604868]">
                  {ui.pwLabel}
                </label>
                <input
                  id="pw-lab-in"
                  value={pwInput}
                  onChange={(e) => evaluatePassword(e.target.value)}
                  placeholder={ui.pwPlaceholder}
                  className="rounded-full bg-[#f8eef8] border-2 border-[#907898] px-4 py-2.5 text-sm font-semibold text-[#2e1a28]"
                />
                {pwInput.length > 0 && (
                  <div
                    className={`rounded-xl px-4 py-3 text-sm font-bold ${
                      pwScore >= 3 ? 'bg-[#dcfce7] text-[#15803d]' : 'bg-[#fee2e2] text-[#c53030]'
                    }`}
                  >
                    {ui.pwLevels[pwScore]} {ui.pwRuleNote}
                  </div>
                )}
              </div>
            ) : (
              <div className="grid gap-3">
                <p className="m-0 text-sm font-bold text-[#2e1a28]">{scenarioData.prompt}</p>
                <div className="grid gap-2">
                  {scenarioData.steps.map((st, idx) => {
                    const isDone = doneSteps.includes(idx);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleToggleStep(idx, scenarioData.steps.length)}
                        className={`sticker-btn w-full text-start rounded-xl px-4 py-3 text-sm font-bold cursor-pointer ${
                          isDone ? 'bg-[#dcfce7] text-[#15803d]' : 'bg-[#f8eef8] text-[#2e1a28]'
                        }`}
                      >
                        {idx + 1}. {st}
                      </button>
                    );
                  })}
                </div>
                {doneSteps.length >= scenarioData.steps.length && (
                  <div className="rounded-xl px-4 py-3 bg-[#dcfce7] text-[#15803d] text-sm font-bold">
                    {ui.activityDoneMsg}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Quick Lesson Quiz */}
          <div className="sticker-card p-6 grid gap-4 content-start">
            <div className="flex flex-wrap justify-between items-center gap-2">
              <h3 className="text-lg font-extrabold m-0 text-[#2e1a28]">{ui.quizTitle}</h3>
              <button
                type="button"
                onClick={() => onLaunchLessonGame(lesson.id)}
                className="sticker-btn rounded-full bg-[#7c52aa] text-white px-4 py-1.5 text-xs font-bold cursor-pointer"
              >
                {ui.playLessonGameBtn}
              </button>
            </div>

            <div className="grid gap-4">
              {shuffledQuiz.map((qObj, qIdx) => {
                const chosen = quizAnswers[qIdx];
                const answered = chosen !== undefined;
                return (
                  <div key={qIdx} className="bg-[#f8eef8] rounded-2xl p-4 grid gap-2.5">
                    <p className="m-0 text-sm font-extrabold text-[#2e1a28]">
                      {qIdx + 1}. {qObj.q}
                    </p>
                    <div className="grid gap-1.5">
                      {qObj.opts.map((opt, oIdx) => {
                        let cls = 'bg-white text-[#2e1a28]';
                        if (answered) {
                          if (oIdx === qObj.ans) cls = 'bg-[#dcfce7] text-[#15803d]';
                          else if (oIdx === chosen) cls = 'bg-[#fee2e2] text-[#c53030]';
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={answered}
                            onClick={() => handleQuizClick(qIdx, oIdx, qObj.ans)}
                            className={`sticker-btn w-full text-start rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-bold cursor-pointer border border-[#dcc8e0] ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <div
                        className={`rounded-xl px-3.5 py-2.5 text-xs font-bold ${
                          chosen === qObj.ans
                            ? 'bg-[#dcfce7] text-[#15803d]'
                            : 'bg-[#fee2e2] text-[#c53030]'
                        }`}
                      >
                        {chosen === qObj.ans ? ui.quizCorrect : ui.quizWrong} {qObj.exp}
                      </div>
                    )}
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          onAskAi(
                            lang === 'ar'
                              ? `ساعدني في فهم وحل هذا السؤال من درس "${loc.title}":\n${qObj.q}\nالخيارات: ${qObj.opts.join(' / ')}`
                              : `Help me understand and solve this question from "${loc.title}":\n${qObj.q}\nOptions: ${qObj.opts.join(' / ')}`,
                            'solve',
                            lesson.id,
                          )
                        }
                        className="text-xs font-extrabold text-[#7c52aa] hover:underline flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0"
                      >
                        <Bot className="w-3.5 h-3.5" />
                        <span>{ui.quizAskAiBtn}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
