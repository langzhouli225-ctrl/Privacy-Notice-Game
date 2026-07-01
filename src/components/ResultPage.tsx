import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Clock, CheckCircle, XCircle, AlertTriangle, ChevronRight, Info, ShieldAlert, ArrowRight, Lock, BookOpen, FileCheck, AlertCircle } from 'lucide-react';
import { MODULE_METADATA, standardSections } from '../data/resultData';

interface ResultPageProps {
  userName: string;
  scores: {
    final: number;
    identification: number;
    quality: number;
    reasoning: number;
  };
  placements: Record<string, string>;
  qualityJudgements: Record<string, 'yes' | 'no' | ''>;
  reasonSelections: Record<string, string[]>;
  durationSeconds: number;
  onRestart?: () => void;
}

export default function ResultPage({
  userName,
  scores,
  placements,
  qualityJudgements,
  reasonSelections,
  durationSeconds
}: ResultPageProps) {
  const [activeTab, setActiveTab] = useState<'explanations' | 'standard'>('explanations');
  const [activeSection, setActiveSection] = useState<string>('register_consent');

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

  // Error checking logic
  const getErrorsForModule = (id: string) => {
    const isRegister = id === 'register_page';
    const isSecurity = id === 'security_protection';

    let hasPlacementError = false;
    let hasJudgementError = false;
    let hasReasoningError = false;

    // 1. Placement Check (exclude register_page)
    if (!isRegister) {
      const correctDropZone = isSecurity ? 'missing_zone' : 
        id === 'collection' ? 'section_a' :
        id === 'purpose' ? 'section_b' :
        id === 'entrust_share_transfer_disclosure' ? 'section_c' :
        id === 'cross_border_transfer' ? 'section_d' :
        id === 'retention' ? 'section_e' :
        id === 'rights' ? 'section_f' :
        id === 'contact' ? 'section_g' : '';
      
      const userPlacement = placements ? placements[id] : '';
      if (userPlacement !== correctDropZone) {
        hasPlacementError = true;
      }
    }

    // 2. Judgement & Reasoning Check (exclude security_protection)
    if (!isSecurity) {
      const correctIsOnline = isRegister ? 'yes' :
        id === 'collection' ? 'no' :
        id === 'purpose' ? 'no' :
        id === 'entrust_share_transfer_disclosure' ? 'yes' :
        id === 'cross_border_transfer' ? 'yes' :
        id === 'retention' ? 'no' :
        id === 'rights' ? 'yes' :
        id === 'contact' ? 'yes' : 'yes';

      const userJudgement = qualityJudgements ? qualityJudgements[id] : '';
      if (userJudgement !== correctIsOnline) {
        hasJudgementError = true;
      }

      const correctReasons = isRegister ? [] :
        id === 'collection' ? ['B'] :
        id === 'purpose' ? ['C'] :
        id === 'entrust_share_transfer_disclosure' ? [] :
        id === 'cross_border_transfer' ? [] :
        id === 'retention' ? ['B'] :
        id === 'rights' ? [] :
        id === 'contact' ? [] : [];

      const wrongReasons = isRegister ? ['A', 'B', 'C'] :
        id === 'collection' ? ['A', 'C'] :
        id === 'purpose' ? ['A', 'B'] :
        id === 'entrust_share_transfer_disclosure' ? ['A', 'B', 'C'] :
        id === 'cross_border_transfer' ? ['A', 'B', 'C'] :
        id === 'retention' ? ['A', 'C'] :
        id === 'rights' ? ['A', 'B', 'C'] :
        id === 'contact' ? ['A', 'B', 'C'] : [];

      const userSelected = reasonSelections ? (reasonSelections[id] || []) : [];

      // Check reasoning correctness
      if (correctIsOnline === 'no') {
        const allCorrectSelected = correctReasons.every((r: string) => userSelected.includes(r));
        const hasWrongSelected = userSelected.some((r: string) => wrongReasons.includes(r));
        if (!allCorrectSelected || hasWrongSelected) {
          hasReasoningError = true;
        }
      } else {
        if (userSelected.length > 0) {
          hasReasoningError = true;
        }
      }
    }

    const isCompletelyCorrect = !hasPlacementError && !hasJudgementError && !hasReasoningError;

    return {
      isCompletelyCorrect,
      hasPlacementError,
      hasJudgementError,
      hasReasoningError
    };
  };

  const getLabelAndColor = (id: string, errors: { hasPlacementError: boolean, hasJudgementError: boolean, hasReasoningError: boolean }) => {
    if (errors.hasPlacementError) {
      return { label: '章节放置错误', color: 'bg-rose-50 border border-rose-200 text-rose-700 font-semibold' };
    }
    if (errors.hasJudgementError) {
      return { label: '判断错误', color: 'bg-amber-50 border border-amber-200 text-amber-700 font-semibold' };
    }
    if (errors.hasReasoningError) {
      const isRegister = id === 'register_page';
      const userSelected = reasonSelections ? (reasonSelections[id] || []) : [];
      
      const correctReasons = isRegister ? [] :
        id === 'collection' ? ['B'] :
        id === 'purpose' ? ['C'] :
        id === 'entrust_share_transfer_disclosure' ? [] :
        id === 'cross_border_transfer' ? [] :
        id === 'retention' ? ['B'] :
        id === 'rights' ? [] :
        id === 'contact' ? [] : [];

      const wrongReasons = isRegister ? ['A', 'B', 'C'] :
        id === 'collection' ? ['A', 'C'] :
        id === 'purpose' ? ['A', 'B'] :
        id === 'entrust_share_transfer_disclosure' ? ['A', 'B', 'C'] :
        id === 'cross_border_transfer' ? ['A', 'B', 'C'] :
        id === 'retention' ? ['A', 'C'] :
        id === 'rights' ? ['A', 'B', 'C'] :
        id === 'contact' ? ['A', 'B', 'C'] : [];

      const hasWrongSelected = userSelected.some((r: string) => wrongReasons.includes(r));
      const anyCorrectSelected = correctReasons.some((r: string) => userSelected.includes(r));
      const allCorrectSelected = correctReasons.every((r: string) => userSelected.includes(r));

      if (hasWrongSelected) {
        return { label: '误选原因', color: 'bg-red-50 border border-red-200 text-red-700 font-semibold' };
      }
      if (anyCorrectSelected && !allCorrectSelected) {
        return { label: '漏选原因', color: 'bg-orange-50 border border-orange-200 text-orange-700 font-semibold' };
      }
      return { label: '需复盘', color: 'bg-purple-50 border border-purple-200 text-purple-700 font-semibold' };
    }
    return { label: '需复盘', color: 'bg-purple-50 border border-purple-200 text-purple-700 font-semibold' };
  };

  const zoneNames: Record<string, string> = {
    section_a: '章节 A (我们收集哪些您的个人信息)',
    section_b: '章节 B (我们如何使用您的个人信息)',
    section_c: '章节 C (我们如何委托处理、共享、转让、公开披露您的个人信息)',
    section_d: '章节 D (您的个人信息如何在全球范围转移)',
    section_e: '章节 E (我们如何存储您的个人信息)',
    section_f: '章节 F (如何行使您的权利)',
    section_g: '章节 G (如何联系我们)',
    missing_zone: '缺失的关键章节区域'
  };

  const getUserReasonsText = (id: string) => {
    const userSelected = reasonSelections ? (reasonSelections[id] || []) : [];
    if (userSelected.length === 0) return ['未选择任何原因'];
    const metadata = MODULE_METADATA[id];
    if (!metadata || !metadata.allReasons) return ['未选择任何原因'];
    
    return userSelected.map((sid: string) => {
      const rItem = metadata.allReasons.find(r => r.id === sid);
      return rItem ? rItem.text : sid;
    });
  };

  // Get failed modules
  const failedModules = Object.keys(MODULE_METADATA).filter(id => {
    const err = getErrorsForModule(id);
    return !err.isCompletelyCorrect;
  });

  // Handle smooth scrolling for Tab 2
  const scrollToSection = (id: string) => {
    const el = document.getElementById(`sec_${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  // Scroll active section listener for Tab 2
  useEffect(() => {
    if (activeTab !== 'standard') return;

    const handleScroll = () => {
      const sectionIds = [
        'register_consent',
        'intro',
        'collection',
        'purpose',
        'entrust_share_transfer_disclosure',
        'cross_border_transfer',
        'security_protection',
        'retention',
        'rights',
        'contact',
        'policy_update'
      ];

      let currentActive = 'register_consent';
      for (const id of sectionIds) {
        const el = document.getElementById(`sec_${id}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top < 180 && rect.bottom > 100) {
            currentActive = id;
            break;
          }
        }
      }
      setActiveSection(currentActive);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeTab]);

  return (
    <div id="result_page_root" className="min-h-screen bg-slate-50 text-slate-800 p-4 md:p-8 font-sans selection:bg-indigo-500/10 selection:text-indigo-900">
      {/* Container */}
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header decoration */}
        <div id="result_header_decor" className="flex justify-between items-center pb-4 border-b border-slate-200">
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
          id="hero_certificate_block"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-lg relative overflow-hidden"
        >
          {/* Subtle decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 rounded-full blur-2xl pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 relative z-10">
            {/* Left circular target medal score chart */}
            <div className="md:col-span-4 flex flex-col items-center justify-center bg-slate-50 rounded-2xl p-6 border border-slate-200">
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
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-200 text-xs mt-6">
                {/* Score 1 */}
                <div className="space-y-1.5 bg-slate-50/50 p-3 rounded-xl border border-slate-200">
                  <div className="flex justify-between items-center text-[11px] text-slate-500 font-medium">
                    <span>1. 结构识别得分</span>
                    <span className="text-slate-800 font-bold">{scores.identification} <span className="text-slate-400 font-normal">/ 40</span></span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-indigo-500 h-full rounded-full transition-all duration-1000"
                      style={{ width: `${(scores.identification / 40) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Score 2 */}
                <div className="space-y-1.5 bg-slate-50/50 p-3 rounded-xl border border-slate-200">
                  <div className="flex justify-between items-center text-[11px] text-slate-500 font-medium">
                    <span>2. 上线裁决得分</span>
                    <span className="text-slate-800 font-bold">{scores.quality} <span className="text-slate-400 font-normal">/ 40</span></span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-indigo-500 h-full rounded-full transition-all duration-1000"
                      style={{ width: `${(scores.quality / 40) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Score 3 */}
                <div className="space-y-1.5 bg-slate-50/50 p-3 rounded-xl border border-slate-200">
                  <div className="flex justify-between items-center text-[11px] text-slate-500 font-medium">
                    <span>3. 缺陷审查得分</span>
                    <span className="text-slate-800 font-bold">{scores.reasoning} <span className="text-slate-400 font-normal">/ 20</span></span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-purple-650 bg-purple-600 h-full rounded-full transition-all duration-1000"
                      style={{ width: `${(scores.reasoning / 20) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* TABS HEADER AREA */}
        <div id="tabs_header_container" className="border-b border-slate-200 pb-px">
          <div className="flex space-x-6">
            <button
              id="tab_explanations_btn"
              onClick={() => setActiveTab('explanations')}
              className={`pb-3 text-sm font-bold border-b-2 transition-all duration-200 relative ${
                activeTab === 'explanations'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              答案解析
              {failedModules.length > 0 && (
                <span className="ml-1.5 bg-indigo-100 text-indigo-700 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {failedModules.length} 个不符项
                </span>
              )}
            </button>
            <button
              id="tab_standard_btn"
              onClick={() => setActiveTab('standard')}
              className={`pb-3 text-sm font-bold border-b-2 transition-all duration-200 ${
                activeTab === 'standard'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              标准修订版隐私声明和注册页
            </button>
          </div>
        </div>

        {/* TAB 1: ANSWER EXPLANATIONS */}
        {activeTab === 'explanations' && (
          <motion.div
            id="tab_content_explanations"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {failedModules.length === 0 ? (
              <div id="explanations_empty_state" className="bg-emerald-50/50 border border-emerald-100 rounded-3xl p-8 text-center max-w-lg mx-auto my-6 space-y-4">
                <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
                <h4 className="text-base font-bold text-emerald-800">完美合规通关！</h4>
                <p className="text-xs text-emerald-600 leading-relaxed">
                  本轮审查未发现错误项。您已准确识别本任务中的关键 Notice & Consent 风险。
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="bg-amber-50/50 border border-amber-100 rounded-xl p-4 flex items-start space-x-3 text-xs text-amber-800">
                  <Info className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">复盘提示</p>
                    <p className="mt-0.5 leading-relaxed">
                      下方展示了您在本次审查中判定错误、遗漏或多选原因的评估模块。请对照标准答案及编写要求进行复盘。
                    </p>
                  </div>
                </div>

                {failedModules.map(id => {
                  const errors = getErrorsForModule(id);
                  const status = getLabelAndColor(id, errors);
                  const metadata = MODULE_METADATA[id];

                  const isRegister = id === 'register_page';
                  const isSecurity = id === 'security_protection';

                  return (
                    <div
                      key={id}
                      id={`error_card_${id}`}
                      className="bg-white border border-slate-200 rounded-2xl p-5 md:p-6 shadow-sm space-y-4 transition-all hover:border-slate-300"
                    >
                      {/* Header */}
                      <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-100 pb-3">
                        <h3 className="font-bold text-slate-900 text-sm md:text-base">
                          {metadata?.name}
                        </h3>
                        <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider ${status.color}`}>
                          {status.label}
                        </span>
                      </div>

                      {/* Content Comparison */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        {/* User Answer */}
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3">
                          <h4 className="font-bold text-slate-800 border-b border-slate-200/60 pb-1.5 flex items-center space-x-1">
                            <span className="text-rose-500">【您的答案】</span>
                          </h4>
                          
                          <div className="space-y-2">
                            {!isRegister && (
                              <p>
                                <span className="text-slate-500 font-semibold">放置位置：</span>
                                <span className="font-medium text-slate-800">
                                  {placements && placements[id] ? (zoneNames[placements[id]] || placements[id]) : '未放置'}
                                </span>
                              </p>
                            )}
                            {!isSecurity && (
                              <>
                                <p>
                                  <span className="text-slate-500 font-semibold">是否可上线：</span>
                                  <span className={`font-bold ${qualityJudgements?.[id] === 'yes' ? 'text-emerald-600' : qualityJudgements?.[id] === 'no' ? 'text-rose-600' : 'text-slate-400'}`}>
                                    {qualityJudgements?.[id] === 'yes' ? '是，可以上线' : qualityJudgements?.[id] === 'no' ? '否，需要修改' : '未选择'}
                                  </span>
                                </p>
                                <div className="space-y-1">
                                  <span className="text-slate-500 font-semibold block">需要修改/优化的原因：</span>
                                  <ul className="list-disc pl-4 space-y-1 text-slate-700">
                                    {getUserReasonsText(id).map((t, i) => (
                                      <li key={i}>{t}</li>
                                    ))}
                                  </ul>
                                </div>
                              </>
                            )}
                            {isSecurity && (
                              <p className="text-[11px] text-slate-400 italic">
                                注：该缺失章节不参与线上裁决和原因选择。
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Standard Answer */}
                        <div className="bg-indigo-50/20 rounded-xl p-4 border border-indigo-100/50 space-y-3">
                          <h4 className="font-bold text-indigo-900 border-b border-indigo-100/40 pb-1.5 flex items-center space-x-1">
                            <span className="text-indigo-600">【标准答案】</span>
                          </h4>

                          <div className="space-y-2 text-indigo-950">
                            {!isRegister && (
                              <p>
                                <span className="text-indigo-700/80 font-semibold">标准位置：</span>
                                <span className="font-semibold text-indigo-900">
                                  {metadata?.correctPosition}
                                </span>
                              </p>
                            )}
                            {!isSecurity && (
                              <>
                                <p>
                                  <span className="text-indigo-700/80 font-semibold">是否可上线：</span>
                                  <span className="font-bold text-indigo-900">
                                    {metadata?.correctIsOnline}
                                  </span>
                                </p>
                                <div className="space-y-1">
                                  <span className="text-indigo-700/80 font-semibold block">需要修改的原因：</span>
                                  {metadata?.correctReasons && metadata.correctReasons.length > 0 ? (
                                    <ul className="list-disc pl-4 space-y-1 text-indigo-900 font-medium">
                                      {metadata.correctReasons.map((r, idx) => (
                                        <li key={idx}>{r}</li>
                                      ))}
                                    </ul>
                                  ) : (
                                    <span className="text-slate-500 font-medium">无缺陷</span>
                                  )}
                                </div>
                              </>
                            )}
                            {isSecurity && (
                              <p className="text-[11px] text-indigo-600 italic">
                                该章节已正确归类为缺失章节。无需额外进行线上合规抉择或勾选缺陷原因。
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Reasons explanation & Writing requirements */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-3 border-t border-slate-100 text-xs">
                        {/* Explanation */}
                        <div className="md:col-span-7 bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2">
                          <h5 className="font-bold text-slate-800 flex items-center space-x-1.5">
                            <span>【原因解析】</span>
                          </h5>
                          <p className="text-slate-600 leading-relaxed">
                            {metadata?.reasonAnalysis}
                          </p>
                        </div>

                        {/* Requirements */}
                        <div className="md:col-span-5 bg-indigo-50/10 rounded-xl p-4 border border-indigo-100/30 space-y-2">
                          <h5 className="font-bold text-slate-800 flex items-center space-x-1.5">
                            <span>【对应编写要求】</span>
                          </h5>
                          <ul className="list-disc pl-4 space-y-1.5 text-slate-600">
                            {metadata?.writingRequirements.map((req, i) => (
                              <li key={i} className="leading-normal">{req}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}

        {/* TAB 2: STANDARD REVISED PRIVACY NOTICE */}
        {activeTab === 'standard' && (
          <motion.div
            id="tab_content_standard"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8"
          >
            {/* Desktop Left-side fixed Navigation list */}
            <div className="hidden md:block md:col-span-3">
              <div className="sticky top-24 space-y-1 border-l border-slate-200 pl-3 py-1">
                {standardSections.map(sec => (
                  <button
                    key={sec.id}
                    id={`nav_btn_${sec.id}`}
                    onClick={() => scrollToSection(sec.id)}
                    className={`w-full text-left text-[11px] font-bold py-2 px-3 rounded-lg transition-all ${
                      activeSection === sec.id
                        ? 'text-indigo-600 bg-indigo-50/70 border-l-2 border-indigo-600 -ml-[13px]'
                        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    {sec.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Top Horizontal Scroll navigation */}
            <div className="md:hidden col-span-12 flex space-x-2 overflow-x-auto pb-2 scrollbar-none sticky top-0 bg-slate-50 z-20 py-2 border-b border-slate-200 -mx-4 px-4">
              {standardSections.map(sec => (
                <button
                  key={sec.id}
                  id={`m_nav_btn_${sec.id}`}
                  onClick={() => scrollToSection(sec.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all shrink-0 ${
                    activeSection === sec.id
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-white text-slate-500 border border-slate-200'
                  }`}
                >
                  {sec.title}
                </button>
              ))}
            </div>

            {/* Right content display list */}
            <div className="col-span-12 md:col-span-9 space-y-10 pb-20">
              {standardSections.map(sec => (
                <div
                  key={sec.id}
                  id={`sec_${sec.id}`}
                  className="bg-white border border-slate-200 rounded-2xl p-5 md:p-6 shadow-sm space-y-5 transition-all scroll-mt-24 hover:border-slate-300"
                >
                  {/* Title */}
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <h3 className="font-extrabold text-slate-900 text-sm md:text-base flex items-center flex-wrap gap-2">
                      <span>{sec.title}</span>
                      {sec.id === 'register_consent' && (
                        <span className="inline-flex items-center gap-1 text-xs font-normal text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-full">
                          ⓘ 如发生个人信息出境
                        </span>
                      )}
                    </h3>
                  </div>

                  {/* Body Content */}
                  <div className="space-y-4">
                    {sec.content}
                  </div>

                  {/* Callout box of writing requirements */}
                  <div className="bg-indigo-50/30 border border-indigo-100/50 rounded-xl p-4 text-xs space-y-2">
                    <h4 className="font-bold text-indigo-900 flex items-center space-x-1.5">
                      <FileCheck className="w-4 h-4 text-indigo-600 shrink-0" />
                      <span>💡 编写要求</span>
                    </h4>
                    <ul className="list-disc pl-4 space-y-1.5 text-indigo-950 font-medium leading-relaxed">
                      {sec.writingRequirements.map((req, idx) => (
                        <li key={idx}>{req}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* FOOTER MESSAGE (No Buttons) */}
        <div id="result_footer_notes" className="bg-white border border-slate-200 rounded-3xl p-6 text-center space-y-4 shadow-sm">
          <p className="text-xs text-slate-600 max-w-lg mx-auto leading-relaxed">
            本次「Notice and Consent」审查挑战到此告一段落。相信您已掌握识别隐私声明缺陷的核心能力。下一步，让我们将这些知识应用到实际工作中。
          </p>
        </div>
      </div>
    </div>
  );
}
