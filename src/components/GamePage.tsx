import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, 
  HelpCircle, 
  CheckCircle, 
  AlertTriangle, 
  X, 
  Smartphone, 
  ChevronRight, 
  ChevronDown,
  ChevronUp,
  Wifi, 
  Battery, 
  Signal,
  ArrowRight, 
  RotateCcw,
  Sparkles,
  RefreshCw,
  FileText
} from 'lucide-react';
import { ChapterId, DropZoneId, Chapter, GameState } from '../types';
import { chaptersList, dropZonesMapping } from '../data/chapters';

// Core scoring functions required by instructions
export function calculateIdentificationScore(placements: Record<ChapterId, DropZoneId | ''>): number {
  let score = 0;
  const weight = 3.75; // 8 * 3.75 = 30
  chaptersList.forEach(ch => {
    if (placements[ch.id] === ch.correctDropZone) {
      score += weight;
    }
  });
  return Number(score.toFixed(4));
}

export function calculateQualityScore(
  qualityJudgements: Record<ChapterId, 'yes' | 'no' | ''>,
  placements: Record<ChapterId, DropZoneId | ''>,
  registerJudgement: 'yes' | 'no' | ''
): number {
  let score = 0;
  const weight = 3.75; // 8 items in total, each 3.75 points
  
  // 1. Chapters (excluding 'security_protection')
  chaptersList.forEach(ch => {
    if (ch.id === 'security_protection') return;
    if (qualityJudgements[ch.id] === ch.correctIsOnline) {
      score += weight;
    }
  });

  // 2. Registration Page (Correct is 'no')
  if (registerJudgement === 'no') {
    score += weight;
  }

  return Number(score.toFixed(4));
}

export function calculateReasoningScore(
  reasonSelections: Record<ChapterId, string[]>,
  placements: Record<ChapterId, DropZoneId | ''>,
  registerReasonSelections: string[]
): number {
  let totalScore = 0;
  const weight = 40 / 6; // 6 items in total, each 6.6667 points

  // 1. Target Chapters with 'no' (excluding 'security_protection')
  const noChapters = chaptersList.filter(ch => ch.correctIsOnline === 'no' && ch.id !== 'security_protection');

  noChapters.forEach(ch => {
    const selected = reasonSelections[ch.id] || [];
    const correctIds = ch.reasons.filter(r => r.isCorrect).map(r => r.id);
    const wrongIds = ch.reasons.filter(r => !r.isCorrect).map(r => r.id);

    const correct_total = correctIds.length;
    const wrong_total = wrongIds.length;

    if (correct_total === 0) return; // safety

    if (correct_total === 1) {
      // Single choice
      const isCorrectSelected = selected.includes(correctIds[0]);
      const hasWrongSelected = selected.some(sid => wrongIds.includes(sid));
      if (isCorrectSelected && !hasWrongSelected) {
        totalScore += weight;
      }
    } else {
      // Multi-choice
      let correct_selected = 0;
      let wrong_selected = 0;

      selected.forEach(sid => {
        if (correctIds.includes(sid)) {
          correct_selected++;
        } else if (wrongIds.includes(sid)) {
          wrong_selected++;
        }
      });

      const wrongPenalty = wrong_total > 0 ? (0.5 * wrong_selected / wrong_total) : 0;
      const itemScore = Math.max(0, (correct_selected / correct_total) - wrongPenalty) * weight;
      totalScore += itemScore;
    }
  });

  // 2. Registration Page (Correct: A, B. Incorrect: C) -> Multi-choice
  const correctIds = ['A', 'B'];
  const wrongIds = ['C'];

  let correct_selected = 0;
  let wrong_selected = 0;

  registerReasonSelections.forEach(sid => {
    if (correctIds.includes(sid)) {
      correct_selected++;
    } else if (wrongIds.includes(sid)) {
      wrong_selected++;
    }
  });

  const wrongPenalty = 0.5 * wrong_selected / 1.0; // wrong_total is 1 ('C')
  const itemScore = Math.max(0, (correct_selected / 2.0) - wrongPenalty) * weight;
  totalScore += itemScore;

  return Number(totalScore.toFixed(4));
}

export function calculateFinalScore(
  placements: Record<ChapterId, DropZoneId | ''>,
  qualityJudgements: Record<ChapterId, 'yes' | 'no' | ''>,
  reasonSelections: Record<ChapterId, string[]>,
  registerJudgement: 'yes' | 'no' | '',
  registerReasonSelections: string[]
): { final: number; identification: number; quality: number; reasoning: number } {
  const identification = calculateIdentificationScore(placements);
  const quality = calculateQualityScore(qualityJudgements, placements, registerJudgement);
  const reasoning = calculateReasoningScore(reasonSelections, placements, registerReasonSelections);
  const final = Math.min(100, Number((identification + quality + reasoning).toFixed(1)));
  return {
    final,
    identification: Number(identification.toFixed(1)),
    quality: Number(quality.toFixed(1)),
    reasoning: Number(reasoning.toFixed(1))
  };
}

const renderBody = (text: string, isSectionA: boolean) => {
  // First, remove all asterisks (*)
  const cleanText = text.replace(/\*/g, '');
  
  if (isSectionA) {
    const parts = cleanText.split('家族病史');
    return (
      <span>
        {parts.map((part, i) => (
          <span key={i}>
            {part}
            {i < parts.length - 1 && <span className="font-bold text-slate-905">家族病史</span>}
          </span>
        ))}
      </span>
    );
  }
  return cleanText;
};

interface GamePageProps {
  userName: string;
  onGameSubmit: (scores: any, placements: any, qualityJudgements: any, reasonSelections: any, totalSeconds: number) => void;
}

export default function GamePage({ userName, onGameSubmit }: GamePageProps) {
  // Game states setup
  const [placements, setPlacements] = useState<Record<ChapterId, DropZoneId | ''>>({
    collection: '',
    purpose: '',
    entrust_share_transfer_disclosure: '',
    cross_border_transfer: '',
    security_protection: '',
    retention: '',
    rights: '',
    contact: ''
  });

  const [registerJudgement, setRegisterJudgement] = useState<'yes' | 'no' | ''>('');
  const [registerReasonSelections, setRegisterReasonSelections] = useState<string[]>([]);
  const [registerAudited, setRegisterAudited] = useState<boolean>(false);

  const [qualityJudgements, setQualityJudgements] = useState<Record<ChapterId, 'yes' | 'no' | ''>>({
    collection: '',
    purpose: '',
    entrust_share_transfer_disclosure: '',
    cross_border_transfer: '',
    security_protection: '',
    retention: '',
    rights: '',
    contact: ''
  });

  const [reasonSelections, setReasonSelections] = useState<Record<ChapterId, string[]>>({
    collection: [],
    purpose: [],
    entrust_share_transfer_disclosure: [],
    cross_border_transfer: [],
    security_protection: [],
    retention: [],
    rights: [],
    contact: []
  });

  const [activeElement, setActiveElement] = useState<ChapterId | null>(null);
  const [completedElements, setCompletedElements] = useState<ChapterId[]>([]);
  
  // Selection state for click-to-place UX
  const [selectedDeckCard, setSelectedDeckCard] = useState<ChapterId | null>(null);

  // Collapsible Banner state (defaults to closed, with flashing glow/alert to expand)
  const [isBannerExpanded, setIsBannerExpanded] = useState(false);

  // Modal dialog states
  const [showIntroduction, setShowIntroduction] = useState(true);
  const [validationErrors, setValidationErrors] = useState<{
    missingPlacements: string[];
    missingJudgements: string[];
    missingReasons: string[];
  } | null>(null);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);

  // Time tracker
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (showIntroduction) return;
    const timer = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [showIntroduction]);

  // Prevent browser default behavior of opening a new tab on drop outside dropzones
  useEffect(() => {
    const preventDefault = (e: DragEvent) => {
      e.preventDefault();
    };
    document.addEventListener('dragover', preventDefault);
    document.addEventListener('drop', preventDefault);
    return () => {
      document.removeEventListener('dragover', preventDefault);
      document.removeEventListener('drop', preventDefault);
    };
  }, []);

  // Progress helpers
  const totalChapters = chaptersList.length;
  const placedCount = Object.values(placements).filter(Boolean).length;
  const judgedCount = completedElements.length;

  const currentStatusMsg = 
    placedCount === 0 
      ? '待审查' 
      : placedCount < totalChapters || judgedCount < totalChapters 
        ? '审查中' 
        : '可提交';

  // Drag and drop event handlers (HTML5 API)
  const handleDragStart = (e: React.DragEvent, id: ChapterId) => {
    e.dataTransfer.setData('text/plain', id);
    setSelectedDeckCard(id); // Keep synced for click-to-place too
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, zoneId: DropZoneId) => {
    e.preventDefault();
    const chapterId = e.dataTransfer.getData('text/plain') as ChapterId;
    if (chapterId) {
      placeChapter(chapterId, zoneId);
    }
  };

  // Central placing controller supporting drag & click-to-place
  const placeChapter = (chapterId: ChapterId, zoneId: DropZoneId) => {
    // Check if another card is already in this zone, remove it first
    const previousOccupant = (Object.keys(placements) as ChapterId[]).find(
      key => placements[key] === zoneId && key !== chapterId
    );

    setPlacements(prev => {
      const updated = { ...prev };
      // Clear original placement of this chapter if it was placed elsewhere
      updated[chapterId] = zoneId;
      if (previousOccupant) {
        updated[previousOccupant] = '';
      }
      return updated;
    });

    // Auto focus the placed chapter in the Risk panel
    setActiveElement(chapterId);
    setSelectedDeckCard(null); // Clear active selection

    // Clean up judgement completion status for the previous occupant if it got kicked out
    if (previousOccupant) {
      setCompletedElements(prev => prev.filter(id => id !== previousOccupant));
    }

    // Auto complete security_protection ONLY when placed in 'missing_zone'
    if (chapterId === 'security_protection') {
      if (zoneId === 'missing_zone') {
        setCompletedElements(prev => {
          if (!prev.includes('security_protection')) {
            return [...prev, 'security_protection'];
          }
          return prev;
        });
      } else {
        setCompletedElements(prev => prev.filter(id => id !== 'security_protection'));
      }
    }
  };

  const removePlacement = (chapterId: ChapterId) => {
    setPlacements(prev => ({
      ...prev,
      [chapterId]: ''
    }));
    // Remove from completed if we take it out
    setCompletedElements(prev => prev.filter(id => id !== chapterId));
    if (activeElement === chapterId) {
      setActiveElement(null);
    }
    setSelectedDeckCard(null);
  };

  const handleCardClickInDeck = (id: ChapterId) => {
    if (selectedDeckCard === id) {
      setSelectedDeckCard(null); // Toggle off
    } else {
      setSelectedDeckCard(id);
    }
  };

  const handleZoneClickToPlace = (zoneId: DropZoneId) => {
    if (selectedDeckCard) {
      placeChapter(selectedDeckCard, zoneId);
    }
  };

  // Risk Audit handlers
  const handleIsOnlineChange = (chapterId: ChapterId, value: 'yes' | 'no') => {
    setQualityJudgements(prev => ({
      ...prev,
      [chapterId]: value
    }));

    // Requirement: “当用户将'否，需要修改'改为'是，可以上线'时，自动清空该章节原因选择”
    if (value === 'yes') {
      setReasonSelections(prev => ({
        ...prev,
        [chapterId]: []
      }));
    }
  };

  const handleReasonToggle = (chapterId: ChapterId, reasonId: string) => {
    const ch = chaptersList.find(c => c.id === chapterId);
    if (!ch) return;
    const isMultiSelect = ch.id !== 'security_protection' && ch.reasons.filter(r => r.isCorrect).length > 1;

    setReasonSelections(prev => {
      const current = prev[chapterId] || [];
      let updated: string[];
      if (isMultiSelect) {
        updated = current.includes(reasonId)
          ? current.filter(id => id !== reasonId)
          : [...current, reasonId];
      } else {
        updated = current.includes(reasonId) ? [] : [reasonId];
      }
      return {
        ...prev,
        [chapterId]: updated
      };
    });
  };

  const saveJudgement = (chapterId: ChapterId) => {
    // Check if filled
    const judgementFill = qualityJudgements[chapterId];
    if (!judgementFill) return;

    if (judgementFill === 'no' && (!reasonSelections[chapterId] || reasonSelections[chapterId].length === 0)) {
      // Must select at least 1 reason if NO.
      alert('请选择至少一个需要修改的原因。');
      return;
    }

    if (!completedElements.includes(chapterId)) {
      setCompletedElements(prev => [...prev, chapterId]);
    }
  };

  // Validation function
  const validateBeforeSubmit = (state: {
    placements: Record<ChapterId, DropZoneId | ''>;
    qualityJudgements: Record<ChapterId, 'yes' | 'no' | ''>;
    reasonSelections: Record<ChapterId, string[]>;
  }) => {
    const missingPlacements: string[] = [];
    const missingJudgements: string[] = [];
    const missingReasons: string[] = [];

    chaptersList.forEach(ch => {
      // 1. Placements check
      if (!state.placements[ch.id]) {
        missingPlacements.push(ch.title);
      }

      // 2. Judgements and Reasons check (exclude security_protection)
      if (ch.id !== 'security_protection') {
        if (!completedElements.includes(ch.id)) {
          missingJudgements.push(ch.title);
        }

        // 3. Reasons check - if answered "no, modification is needed" but have no reasons selected
        if (state.qualityJudgements[ch.id] === 'no' && (!state.reasonSelections[ch.id] || state.reasonSelections[ch.id].length === 0)) {
          missingReasons.push(ch.title);
        }
      }
    });

    // Check registration page audit
    if (!registerAudited) {
      missingJudgements.push('小程序注册页合规审查');
    }
    if (registerJudgement === 'no' && registerReasonSelections.length === 0) {
      missingReasons.push('小程序注册页合规审查 (未选择缺陷/优化原因)');
    }

    return {
      missingPlacements,
      missingJudgements,
      missingReasons
    };
  };

  const handleSubmitClick = () => {
    const errors = validateBeforeSubmit({
      placements,
      qualityJudgements,
      reasonSelections
    });

    if (errors.missingPlacements.length > 0 || errors.missingJudgements.length > 0 || errors.missingReasons.length > 0) {
      setValidationErrors(errors);
    } else {
      setShowConfirmSubmit(true);
    }
  };

  const handleFinalConfirmSubmit = () => {
    setShowConfirmSubmit(false);
    const scoreState = calculateFinalScore(
      placements,
      qualityJudgements,
      reasonSelections,
      registerJudgement,
      registerReasonSelections
    );
    // Package registration audit responses into qualityJudgements and reasonSelections to pass downstream seamlessly
    const extendedQualityJudgements = { ...qualityJudgements, register_page: registerJudgement };
    const extendedReasonSelections = { ...reasonSelections, register_page: registerReasonSelections };
    onGameSubmit(scoreState, placements, extendedQualityJudgements, extendedReasonSelections, seconds);
  };

  // Help format seconds: Xm Ys
  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins}分${secs}秒`;
  };

  // Render variables
  const unplacedDeck = chaptersList.filter(ch => !placements[ch.id]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900 pb-12">
      
      {/* Introduction Modal at start */}
      <AnimatePresence>
        {showIntroduction && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white border border-slate-200 rounded-2xl max-w-xl w-full p-6 md:p-8 shadow-2xl relative text-slate-800"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2.5 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-xl text-white shadow-lg">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 tracking-wide">
                  紧急隐私审查任务
                </h3>
              </div>

              <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
                <p>
                  亲爱的 <strong>{userName}</strong> (Privacy Champion)：
                </p>
                <p>
                  My Wellbeing 小程序即将上线。该项目将用于员工健康自评，并根据评估结果设计健康支持计划。
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-2 text-xs">
                  <p className="font-semibold text-slate-800">
                    🔍 您的审查任务：
                  </p>
                  <ol className="list-decimal list-inside space-y-1.5 text-slate-600">
                    <li>
                      <span className="font-semibold">恢复隐私声明结构</span>：将右侧8个写有章节名称的卡片根据其正文段落，拖拽到中间的隐私声明对应占位中，如果段落缺失，请拖至专门的「缺失的关键章节」区域。
                    </li>
                    <li>
                      <span className="font-semibold">识别声明中的缺陷/优化项</span>：选中章节后，在右下角缺陷审查/优化面板判断该章节正文是否符合 <strong>Notice & Consent (告知同意)</strong> 合规要求。如果需要修改，请选择需要修改/优化的原因。
                    </li>
                    <li>
                      <span className="font-semibold">识别注册页中的缺陷/优化项</span>：选中章节后，在左下角审查面板判断该注册页是否符合 <strong>Notice & Consent (告知同意)</strong> 合规要求。如果需要修改，请选择需要修改/优化的原因。
                    </li>
                  </ol>
                </div>
              </div>

              <div className="mt-6">
                <button
                  id="start-review-mission-btn"
                  onClick={() => setShowIntroduction(false)}
                  className="w-full py-3 px-5 bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-md"
                >
                  我已经充分理解任务：开始审查
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Submit Warning Modal (Incomplete Actions) */}
      <AnimatePresence>
        {validationErrors && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full p-6 md:p-8 shadow-2xl relative text-slate-800"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-3 text-yellow-600">
                  <AlertTriangle className="w-6 h-6 animate-pulse" />
                  <h3 className="text-lg md:text-xl font-bold tracking-wide text-slate-900">
                    审查任务尚未完成
                  </h3>
                </div>
                <button
                  id="close-validation-modal-cross"
                  onClick={() => setValidationErrors(null)}
                  className="text-slate-400 hover:text-slate-600 p-1 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-sm text-slate-700">
                <p className="mb-4 text-slate-605">
                  您提交的审查报告存在一些未填写或未放置的合规任务，需要完成以下全部任务才能进行最终发布审查：
                </p>

                <div className="space-y-3.5">
                  {validationErrors.missingPlacements.length > 0 && (
                    <div className="p-3.5 bg-red-50 border border-red-100 rounded-xl">
                      <span className="font-semibold text-red-650 block mb-1">
                        📌 请继续向隐私声明/缺失的关键章节中拖拽章节标题：
                      </span>
                      <p className="text-xs text-slate-550">
                        {validationErrors.missingPlacements.join('、 ')}
                      </p>
                    </div>
                  )}

                  {validationErrors.missingJudgements.length > 0 && (
                    <div className="p-3.5 bg-amber-50 border border-amber-150 rounded-xl">
                      <span className="font-semibold text-amber-700 block mb-1">
                        ⚖️ 请在「缺陷审查/优化面板」或左侧「小程序注册页」完成上线判断（并点击保存判断）：
                      </span>
                      <p className="text-xs text-slate-550">
                        {validationErrors.missingJudgements.join('、 ')}
                      </p>
                    </div>
                  )}

                  {validationErrors.missingReasons.length > 0 && (
                    <div className="p-3.5 bg-orange-50 border border-orange-150 rounded-xl">
                      <span className="font-semibold text-orange-600 block mb-1">
                        ⚠️ 请在「缺陷审查/优化面板」或左侧「小程序注册页」选择修改原因：
                      </span>
                      <p className="text-xs text-slate-600 font-medium">
                        {validationErrors.missingReasons.join('、 ')}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  id="close-validation-modal-btn"
                  onClick={() => setValidationErrors(null)}
                  className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium rounded-xl transition-colors cursor-pointer"
                >
                  我知道了，继续审查
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* final confirmation before submit */}
      <AnimatePresence>
        {showConfirmSubmit && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 md:p-8 shadow-2xl"
            >
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                确认提交审查意见吗？
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed mb-6">
                提交后将生成评分。您将无法返回并修改您的答案，是否确认无误并提交？
              </p>

              <div className="flex space-x-3">
                <button
                  id="confirm-submit-cancel"
                  onClick={() => setShowConfirmSubmit(false)}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-medium rounded-xl transition-colors text-xs"
                >
                  继续检查
                </button>
                <button
                  id="confirm-submit-ok"
                  onClick={handleFinalConfirmSubmit}
                  className="flex-1 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white font-medium rounded-xl transition-colors text-xs font-semibold shadow-md shadow-emerald-100"
                >
                  确认提交
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Header Banner */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 space-y-3">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
            <div className="flex items-center space-x-3">
              <div className="h-8 px-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded flex items-center justify-center font-bold text-white tracking-widest text-sm shadow-md">
                SANOFI
              </div>
              <h2 className="text-base font-semibold text-slate-900 tracking-tight border-l border-slate-200 pl-3">
                My Wellbeing 紧急隐私审查任务
              </h2>
            </div>

            {/* Time elapsed ticker and collapse/expand indicator */}
            <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-end">
              <div className="flex items-center space-x-4 text-xs font-mono bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-full">
                <div className="flex items-center space-x-1.5 text-indigo-600 font-semibold">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin-slow text-indigo-505" />
                  <span>审查用时：{formatTime(seconds)}</span>
                </div>
                <div className="text-slate-500">
                  审查官：<span className="text-slate-755 font-semibold">{userName}</span>
                </div>
              </div>

              {/* Glowing and flashing expand button when closed */}
              <button
                onClick={() => setIsBannerExpanded(!isBannerExpanded)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center space-x-1 border transition-all relative select-none cursor-pointer ${
                  !isBannerExpanded && seconds < 60
                    ? 'bg-indigo-50 border-indigo-400 text-indigo-700 animate-[pulse_2s_infinite] shadow-sm'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {!isBannerExpanded ? (
                  <>
                    <ChevronDown className={`w-3.5 h-3.5 ${seconds < 60 ? 'animate-bounce' : ''}`} />
                    <span>展开背景</span>
                    {!isBannerExpanded && seconds < 60 && (
                      <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
                      </span>
                    )}
                  </>
                ) : (
                  <>
                    <ChevronUp className="w-3.5 h-3.5" />
                    <span>收起信息</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {isBannerExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeInOut' }}
                className="overflow-hidden space-y-3"
              >
                {/* Mission message banner */}
                <div className="bg-indigo-50/50 border border-indigo-100 rounded-xl p-3 flex items-start space-x-3 mt-1">
                  <div className="p-1.5 bg-indigo-100 rounded-lg text-indigo-600">
                    <ShieldAlert className="w-4 h-4" />
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed flex-1">
                    <strong>紧急任务：</strong>My Wellbeing 小程序即将上线，用于员工健康自评，并根据评估结果设计健康支持计划。上线前，作为 <strong>Privacy Champion</strong>，您需要：（1）恢复隐私声明结构；（2）识别声明和注册页中的 Notice & Consent 缺陷，完成原因诊断并提交审查意见。
                  </p>
                </div>

                {/* Progress Metrics Tracker */}
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs pt-1">
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <span className="text-slate-505">已部署章节：</span>
                      <span className="bg-indigo-50 border border-indigo-200 text-indigo-600 font-mono font-bold px-2 py-0.5 rounded">
                        {placedCount} / 8
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                       <span className="text-slate-505">已审查章节：</span>
                      <span className="bg-purple-50 border border-purple-200 text-purple-600 font-mono font-bold px-2 py-0.5 rounded">
                        {judgedCount} / 8
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-slate-505">当前任务进度：</span>
                      <span className={`px-2 py-0.5 rounded border text-[10px] uppercase font-bold tracking-wider ${
                        currentStatusMsg === '可提交' 
                          ? 'bg-emerald-50 border-emerald-250 text-emerald-705' 
                          : currentStatusMsg === '审查中' 
                            ? 'bg-amber-50 border-amber-205 text-amber-755' 
                            : 'bg-slate-100 border-slate-200 text-slate-500'
                      }`}>
                        {currentStatusMsg}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>


      {/* Main Grid: Three structural columns */}
      <main className="max-w-7xl mx-auto px-4 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 w-full flex-1">
        
        {/* COLUMN 1: LEFT SIDE Mini App Register Preview (3/12 width) */}
        <div className="lg:col-span-3 flex flex-col space-y-4">
          <div className="text-slate-500 text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 border-l-2 border-indigo-500 pl-2">
            <span>对象预览：小程序注册页</span>
          </div>

          {/* Smartphone mockup */}
          <div className="w-full bg-white rounded-3xl border-4 border-slate-200 p-2.5 shadow-xl relative overflow-hidden flex flex-col h-[460px]">
            {/* Phone speaker & camera notch */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-slate-100 rounded-b-2xl flex items-center justify-center space-x-1.5 z-20 border-b border-x border-slate-200">
              <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
              <div className="w-12 h-1 bg-slate-200 rounded-full"></div>
            </div>

            {/* Status bar mock */}
            <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 px-3 pt-4 pb-2 z-10 select-none">
              <span>09:41</span>
              <div className="flex items-center space-x-1">
                <Signal className="w-3 h-3" />
                <Wifi className="w-3 h-3" />
                <Battery className="w-3.5 h-3.5 rotate-90" />
              </div>
            </div>

            {/* Mini-app internal screen */}
            <div className="bg-slate-50 flex-1 rounded-2xl p-3 md:p-3.5 relative text-slate-800 border border-slate-100 flex flex-col justify-between shadow-inner overflow-hidden">
              {/* Header inside screen */}
              <div>
                <div className="text-center mt-1">
                  <div className="w-6 h-6 mx-auto bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-black text-[9px] flex items-center justify-center rounded-md tracking-wider shadow-sm">
                    S
                  </div>
                  <h4 className="text-[11px] font-bold text-slate-800 mt-1 font-sans">My Wellbeing</h4>
                </div>

                {/* Health & Survey Visual Placeholder */}
                <div className="mt-2 bg-gradient-to-br from-indigo-50/80 to-purple-50/80 border border-indigo-100 rounded-xl p-2 flex flex-col items-center justify-center text-center relative overflow-hidden shadow-sm h-28">
                  {/* Subtle ambient graphics */}
                  <div className="absolute -right-3 -top-3 w-10 h-10 rounded-full bg-indigo-200/20" />
                  <div className="absolute -left-4 -bottom-4 w-12 h-12 rounded-full bg-purple-200/20" />
                  
                  {/* Health self-assessment & support planning icon/graphic */}
                  <div className="relative z-10 p-1.5 bg-white rounded-full shadow-sm border border-indigo-50 text-[#7A00E6] mb-1.5 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 512 512"
                      fill="none"
                      className="w-8 h-8 animate-pulse"
                      aria-hidden="true"
                    >
                      <rect x="36" y="36" width="440" height="440" rx="96" fill="currentColor" opacity="0.08" />
                      <rect x="48" y="48" width="416" height="416" rx="88" stroke="currentColor" strokeWidth="18" />

                      <circle cx="176" cy="168" r="46" stroke="currentColor" strokeWidth="18" />
                      <path
                        d="M94 310C104 255 134 230 176 230C217 230 246 255 258 310"
                        stroke="currentColor"
                        strokeWidth="18"
                        strokeLinecap="round"
                      />
                      <path
                        d="M134 310H266"
                        stroke="currentColor"
                        strokeWidth="18"
                        strokeLinecap="round"
                      />

                      <path
                        d="M176 274C166 258 139 259 139 284C139 316 176 338 176 338C176 338 213 316 213 284C213 259 186 258 176 274Z"
                        fill="currentColor"
                        opacity="0.16"
                        stroke="currentColor"
                        strokeWidth="14"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M158 304L172 318L199 291"
                        stroke="currentColor"
                        strokeWidth="14"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      <rect
                        x="276"
                        y="118"
                        width="118"
                        height="168"
                        rx="26"
                        fill="currentColor"
                        opacity="0.10"
                        stroke="currentColor"
                        strokeWidth="16"
                      />
                      <path
                        d="M314 118C314 105 324 96 336 96C348 96 358 105 358 118"
                        stroke="currentColor"
                        strokeWidth="16"
                        strokeLinecap="round"
                      />
                      <path
                        d="M306 166L319 179L344 154"
                        stroke="currentColor"
                        strokeWidth="13"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M306 216L319 229L344 204"
                        stroke="currentColor"
                        strokeWidth="13"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M358 168H372"
                        stroke="currentColor"
                        strokeWidth="13"
                        strokeLinecap="round"
                      />
                      <path
                        d="M358 218H372"
                        stroke="currentColor"
                        strokeWidth="13"
                        strokeLinecap="round"
                      />

                      <path
                        d="M122 388C184 344 245 344 306 388C333 408 364 408 390 386"
                        stroke="currentColor"
                        strokeWidth="16"
                        strokeLinecap="round"
                      />
                      <circle cx="122" cy="388" r="22" fill="currentColor" />
                      <circle cx="256" cy="366" r="22" fill="currentColor" />
                      <circle cx="390" cy="386" r="22" fill="currentColor" />

                      <path
                        d="M360 346L399 385L360 424"
                        stroke="currentColor"
                        strokeWidth="16"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span className="text-[9px] font-bold text-slate-700 relative z-10 leading-tight text-center">
                    员工健康自评与支持规划平台
                  </span>
                </div>

                {/* Form fields */}
                <div className="mt-2 space-y-1">
                  <div>
                    <label className="block text-[9px] text-slate-500 font-semibold uppercase mb-0.5">
                      您的姓名
                    </label>
                    <div className="bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs font-medium text-slate-800">
                      {userName || '审查员选手'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Checkboxes Area */}
              <div className="mt-3 pt-2 border-t border-slate-200 space-y-2">
                <div className="flex items-start space-x-1.5 p-1 rounded bg-slate-100">
                  <input 
                    type="checkbox" 
                    checked 
                    disabled 
                    className="mt-0.5 rounded text-indigo-600 bg-white border-slate-300 pointer-events-none scale-75"
                  />
                  <span className="text-[8.5px] text-slate-600 leading-snug font-medium">
                    我已阅读和理解《My Wellbeing 隐私声明》，并同意按照告知的内容处理我的个人信息。
                  </span>
                </div>

                <button 
                  onClick={() => {
                    const el = document.getElementById('register-audit-panel');
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                  }}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-[11px] py-1.5 rounded-lg font-semibold text-center uppercase tracking-wider transition-all cursor-pointer shadow-sm"
                >
                  {registerAudited ? '✓ 审查完成' : '审查'}
                </button>
              </div>
            </div>
          </div>

          {/* Dedicated Register Audit Panel underneath the Smartphone preview */}
          <div id="register-audit-panel" className="w-full bg-white rounded-2xl border border-slate-200 p-4 shadow-md flex flex-col space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-xs font-bold text-slate-800 flex items-center space-x-1.5">
                <span>⚖️ 注册页合规审查</span>
              </span>
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                registerAudited 
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                  : 'bg-amber-50 text-amber-700 border border-amber-200'
              }`}>
                {registerAudited ? '✓ 审查完成' : '● 审查中'}
              </span>
            </div>

            <p className="text-[11px] text-slate-500 leading-normal">
              判断上方小程序注册页是否符合 <strong>Notice & Consent</strong> 合规要求：
            </p>

            {/* Q1: Can go online? */}
            <div className="space-y-1.5">
              <label className="block text-[10px] text-slate-500 font-bold uppercase">
                是否可以直接上线？
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  id="register-q1-yes"
                  onClick={() => {
                    setRegisterJudgement('yes');
                    setRegisterAudited(false);
                    setRegisterReasonSelections([]); // Clear reason selections if Yes
                  }}
                  className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer text-center ${
                    registerJudgement === 'yes'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold'
                      : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  是，可以直接上线
                </button>
                <button
                  id="register-q1-no"
                  onClick={() => {
                    setRegisterJudgement('no');
                    setRegisterAudited(false);
                  }}
                  className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer text-center ${
                    registerJudgement === 'no'
                      ? 'bg-red-50 border-red-400 text-red-800 font-bold'
                      : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  否，需要修改
                </button>
              </div>
            </div>

            {/* Q2: Multi-select Reasons */}
            {registerJudgement === 'no' && (
              <div className="space-y-1.5 pt-2 border-t border-slate-100 max-h-[190px] overflow-y-auto scrollbar-thin">
                <label className="block text-[10px] text-slate-500 font-bold uppercase">
                  选择需要修改的原因（多选）：
                </label>
                <div className="space-y-1.5">
                  {[
                    { id: 'A', text: 'A. 家族病史为敏感个人信息，但注册页未提供敏感个人信息的单独同意' },
                    { id: 'B', text: 'B. 该小程序的数据会跨境传输，但注册页未提供个人信息跨境传输的单独同意' },
                    { id: 'C', text: 'C. 该小程序用于健康评估，但注册页未提供健康数据处理的单独同意' }
                  ].map(opt => {
                    const isSelected = registerReasonSelections.includes(opt.id);
                    return (
                      <div
                        key={opt.id}
                        id={`register-reason-${opt.id}`}
                        onClick={() => {
                          setRegisterAudited(false);
                          setRegisterReasonSelections(prev => 
                            prev.includes(opt.id) 
                              ? prev.filter(x => x !== opt.id) 
                              : [...prev, opt.id]
                          );
                        }}
                        className={`p-2 rounded-lg border cursor-pointer select-none transition-all flex items-start space-x-1.5 ${
                          isSelected
                            ? 'bg-indigo-50 border-indigo-500 text-indigo-950 font-medium'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <span className={`w-3.5 h-3.5 rounded mt-0.5 border flex items-center justify-center text-[8px] font-mono leading-none flex-shrink-0 ${
                          isSelected 
                            ? 'bg-indigo-600 border-indigo-500 text-white' 
                            : 'border-slate-300 text-slate-400'
                        }`}>
                          {opt.id}
                        </span>
                        <span className="text-[10px] leading-tight text-slate-700 font-medium">
                          {opt.text}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Save button */}
            <div className="pt-2 border-t border-slate-150">
              <button
                id="register-save-btn"
                onClick={() => {
                  if (!registerJudgement) {
                    alert('请先选择是否可以直接上线。');
                    return;
                  }
                  if (registerJudgement === 'no' && registerReasonSelections.length === 0) {
                    alert('请选择至少一个需要修改的原因。');
                    return;
                  }
                  setRegisterAudited(true);
                }}
                disabled={!registerJudgement || (registerJudgement === 'no' && registerReasonSelections.length === 0)}
                className={`w-full py-2 rounded-lg text-xs font-semibold flex items-center justify-center space-x-1 transition-all ${
                  registerAudited
                    ? 'bg-emerald-600 text-white border border-emerald-550'
                    : registerJudgement && (registerJudgement === 'yes' || registerReasonSelections.length > 0)
                      ? 'bg-slate-800 hover:bg-slate-900 text-white border border-slate-700 shadow-sm cursor-pointer'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-100'
                }`}
              >
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>{registerAudited ? '✓ 已保存审查结果' : '确认并保存'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* COLUMN 2: MIDDLE Privacy Statement Document Editor (5/12 width) */}
        <div className="lg:col-span-5 flex flex-col space-y-4 lg:h-[800px]">
          <div className="text-slate-500 text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 border-l-2 border-indigo-500 pl-2">
            <span>恢复隐私声明结构</span>
          </div>

          <div className="w-full bg-white rounded-2xl border border-slate-200 p-5 md:p-6 shadow-md space-y-6 overflow-y-auto flex-1 relative scrollbar-thin">
            {/* Document aesthetic cover elements */}
            <div className="border-b border-slate-200 pb-4">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight text-center">
                My Wellbeing 隐私声明
              </h1>
            </div>

            {/* Intro paragraph (no drop zone) */}
            <p className="text-xs text-slate-600 leading-relaxed font-sans pl-1">
              My Wellbeing 是一个员工福利项目，用于为员工提供健康方面的自我评估，并根据评估结果设计健康支持计划并向员工提供支持。本隐私声明旨在向您提供明确的信息，说明有关赛诺菲及其服务提供商 <strong>SURVEYTECH</strong> 将如何处理您的个人信息，用于开展下文所述的“My Wellbeing”问卷调研（以下简称“问卷”）。
            </p>

            {/* Section A-G Loops with DropZones */}
            {dropZonesMapping.map((zone, index) => {
              // Check if any chapter is placed in this zone.
              const attachedChapterId = (Object.keys(placements) as ChapterId[]).find(
                key => placements[key] === zone.id
              );
              
              const attachedChapter = attachedChapterId 
                ? chaptersList.find(ch => ch.id === attachedChapterId) 
                : null;

              // Find current section text body
              const matchingTextChapter = chaptersList.find(ch => ch.correctDropZone === zone.id);

              return (
                <div 
                  key={zone.id} 
                  id={`dropzone-container-${zone.id}`}
                  className={`space-y-3.5 pt-4 ${index !== 0 ? 'border-t border-slate-200' : ''}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono tracking-widest text-indigo-600 font-bold bg-indigo-50 px-2.5 py-0.5 rounded border border-indigo-100">
                      {zone.label}
                    </span>

                    {attachedChapter && (
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                        completedElements.includes(attachedChapter.id)
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}>
                        {completedElements.includes(attachedChapter.id) ? '✓ 审查完成' : '● 待操作'}
                      </span>
                    )}
                  </div>

                  {/* DROP ZONE SLOT */}
                  <div
                    id={`dropzone-${zone.id}`}
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, zone.id as DropZoneId)}
                    onClick={() => handleZoneClickToPlace(zone.id as DropZoneId)}
                    className={`min-h-[50px] rounded-xl border-2 border-dashed transition-all flex items-center justify-center p-3 cursor-pointer relative ${
                      attachedChapter
                        ? 'border-indigo-500 bg-indigo-50/50 ring-1 ring-indigo-400/10'
                        : selectedDeckCard
                          ? 'border-indigo-400 bg-indigo-50 animate-pulse scale-[1.01]'
                          : 'border-slate-300 bg-slate-50 hover:border-slate-400 hover:bg-slate-100'
                    }`}
                  >
                    {attachedChapter ? (
                      <div className="w-full flex items-center justify-between gap-3 text-xs">
                        <div 
                          className="flex-1 font-semibold text-slate-800 hover:text-indigo-600 transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveElement(attachedChapter.id);
                          }}
                        >
                          {attachedChapter.title}
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <button
                            id={`audit-chapter-btn-${attachedChapter.id}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveElement(attachedChapter.id);
                            }}
                            className={`px-2 py-1 rounded text-[10px] font-semibold transition-colors cursor-pointer ${
                              activeElement === attachedChapter.id
                                ? 'bg-indigo-600 text-white'
                                : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                            }`}
                          >
                            审查
                          </button>
                          <button
                            id={`remove-chapter-btn-${attachedChapter.id}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              removePlacement(attachedChapter.id);
                            }}
                            className="bg-red-50 hover:bg-red-100 border border-red-200 text-red-650 px-1.5 py-1 rounded hover:text-red-700 transition-colors cursor-pointer"
                            title="移除此章，归还卡片库"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <span className="text-[11px] text-slate-400 font-medium">
                        {selectedDeckCard ? '👉 点击此处装配选中的卡片' : '将合适标题卡片拖动或点击至此'}
                      </span>
                    )}
                  </div>

                  {/* SECTION BODY */}
                  <div className="text-xs text-slate-600 leading-relaxed font-sans pl-1 whitespace-pre-wrap">
                    {matchingTextChapter ? (
                      renderBody(matchingTextChapter.body, zone.id === 'section_a')
                    ) : (
                      <span className="text-slate-400 italic">缺失主段落信息。请正确规划。</span>
                    )}
                  </div>
                </div>
              );
            })}
            
            {/* Blank space to allow scrolling far down for easy drag-and-drop */}
            <div className="h-60" />
          </div>
        </div>

        {/* COLUMN 3: RIGHT PANEL Chapter tile deck & Risk Audit (4/12 width) */}
        <div className="lg:col-span-4 flex flex-col space-y-6 lg:h-[800px]">
          
          {/* TOP PIECE: Chapter card deck */}
          <div className="flex flex-col space-y-3.5">
            <div className="text-slate-500 text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 border-l-2 border-indigo-500 pl-2">
              <span>可拖拽的章节卡片库</span>
              <span className="bg-indigo-50 border border-indigo-150 font-mono text-[9px] text-indigo-600 px-1.5 rounded">{unplacedDeck.length} 待部署</span>
            </div>

            {/* Deck holder */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-4 shadow-md">

              {/* Tiles Grid wrapper */}
              <div className="flex flex-wrap gap-2.5 max-h-[190px] overflow-y-auto scrollbar-thin p-1.5 bg-slate-50 rounded-xl border border-slate-200">
                {unplacedDeck.length === 0 ? (
                  <div className="w-full text-center py-6 text-slate-400 italic text-xs">
                    🎉 所有章节卡片已安置妥当！
                  </div>
                ) : (
                  unplacedDeck.map(ch => (
                    <div
                      key={ch.id}
                      id={`deck-card-${ch.id}`}
                      draggable
                      onDragStart={(e) => handleDragStart(e, ch.id)}
                      onClick={() => handleCardClickInDeck(ch.id)}
                      className={`text-xs px-2.5 py-2 rounded-xl cursor-grab active:cursor-grabbing border text-slate-700 transition-all leading-normal text-left select-none max-w-full truncate shadow-sm hover:shadow ${
                        selectedDeckCard === ch.id
                          ? 'border-indigo-500 bg-indigo-50/80 ring-2 ring-indigo-500/50 scale-[1.02] text-indigo-900 font-medium'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center space-x-1.5">
                        <FileText className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />
                        <span className="truncate">{ch.title}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* ABSENT CRITICAL SECTION DROPZONE */}
              <div className="pt-2 border-t border-slate-200">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-[10px] font-bold text-slate-700">
                    缺失的关键章节：
                  </span>
                  {(() => {
                    const absentChapterId = (Object.keys(placements) as ChapterId[]).find(
                      key => placements[key] === 'missing_zone'
                    );
                    const attachedCh = absentChapterId ? chaptersList.find(c => c.id === absentChapterId) : null;
                    return attachedCh ? (
                      <span className={`text-[9px] font-bold px-1.5 rounded uppercase ${
                        completedElements.includes(attachedCh.id)
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}>
                        {completedElements.includes(attachedCh.id) ? '✓ 审查完成' : '● 待操作'}
                      </span>
                    ) : null;
                  })()}
                </div>

                {/* missing zone drop container */}
                {(() => {
                  const absentChapterId = (Object.keys(placements) as ChapterId[]).find(
                    key => placements[key] === 'missing_zone'
                  );
                  const attachedCh = absentChapterId ? chaptersList.find(c => c.id === absentChapterId) : null;

                  return (
                    <div
                      id="dropzone-missing_zone"
                      onDragOver={handleDragOver}
                      onDrop={(e) => handleDrop(e, 'missing_zone')}
                      onClick={() => handleZoneClickToPlace('missing_zone')}
                      className={`min-h-[50px] rounded-xl border-2 border-dashed transition-all flex items-center justify-center p-3 cursor-pointer ${
                        attachedCh
                          ? 'border-purple-500 bg-purple-50/50 text-purple-705 ring-1 ring-purple-400/10'
                          : selectedDeckCard
                            ? 'border-purple-400 bg-purple-50/50 animate-pulse'
                            : 'border-slate-350 bg-slate-50 hover:border-slate-400 hover:bg-slate-100'
                      }`}
                    >
                      {attachedCh ? (
                        <div className="w-full flex items-center justify-between text-xs">
                          <span 
                            className="font-semibold text-purple-900 hover:text-purple-600 truncate"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveElement(attachedCh.id);
                            }}
                          >
                            🚨 缺失：{attachedCh.title}
                          </span>
                          <div className="flex items-center space-x-1 ml-2">
                            <button
                              id={`audit-absent-btn-${attachedCh.id}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveElement(attachedCh.id);
                              }}
                              className={`px-1.5 py-0.5 rounded text-[10px] font-semibold transition-colors cursor-pointer ${
                                activeElement === attachedCh.id
                                  ? 'bg-purple-600 text-white shadow-sm'
                                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                              }`}
                            >
                              审查
                            </button>
                            <button
                              id={`remove-absent-btn-${attachedCh.id}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                removePlacement(attachedCh.id);
                              }}
                              className="bg-red-50 hover:bg-red-100 border border-red-200 text-red-650 p-1 rounded hover:text-red-700 transition-colors cursor-pointer"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <span className="text-[10px] text-slate-400 font-semibold uppercase">
                          {selectedDeckCard ? '👉 点击此处宣告缺失此章' : '🔍 拖拽被完全遗漏的章节标题至此'}
                        </span>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>

          {/* BOTTOM PIECE: Risk Line / Audit panel (风险线索面板) */}
          <div className="flex flex-col space-y-3 flex-1">
            <div className="text-slate-500 text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 border-l-2 border-indigo-500 pl-2">
              <span>缺陷审查/优化面板</span>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xl flex flex-col justify-between flex-1 min-h-[300px] overflow-y-auto relative scrollbar-thin">
              {activeElement ? (
                (() => {
                  const ch = chaptersList.find(c => c.id === activeElement)!;
                  const placedZone = placements[ch.id];
                  const statusIsCompleted = completedElements.includes(ch.id);

                  if (ch.id === 'security_protection' && placedZone === 'missing_zone') {
                    return (
                      <div className="space-y-4 flex flex-col justify-between h-full">
                        <div className="space-y-4">
                          {/* Selected Chapter Header info */}
                          <div className="flex justify-between items-start border-b border-slate-200 pb-3">
                            <div>
                              <span className="text-[9px] font-mono uppercase bg-purple-50 text-purple-700 px-2 py-0.5 rounded mr-2 border border-purple-100">
                                缺失位置
                              </span>
                              <h4 className="text-xs font-bold text-slate-800 mt-1 uppercase tracking-wider">
                                {ch.title}
                              </h4>
                            </div>
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                              ✓ 审查完成
                            </span>
                          </div>
                          
                          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-600 leading-relaxed text-center py-8">
                            <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                            <p className="font-semibold text-slate-800">该章节已正确归类为缺失章节。</p>
                            <p className="text-slate-500 mt-1">无需额外进行线上合规抉择或勾选缺陷原因。</p>
                          </div>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div className="space-y-4 flex flex-col justify-between h-full">
                      <div className="space-y-4">
                        {/* Selected Chapter Header info */}
                        <div className="flex justify-between items-start border-b border-slate-200 pb-3">
                          <div>
                            <span className="text-[9px] font-mono uppercase bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded mr-2 border border-indigo-100">
                              {placedZone === 'missing_zone' ? '缺失位置' : (
                                placedZone === 'section_a' ? '章节A' :
                                placedZone === 'section_b' ? '章节B' :
                                placedZone === 'section_c' ? '章节C' :
                                placedZone === 'section_d' ? '章节D' :
                                placedZone === 'section_e' ? '章节E' :
                                placedZone === 'section_f' ? '章节F' :
                                placedZone === 'section_g' ? '章节G' : '未装配'
                              )}
                            </span>
                            <h4 className="text-xs font-bold text-slate-800 mt-1 uppercase tracking-wider">
                              {ch.title}
                            </h4>
                          </div>
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                            statusIsCompleted 
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                              : 'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}>
                            {statusIsCompleted ? '✓ 审查完成' : '● 审查中'}
                          </span>
                        </div>

                        {/* Q1: Is Online? */}
                        <div className="space-y-2">
                          <p className="text-xs font-bold text-slate-700 flex items-center space-x-1">
                            <HelpCircle className="w-3.5 h-3.5 text-indigo-500" />
                            <span>问题1: 该章节内容及设置是否可直接上线？</span>
                          </p>
                          
                          <div className="grid grid-cols-2 gap-2.5">
                            <button
                              id={`audit-q1-yes-${ch.id}`}
                              onClick={() => handleIsOnlineChange(ch.id, 'yes')}
                              className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                                qualityJudgements[ch.id] === 'yes'
                                  ? 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm font-bold'
                                  : 'bg-white border-slate-205 text-slate-500 hover:border-slate-350 hover:bg-slate-50'
                              }`}
                            >
                              是，可以上线
                            </button>
                            <button
                              id={`audit-q1-no-${ch.id}`}
                              onClick={() => handleIsOnlineChange(ch.id, 'no')}
                              className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                                qualityJudgements[ch.id] === 'no'
                                  ? 'bg-red-50 border-red-400 text-red-800 shadow-sm font-bold'
                                  : 'bg-white border-slate-205 text-slate-500 hover:border-slate-355 hover:bg-slate-50'
                              }`}
                            >
                              否，需要修改
                            </button>
                          </div>
                        </div>

                        {/* Q2: Failure reasons (Conditional) */}
                        {qualityJudgements[ch.id] === 'no' && (() => {
                          const isMultiSelect = ch.id !== 'security_protection' && ch.reasons.filter(r => r.isCorrect).length > 1;
                          return (
                            <div className="space-y-2.5 pt-2 border-t border-slate-200">
                              <div className="flex justify-between items-center">
                                <p className="text-xs font-bold text-slate-755 flex items-center space-x-1">
                                  <AlertTriangle className="w-3.5 h-3.5 text-yellow-500 animate-pulse" />
                                  <span>问题2: 选择需要修改/优化的原因（{isMultiSelect ? '多选' : '单选'}）</span>
                                </p>
                              </div>

                              <div className="space-y-2">
                                {ch.reasons.map(opt => {
                                  const isSelected = (reasonSelections[ch.id] || []).includes(opt.id);

                                  return (
                                    <div
                                      key={opt.id}
                                      id={`reason-${ch.id}-${opt.id}`}
                                      onClick={() => handleReasonToggle(ch.id, opt.id)}
                                      className={`p-2.5 rounded-xl border cursor-pointer select-none transition-all flex items-start space-x-2.5 ${
                                        isSelected
                                          ? 'bg-indigo-50 border-indigo-500 text-indigo-950 font-medium'
                                          : 'bg-white border-slate-205 text-slate-600 hover:bg-slate-50 hover:border-slate-300'
                                      }`}
                                    >
                                      <span className={`w-4 h-4 rounded mt-0.5 border flex items-center justify-center text-[10px] font-mono leading-none ${
                                        isSelected 
                                          ? 'bg-indigo-600 border-indigo-500 text-white' 
                                          : 'border-slate-300 text-slate-400'
                                      }`}>
                                        {opt.id}
                                      </span>
                                      <span className="text-[11px] leading-snug">
                                        {opt.text}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })()}
                      </div>

                      {/* Complete state button */}
                      <div className="pt-4 border-t border-slate-200 mt-4">
                        <button
                          id={`save-audit-chapter-btn-${ch.id}`}
                          onClick={() => saveJudgement(ch.id)}
                          disabled={!qualityJudgements[ch.id] || (qualityJudgements[ch.id] === 'no' && (!reasonSelections[ch.id] || reasonSelections[ch.id].length === 0))}
                          className={`w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1 px-4 tracking-wider transition-all duration-205 ${
                            qualityJudgements[ch.id] && (qualityJudgements[ch.id] === 'yes' || (reasonSelections[ch.id] && reasonSelections[ch.id].length > 0))
                              ? 'bg-slate-800 hover:bg-slate-900 border border-slate-700/60 text-white shadow-md active:scale-95 cursor-pointer'
                              : 'bg-slate-200/60 border border-slate-200 text-slate-400 cursor-not-allowed'
                          }`}
                        >
                          <CheckCircle className="w-4 h-4 text-emerald-500" />
                          <span>确认并保存</span>
                        </button>
                      </div>
                    </div>
                  );
                })()
              ) : (
                <div className="flex flex-col items-center justify-center text-center py-12 px-4 space-y-3.5 my-auto">
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-400 shadow-inner">
                    <Smartphone className="w-10 h-10 animate-pulse text-indigo-500/80" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-slate-700 font-semibold font-mono uppercase tracking-wider">
                      请先放置或选中任一章节
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* FOOTER BUTTON BAR: Submit Audit opinion */}
      <footer className="max-w-7xl mx-auto px-4 mt-8 w-full">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-end gap-4 shadow-md">
          <div className="flex items-center space-x-3.5">
            <span className="text-xs font-mono text-slate-550 font-medium">
              已完成：<span className="text-indigo-600 font-bold">{judgedCount}</span> / 8 章节判断
            </span>
            <button
              id="submit-review-report-btn"
              onClick={handleSubmitClick}
              className="py-3 px-6 bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer shadow-lg shadow-indigo-100"
            >
              提交审查意见
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
