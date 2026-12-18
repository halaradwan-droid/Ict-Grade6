import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { Language } from '../types';
import { LESSONS } from '../data/curriculum';
import { GAME_STRINGS, GAMES_CATALOG, type GameCategory } from '../data/games';
import { UI_STRINGS } from '../data/i18n';

interface GamesCenterViewProps {
  lang: Language;
  initialGameRequest?: { gameId: number; lessonId?: number; nonce: number } | null;
  onReward: (stars: number, xp: number) => void;
  onPlaySfx: (type: 'ok' | 'bad' | 'win' | 'click') => void;
}

interface PoolQuestion {
  q: string;
  opts: string[];
  ans: number;
  exp: string;
  lessonTitle: string;
}

function shuffleOpts(opts: string[], ansIdx: number) {
  const pairs = opts.map((text, idx) => ({ text, ok: idx === ansIdx }));
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  return {
    opts: pairs.map((p) => p.text),
    ans: pairs.findIndex((p) => p.ok),
  };
}

export const GamesCenterView: React.FC<GamesCenterViewProps> = ({
  lang,
  initialGameRequest,
  onReward,
  onPlaySfx,
}) => {
  const ui = UI_STRINGS[lang].games;
  const gText = GAME_STRINGS[lang];

  const [catFilter, setCatFilter] = useState<'all' | GameCategory>('all');
  const [diff, setDiff] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [activeGameId, setActiveGameId] = useState<number | null>(null);
  const [lessonFilterId, setLessonFilterId] = useState<number | undefined>(undefined);
  const [roundNonce, setRoundNonce] = useState(0);

  // Runtime state for active game
  const [score, setScore] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'bad' | 'info'; text: string } | null>(null);

  // Specific mechanics state
  const [hiddenOpts, setHiddenOpts] = useState<number[]>([]);
  const [boardPos, setBoardPos] = useState(1);
  const [wheelAngle, setWheelAngle] = useState(0);
  const [wheelPts, setWheelPts] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [teamScores, setTeamScores] = useState<[number, number]>([0, 0]);
  const [teamTurn, setTeamTurn] = useState(0);

  const [memCards, setMemCards] = useState<Array<{ id: number; text: string }>>([]);
  const [memFlipped, setMemFlipped] = useState<number[]>([]);
  const [memMatched, setMemMatched] = useState<number[]>([]);

  const [diffsFound, setDiffsFound] = useState<number[]>([]);
  const [escapeStage, setEscapeStage] = useState(0);
  const [treasureGrid, setTreasureGrid] = useState<string[]>([]);
  const [dugTiles, setDugTiles] = useState<number[]>([]);
  const [clueStep, setClueStep] = useState(1);

  const [cw1, setCw1] = useState('');
  const [cw2, setCw2] = useState('');
  const [wsFound, setWsFound] = useState<string[]>([]);

  const [pairSelectedLeft, setPairSelectedLeft] = useState<string | null>(null);
  const [pairDone, setPairDone] = useState<string[]>([]);
  const [ddPlaced, setDdPlaced] = useState<{ future?: string; security?: string }>({});
  const [orderSteps, setOrderSteps] = useState<string[]>([]);
  const [lockStage, setLockStage] = useState(0);
  const [starCount, setStarCount] = useState(0);

  const timerRef = useRef<number | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const pool: PoolQuestion[] = useMemo(() => {
    const src = typeof lessonFilterId === 'number' ? [LESSONS[lessonFilterId]] : LESSONS;
    const list: PoolQuestion[] = [];
    src.forEach((l) => {
      const loc = l[lang];
      loc.quiz.forEach((q) => {
        list.push({ ...q, lessonTitle: loc.title });
      });
    });
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }, [lang, lessonFilterId, roundNonce]);

  const startGame = (gameId: number, filterLesson?: number) => {
    if (timerRef.current) clearInterval(timerRef.current);
    onPlaySfx('click');
    setActiveGameId(gameId);
    setLessonFilterId(filterLesson);
    setRoundNonce((n) => n + 1);

    setScore(0);
    setQIdx(0);
    setStreak(0);
    setFeedback(null);
    setHiddenOpts([]);
    setBoardPos(1);
    setWheelPts(null);
    setTeamScores([0, 0]);
    setTeamTurn(0);
    setDiffsFound([]);
    setEscapeStage(0);
    setClueStep(1);
    setCw1('');
    setCw2('');
    setWsFound([]);
    setPairSelectedLeft(null);
    setPairDone([]);
    setDdPlaced({});
    setLockStage(0);
    setStarCount(0);

    const gStr = GAME_STRINGS[lang];
    setMemCards([...gStr.memoryPairs].sort(() => Math.random() - 0.5));
    setMemFlipped([]);
    setMemMatched([]);

    const tGrid = Array(12)
      .fill(0)
      .map((_, i) => (i < 4 ? '💎' : '❓'))
      .sort(() => Math.random() - 0.5);
    setTreasureGrid(tGrid);
    setDugTiles([]);
    setOrderSteps([...gStr.orderInitialSteps]);

    if (gameId === 3 || gameId === 5) {
      const base = gameId === 5 ? 60 : 14;
      const secs = diff === 'hard' ? Math.max(8, base - 4) : diff === 'easy' ? base + 6 : base;
      setTimeLeft(secs);
    }

    setTimeout(() => {
      stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  };

  // Re-sync language-dependent cards when toggling language mid-game
  useEffect(() => {
    if (activeGameId === null) return;
    setMemCards([...GAME_STRINGS[lang].memoryPairs].sort(() => Math.random() - 0.5));
    setMemFlipped([]);
    setMemMatched([]);
    setOrderSteps([...GAME_STRINGS[lang].orderInitialSteps]);
    setPairSelectedLeft(null);
    setPairDone([]);
    setWsFound([]);
  }, [lang]);

  // Triggered from Lesson "Play Lesson Game" button
  const lastReqNonce = useRef<number>(0);
  useEffect(() => {
    if (initialGameRequest && initialGameRequest.nonce !== lastReqNonce.current) {
      lastReqNonce.current = initialGameRequest.nonce;
      startGame(initialGameRequest.gameId, initialGameRequest.lessonId);
    }
  }, [initialGameRequest]);

  // Blitz timer
  useEffect(() => {
    if (activeGameId !== 3 && activeGameId !== 5) return;
    if (timeLeft <= 0) return;
    timerRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          onPlaySfx('win');
          onReward(2, Math.min(80, score));
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [activeGameId, timeLeft > 0]);

  const currentQuestion = pool[qIdx % Math.max(pool.length, 1)];
  const currentShuffled = useMemo(() => {
    if (!currentQuestion) return { opts: [], ans: 0 };
    return shuffleOpts(currentQuestion.opts, currentQuestion.ans);
  }, [currentQuestion, qIdx, roundNonce]);

  const visibleCatalog =
    catFilter === 'all' ? GAMES_CATALOG : GAMES_CATALOG.filter((g) => g.cat === catFilter);

  const handleSimpleAdvance = (
    chosen: number,
    correct: number,
    exp: string,
    pts: number,
    after?: () => void,
  ) => {
    if (chosen === correct) {
      onPlaySfx('ok');
      setScore((s) => s + pts);
      onReward(1, pts);
      setFeedback({ kind: 'ok', text: `${ui.correctBanner} +${pts} — ${exp}` });
    } else {
      onPlaySfx('bad');
      setFeedback({ kind: 'bad', text: `${ui.wrongBanner} ${exp}` });
    }
    setHiddenOpts([]);
    setQIdx((i) => i + 1);
    if (after) after();
  };

  const renderGameBody = () => {
    if (activeGameId === null) return null;

    // 0: Millionaire
    if (activeGameId === 0) {
      const prizes = ['100', '500', '1,000', '5,000', '25,000', '100,000', '500,000', '1,000,000'];
      if (qIdx >= prizes.length) {
        return <div className="rounded-2xl bg-[#dcfce7] text-[#15803d] p-4 font-bold">{gText.millionaireWin}</div>;
      }
      return (
        <div className="grid gap-3">
          <div className="flex flex-wrap gap-1.5">
            {prizes.map((p, i) => (
              <span
                key={p}
                className={`text-xs font-extrabold px-2.5 py-1 rounded-full tabular-nums ${
                  i === qIdx ? 'bg-[#c2207f] text-white' : 'bg-[#f8eef8] text-[#7c52aa]'
                }`}
              >
                {p}
              </span>
            ))}
          </div>
          <p className="font-extrabold text-base m-0">{currentQuestion.q}</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                const wrong = currentShuffled.opts
                  .map((_, i) => i)
                  .filter((i) => i !== currentShuffled.ans)
                  .slice(0, 2);
                setHiddenOpts(wrong);
              }}
              className="sticker-btn rounded-full bg-[#007ea8] text-white px-4 py-1.5 text-xs font-bold cursor-pointer"
            >
              {gText.lifeline5050}
            </button>
            <button
              type="button"
              onClick={() =>
                setFeedback({ kind: 'info', text: `${gText.robotHintPrefix} ${currentQuestion.exp}` })
              }
              className="sticker-btn rounded-full bg-[#7c52aa] text-white px-4 py-1.5 text-xs font-bold cursor-pointer"
            >
              {gText.lifelineRobot}
            </button>
          </div>
          <div className="grid gap-2">
            {currentShuffled.opts.map((o, i) =>
              hiddenOpts.includes(i) ? null : (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    if (qIdx + 1 === prizes.length && i === currentShuffled.ans) {
                      onPlaySfx('win');
                      onReward(5, 100);
                    }
                    handleSimpleAdvance(i, currentShuffled.ans, currentQuestion.exp, 20);
                  }}
                  className="sticker-btn w-full text-start rounded-xl bg-[#f8eef8] hover:bg-[#f2e8f2] px-4 py-3 text-sm font-bold cursor-pointer"
                >
                  {o}
                </button>
              ),
            )}
          </div>
        </div>
      );
    }

    // 1: Snakes & Ladders
    if (activeGameId === 1) {
      if (boardPos >= 20) {
        return <div className="rounded-2xl bg-[#dcfce7] text-[#15803d] p-4 font-bold">{gText.snakesWin}</div>;
      }
      return (
        <div className="grid gap-3">
          <div className="grid grid-cols-5 gap-1.5">
            {Array.from({ length: 20 }, (_, idx) => idx + 1).map((cell) => {
              const icon =
                cell === 4 || cell === 9
                  ? '🪜'
                  : cell === 14 || cell === 18
                    ? '🐍'
                    : cell === 20
                      ? '🏆'
                      : String(cell);
              return (
                <div
                  key={cell}
                  className={`rounded-xl py-2.5 text-center font-extrabold text-sm tabular-nums ${
                    cell === boardPos ? 'bg-[#f7c6e4] text-[#2e1a28]' : 'bg-[#f8eef8] text-[#2e1a28]'
                  }`}
                >
                  {cell === boardPos ? `🤖 ${icon}` : icon}
                </div>
              );
            })}
          </div>
          <p className="text-sm font-bold m-0">{gText.snakesPos(boardPos)}</p>
          <p className="text-base font-extrabold m-0">{currentQuestion.q}</p>
          <div className="grid gap-2">
            {currentShuffled.opts.map((o, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  const roll = Math.floor(Math.random() * 4) + 2;
                  if (i === currentShuffled.ans) {
                    onPlaySfx('ok');
                    let nextPos = Math.min(20, boardPos + roll);
                    if (nextPos === 4) nextPos = 10;
                    if (nextPos === 9) nextPos = 15;
                    setBoardPos(nextPos);
                    setScore((s) => s + 20);
                    setFeedback({ kind: 'ok', text: gText.snakesAdvance(roll, currentQuestion.exp) });
                    if (nextPos >= 20) {
                      onPlaySfx('win');
                      onReward(3, 50);
                    }
                  } else {
                    onPlaySfx('bad');
                    setBoardPos((p) => Math.max(1, p - 2));
                    setFeedback({ kind: 'bad', text: gText.snakesBite(currentQuestion.exp) });
                  }
                  setQIdx((q) => q + 1);
                }}
                className="sticker-btn w-full text-start rounded-xl bg-[#f8eef8] px-4 py-3 text-sm font-bold cursor-pointer"
              >
                {o}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 2: Wheel of Fortune
    if (activeGameId === 2) {
      return (
        <div className="grid gap-4 justify-items-center">
          <svg
            viewBox="0 0 200 200"
            className="w-48 h-48 transition-transform duration-700"
            style={{ transform: `rotate(${wheelAngle}deg)` }}
          >
            <path d="M100,100 L100,10 A90,90 0 0,1 190,100 Z" fill="#c2207f" />
            <path d="M100,100 L190,100 A90,90 0 0,1 100,190 Z" fill="#7c52aa" />
            <path d="M100,100 L100,190 A90,90 0 0,1 10,100 Z" fill="#007ea8" />
            <path d="M100,100 L10,100 A90,90 0 0,1 100,10 Z" fill="#b45309" />
            <circle cx="100" cy="100" r="22" fill="#ffffff" />
            <text x="140" y="65" fill="#fff" fontSize="14" fontWeight="800">+50</text>
            <text x="140" y="145" fill="#fff" fontSize="14" fontWeight="800">+30</text>
            <text x="55" y="145" fill="#fff" fontSize="14" fontWeight="800">+40</text>
            <text x="55" y="65" fill="#fff" fontSize="14" fontWeight="800">+20</text>
          </svg>
          <button
            type="button"
            onClick={() => {
              onPlaySfx('click');
              setWheelAngle((a) => a + 360 + Math.floor(Math.random() * 360));
              setWheelPts([20, 30, 40, 50][Math.floor(Math.random() * 4)]);
            }}
            className="sticker-btn rounded-full bg-[#c2207f] text-white px-6 py-2.5 text-sm font-bold cursor-pointer"
          >
            {gText.spinWheelBtn}
          </button>
          {wheelPts !== null && (
            <div className="w-full grid gap-2">
              <p className="font-extrabold m-0">
                {gText.wheelRoundPrize(wheelPts)} — {currentQuestion.q}
              </p>
              {currentShuffled.opts.map((o, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() =>
                    handleSimpleAdvance(i, currentShuffled.ans, currentQuestion.exp, wheelPts, () =>
                      setWheelPts(null),
                    )
                  }
                  className="sticker-btn w-full text-start rounded-xl bg-[#f8eef8] px-4 py-3 text-sm font-bold cursor-pointer"
                >
                  {o}
                </button>
              ))}
            </div>
          )}
        </div>
      );
    }

    // 3 & 5: Timed Blitz
    if (activeGameId === 3 || activeGameId === 5) {
      if (timeLeft <= 0) {
        return (
          <div className="rounded-2xl bg-[#dcfce7] text-[#15803d] p-4 font-bold">
            {ui.timeUp} {score}
          </div>
        );
      }
      return (
        <div className="grid gap-3">
          <div className="flex justify-between items-center">
            <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#f7c6e4] text-[#2e1a28] tabular-nums">
              {ui.timeLeft} {timeLeft} {ui.sec}
            </span>
            <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#dcfce7] text-[#15803d] tabular-nums">
              {ui.streak} {streak}
            </span>
          </div>
          <p className="font-extrabold m-0">{currentQuestion.q}</p>
          <div className="grid gap-2">
            {currentShuffled.opts.map((o, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  if (i === currentShuffled.ans) {
                    const nextStreak = streak + 1;
                    setStreak(nextStreak);
                    setScore((s) => s + 10 * nextStreak);
                    onPlaySfx('ok');
                    setFeedback({
                      kind: 'ok',
                      text: `${ui.correctBanner} +${10 * nextStreak} — ${currentQuestion.exp}`,
                    });
                  } else {
                    setStreak(0);
                    onPlaySfx('bad');
                    setFeedback({ kind: 'bad', text: `${ui.wrongBanner} ${currentQuestion.exp}` });
                  }
                  setQIdx((q) => q + 1);
                }}
                className="sticker-btn w-full text-start rounded-xl bg-[#f8eef8] px-4 py-3 text-sm font-bold cursor-pointer"
              >
                {o}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 4: Who Has the Right Answer
    if (activeGameId === 4) {
      const wrongOpts = currentQuestion.opts.filter((_, i) => i !== currentQuestion.ans).slice(0, 2);
      const claims = [
        { name: gText.heroes[0], text: currentQuestion.opts[currentQuestion.ans], ok: true },
        { name: gText.heroes[1], text: wrongOpts[0] || '', ok: false },
        { name: gText.heroes[2], text: wrongOpts[1] || '', ok: false },
      ];
      // Deterministic rotation by qIdx so order feels varied without reshuffling on feedback
      const shift = qIdx % 3;
      const rotated = [...claims.slice(shift), ...claims.slice(0, shift)];
      const rightIdx = rotated.findIndex((c) => c.ok);
      return (
        <div className="grid gap-3">
          <p className="font-extrabold m-0">
            {gText.whoRightPrompt} {currentQuestion.q}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {rotated.map((c, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSimpleAdvance(i, rightIdx, currentQuestion.exp, 20)}
                className="sticker-btn rounded-2xl bg-[#f8eef8] p-4 text-start grid gap-1.5 cursor-pointer"
              >
                <span className="text-xs font-extrabold text-[#c2207f]">{c.name}</span>
                <span className="text-sm font-bold text-[#2e1a28]">"{c.text}"</span>
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 6: Two-Team Contest
    if (activeGameId === 6) {
      const activeTeam = teamTurn % 2;
      const teamLabel = activeTeam === 0 ? gText.pinkTeam : gText.skyTeam;
      return (
        <div className="grid gap-3">
          <div className="flex justify-around bg-[#f8eef8] rounded-xl p-3 font-extrabold text-sm tabular-nums">
            <span className="text-[#c2207f]">
              {gText.pinkTeam}: {teamScores[0]}
            </span>
            <span className="text-[#007ea8]">
              {gText.skyTeam}: {teamScores[1]}
            </span>
          </div>
          <p className="font-extrabold m-0">
            {gText.turnOf(teamLabel)} {currentQuestion.q}
          </p>
          <div className="grid gap-2">
            {currentShuffled.opts.map((o, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  if (i === currentShuffled.ans) {
                    onPlaySfx('ok');
                    setTeamScores((prev) =>
                      activeTeam === 0 ? [prev[0] + 20, prev[1]] : [prev[0], prev[1] + 20],
                    );
                    setScore((s) => s + 20);
                    setFeedback({ kind: 'ok', text: gText.teamPoint(currentQuestion.exp) });
                  } else {
                    onPlaySfx('bad');
                    setFeedback({ kind: 'bad', text: gText.teamMiss(currentQuestion.exp) });
                  }
                  setTeamTurn((t) => t + 1);
                  setQIdx((q) => q + 1);
                }}
                className="sticker-btn w-full text-start rounded-xl bg-[#f8eef8] px-4 py-3 text-sm font-bold cursor-pointer"
              >
                {o}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 7: Memory Match
    if (activeGameId === 7) {
      return (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {memCards.map((c, idx) => {
            const isM = memMatched.includes(idx);
            const isF = memFlipped.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  if (isM || isF || memFlipped.length >= 2) return;
                  const nextFlip = [...memFlipped, idx];
                  setMemFlipped(nextFlip);
                  if (nextFlip.length === 2) {
                    const [a, b] = nextFlip;
                    if (memCards[a].id === memCards[b].id) {
                      onPlaySfx('ok');
                      const nextMatched = [...memMatched, a, b];
                      setMemMatched(nextMatched);
                      setMemFlipped([]);
                      setScore((s) => s + 20);
                      if (nextMatched.length === memCards.length) {
                        onPlaySfx('win');
                        onReward(3, 40);
                        setFeedback({ kind: 'ok', text: gText.memoryWin });
                      }
                    } else {
                      onPlaySfx('bad');
                      setTimeout(() => setMemFlipped([]), 650);
                    }
                  }
                }}
                className={`sticker-btn rounded-xl p-3 text-xs sm:text-sm font-extrabold min-h-[60px] cursor-pointer ${
                  isM
                    ? 'bg-[#dcfce7] text-[#15803d]'
                    : isF
                      ? 'bg-[#f7c6e4] text-[#2e1a28]'
                      : 'bg-[#f8eef8] text-[#2e1a28]'
                }`}
              >
                {isM || isF ? c.text : '?'}
              </button>
            );
          })}
        </div>
      );
    }

    // 8: Find 4 Differences
    if (activeGameId === 8) {
      const clickDiff = (id: number, label: string) => {
        if (diffsFound.includes(id)) return;
        const next = [...diffsFound, id];
        setDiffsFound(next);
        setScore((s) => s + 20);
        onPlaySfx(next.length === 4 ? 'win' : 'ok');
        if (next.length === 4) onReward(2, 35);
        setFeedback({ kind: 'ok', text: gText.diffFoundMsg(label) });
      };
      return (
        <div className="grid gap-3">
          <p className="font-bold m-0">{gText.diffPrompt(diffsFound.length)}</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <svg width="210" height="150" viewBox="0 0 210 150" className="bg-[#f8eef8] rounded-2xl">
              <rect x="25" y="25" width="45" height="30" rx="6" fill="#007ea8" />
              <circle cx="140" cy="45" r="14" fill="#c2207f" />
              <ellipse cx="95" cy="110" rx="28" ry="15" fill="#7c52aa" />
              <rect x="155" y="105" width="22" height="28" rx="4" fill="#b45309" />
            </svg>
            <svg width="210" height="150" viewBox="0 0 210 150" className="bg-[#f8eef8] rounded-2xl">
              <rect
                x="25"
                y="25"
                width="45"
                height="30"
                rx="6"
                fill="#c2207f"
                className="cursor-pointer"
                onClick={() => clickDiff(1, gText.diffLabels[0])}
              />
              <polygon
                points="140,30 154,56 126,56"
                fill="#c2207f"
                className="cursor-pointer"
                onClick={() => clickDiff(2, gText.diffLabels[1])}
              />
              <ellipse
                cx="95"
                cy="110"
                rx="28"
                ry="15"
                fill="#15803d"
                className="cursor-pointer"
                onClick={() => clickDiff(3, gText.diffLabels[2])}
              />
              <circle
                cx="165"
                cy="120"
                r="14"
                fill="#b45309"
                className="cursor-pointer"
                onClick={() => clickDiff(4, gText.diffLabels[3])}
              />
            </svg>
          </div>
        </div>
      );
    }

    // 9: Spot the Scientific Mistake
    if (activeGameId === 9) {
      const c = gText.spotMistakeCases[qIdx % gText.spotMistakeCases.length];
      return (
        <div className="grid gap-2">
          <p className="font-bold m-0">{gText.spotMistakePrompt}</p>
          {c.parts.map((part, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleSimpleAdvance(i, c.badIdx, c.exp, 25)}
              className="sticker-btn w-full text-start rounded-xl bg-[#f8eef8] px-4 py-3 text-sm font-bold cursor-pointer"
            >
              {part}
            </button>
          ))}
        </div>
      );
    }

    // 10: Escape Room
    if (activeGameId === 10) {
      if (escapeStage >= gText.escapeDoors.length) {
        return <div className="rounded-2xl bg-[#dcfce7] text-[#15803d] p-4 font-bold">{gText.escapeWin}</div>;
      }
      const door = gText.escapeDoors[escapeStage];
      const sh = shuffleOpts(door.opts, door.ans);
      return (
        <div className="grid gap-3">
          <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#f7c6e4] text-[#2e1a28] w-fit">
            {gText.escapeDoorLabel(escapeStage + 1)}
          </span>
          <p className="font-extrabold m-0">{door.q}</p>
          <div className="grid gap-2">
            {sh.opts.map((o, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  if (i === sh.ans) {
                    onPlaySfx('ok');
                    const nextStage = escapeStage + 1;
                    setEscapeStage(nextStage);
                    setScore((s) => s + 30);
                    setFeedback({ kind: 'ok', text: gText.escapeOpened(door.exp) });
                    if (nextStage >= gText.escapeDoors.length) {
                      onPlaySfx('win');
                      onReward(4, 60);
                    }
                  } else {
                    onPlaySfx('bad');
                    setFeedback({ kind: 'bad', text: gText.escapeWrong(door.exp) });
                  }
                }}
                className="sticker-btn w-full text-start rounded-xl bg-[#f8eef8] px-4 py-3 text-sm font-bold cursor-pointer"
              >
                {o}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 11: Treasure Hunt
    if (activeGameId === 11) {
      return (
        <div className="grid gap-3">
          <p className="font-bold m-0">{gText.treasureHuntPrompt}</p>
          <div className="grid grid-cols-4 gap-2">
            {treasureGrid.map((val, i) => {
              const dug = dugTiles.includes(i);
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    if (dug) return;
                    setDugTiles((d) => [...d, i]);
                    if (val === '💎') {
                      onPlaySfx('win');
                      setScore((s) => s + 25);
                      onReward(1, 20);
                      setFeedback({ kind: 'ok', text: gText.treasureFoundGem });
                    } else {
                      onPlaySfx('click');
                      setFeedback({ kind: 'info', text: gText.treasureKeepDigging });
                    }
                  }}
                  className={`sticker-btn rounded-xl p-3 text-lg font-bold min-h-[56px] cursor-pointer ${
                    dug ? 'bg-[#f7c6e4]' : 'bg-[#f8eef8]'
                  }`}
                >
                  {dug ? val : '🗺️'}
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    // 12 & 27: Riddles & Mystery Character
    if (activeGameId === 12 || activeGameId === 27) {
      const list = activeGameId === 27 ? gText.mysteryItems : gText.riddleItems;
      const item = list[qIdx % list.length];
      const sh = shuffleOpts(item.opts, item.ans);
      return (
        <div className="grid gap-3">
          <p className="font-extrabold m-0">{item.q}</p>
          <div className="grid gap-2">
            {sh.opts.map((o, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSimpleAdvance(i, sh.ans, item.exp, 20)}
                className="sticker-btn w-full text-start rounded-xl bg-[#f8eef8] px-4 py-3 text-sm font-bold cursor-pointer"
              >
                {o}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 13: Who Am I?
    if (activeGameId === 13) {
      const cur = gText.whoAmIItems[qIdx % gText.whoAmIItems.length];
      const sh = shuffleOpts(cur.opts, cur.ans);
      return (
        <div className="grid gap-3">
          <div className="bg-[#f8eef8] rounded-xl p-4 grid gap-2">
            <strong className="text-sm">{gText.whoAmIHeader}</strong>
            <ul className="m-0 ps-5 text-sm list-disc">
              {cur.clues.slice(0, clueStep).map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
            {clueStep < cur.clues.length && (
              <button
                type="button"
                onClick={() => setClueStep((s) => s + 1)}
                className="sticker-btn w-fit rounded-full bg-[#007ea8] text-white px-4 py-1.5 text-xs font-bold cursor-pointer"
              >
                {gText.whoAmIClueBtn}
              </button>
            )}
          </div>
          <div className="grid gap-2">
            {sh.opts.map((o, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSimpleAdvance(i, sh.ans, cur.exp, 25, () => setClueStep(1))}
                className="sticker-btn w-full text-start rounded-xl bg-[#f8eef8] px-4 py-3 text-sm font-bold cursor-pointer"
              >
                {o}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 14: Mini Crossword
    if (activeGameId === 14) {
      return (
        <div className="grid gap-3">
          <p className="font-bold m-0">{gText.crosswordPrompt}</p>
          <div className="grid gap-1">
            <label htmlFor="cw-in-1" className="text-xs font-extrabold text-[#604868]">
              {gText.crosswordClue1}
            </label>
            <input
              id="cw-in-1"
              value={cw1}
              onChange={(e) => setCw1(e.target.value)}
              placeholder={gText.crosswordPlaceholder}
              className="rounded-full bg-[#f8eef8] border-2 border-[#907898] px-4 py-2.5 text-sm font-semibold"
            />
          </div>
          <div className="grid gap-1">
            <label htmlFor="cw-in-2" className="text-xs font-extrabold text-[#604868]">
              {gText.crosswordClue2}
            </label>
            <input
              id="cw-in-2"
              value={cw2}
              onChange={(e) => setCw2(e.target.value)}
              placeholder={gText.crosswordPlaceholder}
              className="rounded-full bg-[#f8eef8] border-2 border-[#907898] px-4 py-2.5 text-sm font-semibold"
            />
          </div>
          <button
            type="button"
            onClick={() => {
              const a1 = cw1.trim().toUpperCase();
              const a2 = cw2.trim().toUpperCase();
              const ok1 = a1 === 'مودم' || a1 === 'المودم' || a1 === 'MODEM';
              const ok2 = a2 === 'HTML';
              if (ok1 && ok2) {
                onPlaySfx('win');
                setScore((s) => s + 40);
                onReward(2, 30);
                setFeedback({ kind: 'ok', text: gText.crosswordWin });
              } else {
                onPlaySfx('bad');
                setFeedback({ kind: 'bad', text: gText.crosswordRetry });
              }
            }}
            className="sticker-btn w-fit rounded-full bg-[#c2207f] text-white px-5 py-2 text-sm font-bold cursor-pointer"
          >
            {gText.crosswordCheckBtn}
          </button>
        </div>
      );
    }

    // 15: Word Search
    if (activeGameId === 15) {
      return (
        <div className="grid gap-3">
          <p className="font-bold m-0">{gText.wordSearchPrompt(wsFound.length)}</p>
          <div className="grid grid-cols-5 gap-1.5 max-w-[320px]">
            {gText.wordSearchGrid.map((ch, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[#f8eef8] py-2.5 text-center font-extrabold text-sm"
              >
                {ch}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {gText.wordSearchWords.map((w) => {
              const found = wsFound.includes(w);
              return (
                <button
                  key={w}
                  type="button"
                  onClick={() => {
                    if (found) return;
                    const next = [...wsFound, w];
                    setWsFound(next);
                    setScore((s) => s + 15);
                    if (next.length === gText.wordSearchWords.length) {
                      onPlaySfx('win');
                      onReward(2, 30);
                      setFeedback({ kind: 'ok', text: gText.wordSearchWin });
                    } else {
                      onPlaySfx('ok');
                    }
                  }}
                  className={`sticker-btn rounded-full px-4 py-1.5 text-xs font-bold cursor-pointer ${
                    found ? 'bg-[#007ea8] text-white' : 'bg-[#f8eef8] text-[#2e1a28]'
                  }`}
                >
                  {gText.wordSearchFoundBtn(w)}
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    // 16 & 17: Pair Matching
    if (activeGameId === 16 || activeGameId === 17) {
      const pairs = activeGameId === 17 ? gText.matchVisualPairs : gText.matchTermPairs;
      const rightList = [pairs[1], pairs[2], pairs[0]];
      return (
        <div className="grid gap-3">
          <p className="font-bold m-0">{gText.matchPrompt}</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-2">
              {pairs.map((p) => (
                <button
                  key={p.k}
                  type="button"
                  onClick={() => {
                    setPairSelectedLeft(p.k);
                    onPlaySfx('click');
                  }}
                  className={`sticker-btn rounded-xl px-3 py-2.5 text-xs sm:text-sm font-bold cursor-pointer ${
                    pairDone.includes(p.k)
                      ? 'bg-[#dcfce7] text-[#15803d]'
                      : pairSelectedLeft === p.k
                        ? 'bg-[#f7c6e4] text-[#2e1a28]'
                        : 'bg-[#f8eef8] text-[#2e1a28]'
                  }`}
                >
                  {p.k}
                </button>
              ))}
            </div>
            <div className="grid gap-2">
              {rightList.map((p) => (
                <button
                  key={p.k}
                  type="button"
                  onClick={() => {
                    if (!pairSelectedLeft) {
                      setFeedback({ kind: 'info', text: gText.matchPickLeftFirst });
                      return;
                    }
                    if (pairSelectedLeft === p.k) {
                      onPlaySfx('ok');
                      const next = pairDone.includes(p.k) ? pairDone : [...pairDone, p.k];
                      setPairDone(next);
                      setScore((s) => s + 20);
                      setFeedback({ kind: 'ok', text: gText.matchGood });
                      if (next.length === pairs.length) {
                        onPlaySfx('win');
                        onReward(2, 30);
                      }
                    } else {
                      onPlaySfx('bad');
                      setFeedback({ kind: 'bad', text: gText.matchTryAgain });
                    }
                    setPairSelectedLeft(null);
                  }}
                  className={`sticker-btn rounded-xl px-3 py-2.5 text-xs sm:text-sm font-bold cursor-pointer ${
                    pairDone.includes(p.k) ? 'bg-[#dcfce7] text-[#15803d]' : 'bg-[#f8eef8] text-[#2e1a28]'
                  }`}
                >
                  {p.v}
                </button>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // 18: Drag & Drop
    if (activeGameId === 18) {
      const placeChip = (id: string, targetZone: 'future' | 'security') => {
        const chip = gText.dragChips.find((c) => c.id === id);
        if (!chip) return;
        if (chip.zone === targetZone) {
          onPlaySfx('ok');
          setDdPlaced((p) => ({ ...p, [targetZone]: chip.label }));
          setScore((s) => s + 20);
          setFeedback({ kind: 'ok', text: gText.dragWin });
        } else {
          onPlaySfx('bad');
          setFeedback({ kind: 'bad', text: gText.dragRetry });
        }
      };
      return (
        <div className="grid gap-3">
          <p className="font-bold m-0">{gText.dragPrompt}</p>
          <div className="flex flex-wrap gap-2">
            {gText.dragChips.map((c) => (
              <button
                key={c.id}
                type="button"
                draggable
                onDragStart={(e) => e.dataTransfer.setData('text/plain', c.id)}
                onClick={() => placeChip(c.id, c.zone)}
                className="sticker-btn rounded-full bg-[#c2207f] text-white px-4 py-2 text-xs font-bold cursor-pointer"
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3">
            {(['future', 'security'] as const).map((zone) => (
              <div
                key={zone}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  placeChip(e.dataTransfer.getData('text/plain'), zone);
                }}
                className="rounded-2xl bg-[#f8eef8] border-2 border-dashed border-[#907898] p-4 text-center grid gap-1 min-h-[86px] content-center"
              >
                <strong className="text-sm">{gText.dragZones[zone]}</strong>
                <span className="text-xs font-bold text-[#15803d]">
                  {ddPlaced[zone] ? `${ddPlaced[zone]} ✓` : '—'}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // 19: Order Steps
    if (activeGameId === 19) {
      const move = (idx: number, dir: number) => {
        const n = idx + dir;
        if (n < 0 || n >= orderSteps.length) return;
        const copy = [...orderSteps];
        [copy[idx], copy[n]] = [copy[n], copy[idx]];
        setOrderSteps(copy);
      };
      return (
        <div className="grid gap-3">
          <p className="font-bold m-0">{gText.orderPrompt}</p>
          <div className="grid gap-2">
            {orderSteps.map((s, i) => (
              <div
                key={i}
                className="flex justify-between items-center bg-[#f8eef8] rounded-xl px-4 py-2.5 text-sm font-bold"
              >
                <span>
                  {i + 1}. {s}
                </span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => move(i, -1)}
                    className="sticker-btn rounded-lg bg-white px-2.5 py-1 text-xs font-bold cursor-pointer"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    onClick={() => move(i, 1)}
                    className="sticker-btn rounded-lg bg-white px-2.5 py-1 text-xs font-bold cursor-pointer"
                  >
                    ↓
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              const s0 = orderSteps[0].toLowerCase();
              const s1 = orderSteps[1].toLowerCase();
              const ok =
                (s0.includes('تسجيل') || s0.includes('sign in')) &&
                (s1.includes('تحميل') || s1.includes('upload'));
              if (ok) {
                onPlaySfx('win');
                setScore((s) => s + 35);
                onReward(2, 30);
                setFeedback({ kind: 'ok', text: gText.orderWin });
              } else {
                onPlaySfx('bad');
                setFeedback({ kind: 'bad', text: gText.orderRetry });
              }
            }}
            className="sticker-btn w-fit rounded-full bg-[#c2207f] text-white px-5 py-2 text-sm font-bold cursor-pointer"
          >
            {gText.orderCheckBtn}
          </button>
        </div>
      );
    }

    // 20: Classify by Unit
    if (activeGameId === 20) {
      const cur = gText.classifyItems[qIdx % gText.classifyItems.length];
      return (
        <div className="grid gap-3">
          <p className="font-extrabold m-0">{gText.classifyPrompt(cur.name)}</p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                handleSimpleAdvance(1, cur.unit, gText.classifyUnit1Exp, 20)
              }
              className="sticker-btn rounded-full bg-[#c2207f] text-white px-5 py-2.5 text-sm font-bold cursor-pointer"
            >
              {gText.classifyUnit1Btn}
            </button>
            <button
              type="button"
              onClick={() =>
                handleSimpleAdvance(2, cur.unit, gText.classifyUnit2Exp, 20)
              }
              className="sticker-btn rounded-full bg-[#7c52aa] text-white px-5 py-2.5 text-sm font-bold cursor-pointer"
            >
              {gText.classifyUnit2Btn}
            </button>
          </div>
        </div>
      );
    }

    // 21: Fill Blank
    if (activeGameId === 21) {
      const item = gText.fillBlankItems[qIdx % gText.fillBlankItems.length];
      const sh = shuffleOpts(item.opts, item.ans);
      return (
        <div className="grid gap-3">
          <p className="font-extrabold m-0">{item.sent}</p>
          <div className="flex flex-wrap gap-2">
            {sh.opts.map((o, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSimpleAdvance(i, sh.ans, item.exp, 20)}
                className="sticker-btn rounded-full bg-[#007ea8] text-white px-5 py-2 text-sm font-bold cursor-pointer"
              >
                {o}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 22: True or False
    if (activeGameId === 22) {
      const cur = gText.trueFalseItems[qIdx % gText.trueFalseItems.length];
      return (
        <div className="grid gap-3">
          <p className="font-extrabold text-base m-0">{cur.q}</p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => handleSimpleAdvance(0, cur.ans, cur.exp, 15)}
              className="sticker-btn rounded-full bg-[#c2207f] text-white px-6 py-2.5 text-sm font-bold cursor-pointer"
            >
              {gText.trueLabel}
            </button>
            <button
              type="button"
              onClick={() => handleSimpleAdvance(1, cur.ans, cur.exp, 15)}
              className="sticker-btn rounded-full bg-[#c53030] text-white px-6 py-2.5 text-sm font-bold cursor-pointer"
            >
              {gText.falseLabel}
            </button>
          </div>
        </div>
      );
    }

    // 24, 25, 26: Scenario & Decision
    if (activeGameId === 24 || activeGameId === 25 || activeGameId === 26) {
      const cur = gText.scenarioItems[qIdx % gText.scenarioItems.length];
      const sh = shuffleOpts(cur.opts, cur.ans);
      return (
        <div className="grid gap-3">
          <p className="font-extrabold m-0">{cur.q}</p>
          <div className="grid gap-2">
            {sh.opts.map((o, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSimpleAdvance(i, sh.ans, cur.exp, 25)}
                className="sticker-btn w-full text-start rounded-xl bg-[#f8eef8] px-4 py-3 text-sm font-bold cursor-pointer"
              >
                {o}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 28: Unlock Padlock
    if (activeGameId === 28) {
      if (lockStage >= 4) {
        return <div className="rounded-2xl bg-[#dcfce7] text-[#15803d] p-4 font-bold">{gText.padlockWin}</div>;
      }
      return (
        <div className="grid gap-3">
          <div className="flex gap-2 text-lg">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                  i < lockStage ? 'bg-[#dcfce7] text-[#15803d]' : 'bg-[#f8eef8] text-[#2e1a28]'
                }`}
              >
                {i < lockStage ? `🔓 ${i + 4}` : '🔒 ?'}
              </span>
            ))}
          </div>
          <p className="font-extrabold m-0">
            {gText.padlockRingPrompt(lockStage + 1)} {currentQuestion.q}
          </p>
          <div className="grid gap-2">
            {currentShuffled.opts.map((o, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  if (i === currentShuffled.ans) {
                    onPlaySfx('ok');
                    const nextLock = lockStage + 1;
                    setLockStage(nextLock);
                    setScore((s) => s + 25);
                    setFeedback({ kind: 'ok', text: gText.padlockOpened(currentQuestion.exp) });
                    if (nextLock >= 4) {
                      onPlaySfx('win');
                      onReward(3, 45);
                    }
                  } else {
                    onPlaySfx('bad');
                    setFeedback({ kind: 'bad', text: gText.padlockRetry(currentQuestion.exp) });
                  }
                  setQIdx((q) => q + 1);
                }}
                className="sticker-btn w-full text-start rounded-xl bg-[#f8eef8] px-4 py-3 text-sm font-bold cursor-pointer"
              >
                {o}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 29: Star Collector
    if (activeGameId === 29) {
      return (
        <div className="grid gap-3">
          <p className="font-bold m-0">{gText.starPrompt(starCount)}</p>
          <div className="flex flex-wrap gap-2 justify-center bg-[#f8eef8] rounded-2xl p-4">
            {[0, 1, 2, 3, 4].map((i) => {
              const collected = i < starCount;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    if (!collected) {
                      setStarCount((c) => c + 1);
                      setScore((s) => s + 10);
                      onPlaySfx('ok');
                    }
                  }}
                  className={`sticker-btn rounded-full px-4 py-2 text-sm font-bold cursor-pointer ${
                    collected ? 'bg-[#007ea8] text-white' : 'bg-[#c2207f] text-white'
                  }`}
                >
                  {collected ? '✓' : gText.starBtn}
                </button>
              );
            })}
          </div>
          {starCount >= 5 && (
            <div className="grid gap-2">
              <p className="font-extrabold m-0">
                {gText.starBonusQ} {currentQuestion.q}
              </p>
              {currentShuffled.opts.map((o, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() =>
                    handleSimpleAdvance(i, currentShuffled.ans, currentQuestion.exp, 50, () =>
                      setStarCount(0),
                    )
                  }
                  className="sticker-btn w-full text-start rounded-xl bg-[#f8eef8] px-4 py-3 text-sm font-bold cursor-pointer"
                >
                  {o}
                </button>
              ))}
            </div>
          )}
        </div>
      );
    }

    // Default (23: Multiple Choice Arena)
    return (
      <div className="grid gap-3">
        <span className="text-xs font-extrabold text-[#7c52aa]">{currentQuestion.lessonTitle}</span>
        <p className="font-extrabold m-0">{currentQuestion.q}</p>
        <div className="grid gap-2">
          {currentShuffled.opts.map((o, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleSimpleAdvance(i, currentShuffled.ans, currentQuestion.exp, 20)}
              className="sticker-btn w-full text-start rounded-xl bg-[#f8eef8] px-4 py-3 text-sm font-bold cursor-pointer"
            >
              {o}
            </button>
          ))}
        </div>
      </div>
    );
  };

  const activeMeta = activeGameId !== null ? GAMES_CATALOG[activeGameId] : null;

  return (
    <div className="grid gap-6">
      {/* Header & Filters */}
      <div className="sticker-card p-6 flex flex-wrap justify-between items-end gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black m-0 text-[#2e1a28]">{ui.title}</h2>
          <p className="text-sm text-[#604868] m-0 mt-1">{ui.subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-3 items-end">
          <div className="grid gap-1">
            <label htmlFor="game-cat-filter" className="text-xs font-extrabold text-[#604868]">
              {ui.catLabel}
            </label>
            <select
              id="game-cat-filter"
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value as 'all' | GameCategory)}
              className="rounded-full bg-[#f8eef8] border-2 border-[#907898] px-4 py-2 text-sm font-bold text-[#2e1a28] min-h-[44px]"
            >
              <option value="all">{ui.cats.all}</option>
              <option value="contest">{ui.cats.contest}</option>
              <option value="memory">{ui.cats.memory}</option>
              <option value="match">{ui.cats.match}</option>
              <option value="scenario">{ui.cats.scenario}</option>
            </select>
          </div>

          <div className="grid gap-1">
            <label htmlFor="game-diff-filter" className="text-xs font-extrabold text-[#604868]">
              {ui.diffLabel}
            </label>
            <select
              id="game-diff-filter"
              value={diff}
              onChange={(e) => setDiff(e.target.value as 'easy' | 'medium' | 'hard')}
              className="rounded-full bg-[#f8eef8] border-2 border-[#907898] px-4 py-2 text-sm font-bold text-[#2e1a28] min-h-[44px]"
            >
              <option value="easy">{ui.diffs.easy}</option>
              <option value="medium">{ui.diffs.medium}</option>
              <option value="hard">{ui.diffs.hard}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active Game Stage */}
      {activeMeta && (
        <div
          ref={stageRef}
          className="sticker-card p-6 grid gap-4"
          style={{ boxShadow: 'var(--shadow-pink-deep)' }}
        >
          <div className="flex flex-wrap justify-between items-center gap-3">
            <div>
              <span className="text-xs font-extrabold text-[#7c52aa]">
                {ui.catBadges[activeMeta.cat]} · {ui.diffs[diff]}
              </span>
              <h3 className="text-xl font-black m-0 mt-0.5 text-[#2e1a28]">
                {activeMeta[lang].name}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#f7c6e4] text-[#2e1a28] px-4 py-1.5 text-sm font-extrabold tabular-nums">
                {ui.points} {score}
              </span>
              <button
                type="button"
                onClick={() => startGame(activeMeta.id, lessonFilterId)}
                className="sticker-btn rounded-full bg-[#f8eef8] text-[#2e1a28] px-4 py-1.5 text-xs font-bold cursor-pointer"
              >
                {ui.newAttempt}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (timerRef.current) clearInterval(timerRef.current);
                  setActiveGameId(null);
                }}
                className="sticker-btn rounded-full bg-[#c53030] text-white px-4 py-1.5 text-xs font-bold cursor-pointer"
              >
                {ui.closeGame}
              </button>
            </div>
          </div>

          {renderGameBody()}

          {feedback && (
            <div
              className={`rounded-xl px-4 py-3 text-sm font-bold ${
                feedback.kind === 'ok'
                  ? 'bg-[#dcfce7] text-[#15803d]'
                  : feedback.kind === 'bad'
                    ? 'bg-[#fee2e2] text-[#c53030]'
                    : 'bg-[#f8eef8] text-[#2e1a28]'
              }`}
            >
              {feedback.text}
            </div>
          )}
        </div>
      )}

      {/* Games Grid (30 Games) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {visibleCatalog.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => startGame(g.id)}
            className="sticker-btn sticker-card p-5 text-start grid gap-2 content-between cursor-pointer"
          >
            <div className="grid gap-1.5">
              <span className="text-xs font-extrabold text-[#7c52aa]">{ui.catBadges[g.cat]}</span>
              <strong className="text-base font-extrabold text-[#2e1a28]">{g[lang].name}</strong>
              <span className="text-xs text-[#604868] leading-relaxed">{g[lang].desc}</span>
            </div>
            <span className="text-xs font-black text-[#c2207f] pt-2">{ui.startPlay}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
