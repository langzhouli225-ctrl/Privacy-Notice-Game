/**
 * Types definition for the Notice and Consent Privacy Game
 */

export type ChapterId =
  | 'collection'
  | 'purpose'
  | 'entrust_share_transfer_disclosure'
  | 'cross_border_transfer'
  | 'security_protection'
  | 'retention'
  | 'rights'
  | 'contact';

export type DropZoneId =
  | 'section_a'
  | 'section_b'
  | 'section_c'
  | 'section_d'
  | 'section_e'
  | 'section_f'
  | 'section_g'
  | 'missing_zone';

export interface ReasonOption {
  id: string; // 'A' | 'B' | 'C'
  text: string;
  isCorrect: boolean;
}

export interface Chapter {
  id: ChapterId;
  title: string;
  correctDropZone: DropZoneId;
  correctIsOnline: 'yes' | 'no';
  reasons: ReasonOption[];
  body: string; // The text content of this chapter
}

export interface SubmissionData {
  id: string;
  user_name: string;
  started_at: string;
  submitted_at: string;
  duration_seconds: number;
  final_score: number;
  identification_score: number;
  quality_score: number;
  reasoning_score: number;
  answers: {
    placements: Record<ChapterId, DropZoneId | ''>;
    qualityJudgements: Record<ChapterId, 'yes' | 'no' | ''>;
    reasonSelections: Record<ChapterId, string[]>;
  };
  created_at: string;
  updated_at: string;
}

export interface GameState {
  currentPage: 'register' | 'game' | 'result';
  sessionId: string;
  userName: string;
  startedAt: string;
  submittedAt: string | null;
  placements: Record<ChapterId, DropZoneId | ''>; // Maps chapter ID to drop zone ID
  qualityJudgements: Record<ChapterId, 'yes' | 'no' | ''>; // Maps chapter ID to 'yes'/'no'
  reasonSelections: Record<ChapterId, string[]>; // Maps chapter ID to selected reason IDs
  activeElement: ChapterId | null; // Currently selected chapter (for audit panel or highlight)
  completedElements: ChapterId[]; // Chapter IDs of chapters whose judgements have been saved
  scores: {
    final: number;
    identification: number;
    quality: number;
    reasoning: number;
  } | null;
}
