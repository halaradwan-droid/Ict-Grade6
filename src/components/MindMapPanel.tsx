import React, { useEffect, useRef, useState } from 'react';
import type { Language, LessonRecord } from '../types';
import { UI_STRINGS } from '../data/i18n';

interface MindMapPanelProps {
  lang: Language;
  lesson: LessonRecord;
  onMarkExplored: () => void;
  onPlaySfx: (type: 'ok' | 'bad' | 'win' | 'click') => void;
}

export const MindMapPanel: React.FC<MindMapPanelProps> = ({
  lang,
  lesson,
  onMarkExplored,
  onPlaySfx,
}) => {
  const ui = UI_STRINGS[lang].lessons;
  const loc = lesson[lang];
  const svgRef = useRef<SVGSVGElement | null>(null);

  const [expanded, setExpanded] = useState<Record<number, boolean>>({ 0: true, 1: true, 2: true });
  const [fullView, setFullView] = useState(false);
  const [selectedNode, setSelectedNode] = useState<{ title: string; desc: string }>({
    title: loc.mindMap.center,
    desc: loc.summary,
  });

  useEffect(() => {
    setExpanded({ 0: true, 1: true, 2: true });
    setSelectedNode({
      title: lesson[lang].mindMap.center,
      desc: lesson[lang].summary,
    });
  }, [lesson, lang]);

  const W = 780;
  const H = fullView ? 480 : 370;
  const cx = W / 2;
  const cy = H / 2;
  const angles = [-Math.PI * 0.78, 0, Math.PI * 0.78];

  const toggleAll = () => {
    const anyClosed = loc.mindMap.branches.some((_, i) => !expanded[i]);
    const next: Record<number, boolean> = {};
    loc.mindMap.branches.forEach((_, i) => {
      next[i] = anyClosed;
    });
    setExpanded(next);
    onPlaySfx('click');
  };

  const toggleBranch = (bIdx: number) => {
    const br = loc.mindMap.branches[bIdx];
    setExpanded((prev) => ({ ...prev, [bIdx]: !prev[bIdx] }));
    setSelectedNode({
      title: br.title,
      desc: `${ui.mindMapIncludes} ${br.children.map((c) => c.label).join(lang === 'ar' ? '، ' : ', ')}`,
    });
    onMarkExplored();
    onPlaySfx('click');
  };

  const selectChild = (bIdx: number, cIdx: number) => {
    const ch = loc.mindMap.branches[bIdx].children[cIdx];
    setSelectedNode({ title: ch.label, desc: ch.info });
    onMarkExplored();
    onPlaySfx('ok');
  };

  const exportPng = () => {
    const svg = svgRef.current;
    if (!svg) return;
    const xml = new XMLSerializer().serializeToString(svg);
    const svgBlob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1400;
      canvas.height = 700;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const link = document.createElement('a');
        link.download = `mindmap-u${lesson.unit}-l${lesson.num}-${lang}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      }
      URL.revokeObjectURL(url);
      onPlaySfx('win');
    };
    img.src = url;
  };

  return (
    <div className="sticker-card p-6 grid gap-4">
      <div className="flex flex-wrap justify-between items-center gap-3">
        <div>
          <h3 className="text-xl font-extrabold m-0 text-[#2e1a28]">{ui.mindMapTitle}</h3>
          <p className="text-sm text-[#604868] m-0 mt-1">{ui.mindMapHint}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={toggleAll}
            className="sticker-btn rounded-full bg-[#f8eef8] text-[#2e1a28] px-4 py-1.5 text-xs font-bold cursor-pointer"
          >
            {ui.mindMapToggleAll}
          </button>
          <button
            type="button"
            onClick={() => setFullView((v) => !v)}
            className="sticker-btn rounded-full bg-[#7c52aa] text-white px-4 py-1.5 text-xs font-bold cursor-pointer"
          >
            {fullView ? ui.mindMapCollapse : ui.mindMapExpand}
          </button>
          <button
            type="button"
            onClick={exportPng}
            className="sticker-btn rounded-full bg-[#007ea8] text-white px-4 py-1.5 text-xs font-bold cursor-pointer"
          >
            {ui.mindMapExport}
          </button>
        </div>
      </div>

      <div className="bg-[#f8eef8] rounded-2xl p-4 grid gap-4">
        <div
          className={`w-full bg-white rounded-xl overflow-auto ${fullView ? 'min-h-[490px]' : 'min-h-[370px]'}`}
          style={{ boxShadow: 'var(--shadow-grape)' }}
        >
          <svg
            ref={svgRef}
            xmlns="http://www.w3.org/2000/svg"
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-full"
            style={{ minHeight: `${H}px` }}
          >
            <rect width={W} height={H} fill="#ffffff" />
            {loc.mindMap.branches.map((br, bIdx) => {
              const ang = angles[bIdx] ?? bIdx * 2.1;
              const bx = cx + Math.cos(ang) * 185;
              const by = cy + Math.sin(ang) * 112;
              const isOpen = !!expanded[bIdx];

              return (
                <g key={bIdx}>
                  <path
                    d={`M ${cx} ${cy} Q ${(cx + bx) / 2} ${cy} ${bx} ${by}`}
                    stroke={br.color}
                    strokeWidth="5"
                    fill="none"
                    strokeLinecap="round"
                  />
                  {isOpen &&
                    br.children.map((ch, cIdx) => {
                      const subAng = ang + (cIdx === 0 ? -0.46 : 0.46);
                      const sx = bx + Math.cos(subAng) * 145;
                      const sy = by + Math.sin(subAng) * 76;
                      return (
                        <g key={cIdx}>
                          <path
                            d={`M ${bx} ${by} Q ${(bx + sx) / 2} ${by} ${sx} ${sy}`}
                            stroke={br.color}
                            strokeWidth="3"
                            strokeDasharray="6 4"
                            fill="none"
                          />
                          <g className="cursor-pointer" onClick={() => selectChild(bIdx, cIdx)}>
                            <rect
                              x={sx - 74}
                              y={sy - 20}
                              width="148"
                              height="40"
                              rx="20"
                              fill="#ffffff"
                              stroke={br.color}
                              strokeWidth="2.5"
                            />
                            <text
                              x={sx}
                              y={sy + 5}
                              textAnchor="middle"
                              fill="#2e1a28"
                              fontFamily="Cairo, DM Sans, sans-serif"
                              fontSize="12.5"
                              fontWeight="700"
                            >
                              {ch.label}
                            </text>
                          </g>
                        </g>
                      );
                    })}
                  <g className="cursor-pointer" onClick={() => toggleBranch(bIdx)}>
                    <rect x={bx - 82} y={by - 22} width="164" height="44" rx="22" fill={br.color} />
                    <text
                      x={bx}
                      y={by + 5}
                      textAnchor="middle"
                      fill="#ffffff"
                      fontFamily="Cairo, DM Sans, sans-serif"
                      fontSize="13.5"
                      fontWeight="800"
                    >
                      {br.title} {isOpen ? '−' : '+'}
                    </text>
                  </g>
                </g>
              );
            })}
            <g
              className="cursor-pointer"
              onClick={() => {
                setSelectedNode({ title: loc.mindMap.center, desc: loc.summary });
                onPlaySfx('click');
              }}
            >
              <rect x={cx - 102} y={cy - 28} width="204" height="56" rx="28" fill="#2e1a28" />
              <text
                x={cx}
                y={cy + 5}
                textAnchor="middle"
                fill="#ffffff"
                fontFamily="Cairo, DM Sans, sans-serif"
                fontSize="14.5"
                fontWeight="900"
              >
                {loc.mindMap.center}
              </text>
            </g>
          </svg>
        </div>

        <div className="bg-white rounded-xl p-4" style={{ boxShadow: 'var(--shadow-sky)' }}>
          <strong className="text-[#c2207f] text-base">{selectedNode.title}</strong>
          <p className="text-sm text-[#2e1a28] mt-1 mb-0">{selectedNode.desc}</p>
        </div>
      </div>
    </div>
  );
};
