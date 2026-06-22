import React from 'react';
import { motion } from 'motion/react';
import { Clock } from 'lucide-react';

interface ResultPageProps {
  userName: string;
  scores: {
    final: number;
    identification: number;
    quality: number;
    reasoning: number;
  };
  placements: any;
  qualityJudgements: any;
  reasonSelections: any;
  durationSeconds: number;
  onRestart: () => void;
}

export default function ResultPage({
  userName,
  scores,
  durationSeconds
}: ResultPageProps) {
  // Determine Badge Title & Text based on guidelines
  let titleBadge = '';
  let titleColorClass = '';
  let badgeDescription = '';

  if (scores.final >= 80) {
    titleBadge = '隐私哨兵';
    titleColorClass = 'text-emerald-600 font-extrabold';
    badgeDescription = '您成功识别了大部分关键 Notice & Consent 风险';
  } else if (scores.final >= 60) {
    titleBadge = '审查进行中';
    titleColorClass = 'text-amber-600 font-extrabold';
    badgeDescription = '您已经发现部分关键问题，但仍有若干上线风险需要进一步识别。';
  } else {
    titleBadge = '需要复盘';
    titleColorClass = 'text-rose-600 font-extrabold';
    badgeDescription = '本次审查遗漏了较多关键风险，建议复盘隐私声明的核心告知要素和单独同意要求。';
  }

  // Format Elapsed Time: mm'ss
  const formatSeconds = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins}分${secs}秒`;
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 md:p-8 font-sans selection:bg-indigo-500/10 selection:text-indigo-900">
      {/* Container */}
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header decoration */}
        <div className="flex justify-between items-center pb-4 border-b border-slate-200">
          <div className="flex items-center space-x-3">
            <div className="h-8 px-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded flex items-center justify-center font-bold text-white tracking-widest text-sm shadow-sm select-none">
              SANOFI
            </div>
            <span className="text-xs text-slate-500 tracking-wider font-mono">
              Notice & Consent Learning Certificate
            </span>
          </div>
        </div>

        {/* Hero Certificate Block */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white border border-slate-200/80 rounded-3xl p-6 md:p-8 shadow-lg relative overflow-hidden"
        >
          {/* Subtle decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 rounded-full blur-2xl pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 relative z-10">
            {/* Left circular target medal score chart */}
            <div className="md:col-span-4 flex flex-col items-center justify-center bg-slate-50 rounded-2xl p-6 border border-slate-200/80">
              <span className="text-[10px] font-mono text-slate-400 tracking-widest uppercase mb-2">
                最终审查总得分
              </span>
              
              <div className="relative w-36 h-36 flex items-center justify-center">
                {/* SVG Radial ring */}
                <svg className="absolute w-full h-full transform -rotate-90">
                  <circle
                    cx="72"
                    cy="72"
                    r="62"
                    stroke="#f1f5f9"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="72"
                    cy="72"
                    r="62"
                    stroke="url(#purpleGradient)"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={389.5}
                    strokeDashoffset={389.5 * (1 - scores.final / 100)}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                  <defs>
                    <linearGradient id="purpleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="text-center">
                  <span className="text-4xl font-extrabold text-slate-800 tracking-tighter">
                    {scores.final}
                  </span>
                  <span className="text-slate-400 text-xs font-semibold block">/ 100 分</span>
                </div>
              </div>

              {/* Completion Speed */}
              <div className="flex items-center space-x-1.5 mt-4 text-xs font-mono text-slate-500">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>耗时：{formatSeconds(durationSeconds)}</span>
              </div>
            </div>

            {/* Right text score details */}
            <div className="md:col-span-8 flex flex-col justify-between py-1">
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                  审查官：{userName}
                </h1>

                {/* Score Category Title */}
                <div className="mt-3 flex items-center">
                  <span className={`text-xl tracking-tight ${titleColorClass}`}>
                    {titleBadge}
                  </span>
                </div>

                <p className="text-sm text-slate-500 mt-2.5 leading-relaxed">
                  {badgeDescription}
                </p>
              </div>

              {/* Sub-item scores progress bars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-150 text-xs mt-6">
                {/* Score 1 */}
                <div className="space-y-1.5 bg-slate-50/50 p-3 rounded-xl border border-slate-155">
                  <div className="flex justify-between items-center text-[11px] text-slate-500 font-medium">
                    <span>1. 结构识别得分</span>
                    <span className="text-slate-800 font-bold">{scores.identification} <span className="text-slate-400 font-normal">/ 30</span></span>
                  </div>
                  <div className="w-full bg-slate-205 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-indigo-500 h-full rounded-full transition-all duration-1000"
                      style={{ width: `${(scores.identification / 30) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Score 2 */}
                <div className="space-y-1.5 bg-slate-50/50 p-3 rounded-xl border border-slate-155">
                  <div className="flex justify-between items-center text-[11px] text-slate-500 font-medium">
                    <span>2. 上线裁决得分</span>
                    <span className="text-slate-800 font-bold">{scores.quality} <span className="text-slate-400 font-normal">/ 30</span></span>
                  </div>
                  <div className="w-full bg-slate-205 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-indigo-500 h-full rounded-full transition-all duration-1000"
                      style={{ width: `${(scores.quality / 30) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Score 3 */}
                <div className="space-y-1.5 bg-slate-50/50 p-3 rounded-xl border border-slate-155">
                  <div className="flex justify-between items-center text-[11px] text-slate-500 font-medium">
                    <span>3. 缺陷审查得分</span>
                    <span className="text-slate-800 font-bold">{scores.reasoning} <span className="text-slate-400 font-normal">/ 40</span></span>
                  </div>
                  <div className="w-full bg-slate-205 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-purple-550 h-full rounded-full transition-all duration-1000"
                      style={{ width: `${(scores.reasoning / 40) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* BOTTOM MSG */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 text-center space-y-4 shadow-sm">
          <p className="text-xs text-slate-600 max-w-lg mx-auto leading-relaxed">
            本次「Notice and Consent」审查挑战到此告一段落。相信您已掌握识别隐私声明缺陷的核心能力。下一步，让我们将这些知识应用到实际工作中。
          </p>
        </div>
      </div>
    </div>
  );
}
