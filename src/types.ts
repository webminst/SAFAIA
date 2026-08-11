export type ReviewStatus = 'verde' | 'amarelo' | 'vermelho';

export interface RubricLevel {
  levelName: string;
  score: number;
  description: string;
}

export interface RubricCriterion {
  id: string; // e.g., 'C1', 'C2'
  title: string;
  weight: number; // max points for this criterion
  description: string;
  levels: RubricLevel[];
  expectedEvidences: string[];
}

export interface CriticalErrorDefinition {
  code: string; // e.g. 'EC01'
  title: string;
  description: string;
  example: string;
}

export interface Question {
  id: string; // e.g., 'EC-001'
  title: string;
  area: string;
  maxScore: number;
  enunciado: string;
  objetivoAprendizagem: string;
  gabaritoConceitual: string;
  rubric: RubricCriterion[];
  criticalErrors: CriticalErrorDefinition[];
  evidenciasConceituais?: {
    moral: string[];
    etica: string[];
    relacao: string[];
    aplicacaoComputacao: string[];
  };
}

export interface CriterionEvaluation {
  criterionId: string;
  criterionTitle: string;
  maxScore: number;
  score: number;
  level: string; // 'ausente' | 'inicial' | 'parcial' | 'adequado' | 'avancado'
  evidencesFound: string[];
  limitations?: string;
  justification: string;
}

export interface HumanEvaluation {
  humanScore: number;
  criteriaScores: Record<string, number>; // criterionId -> score
  teacherNotes: string;
  evaluatedBy: string;
  evaluatedAt: string;
}

export interface EvaluationResult {
  id: string;
  questionId: string;
  studentName: string;
  studentId: string;
  submissionDate: string;
  studentResponse: string;
  
  // AI Output
  aiScore: number;
  maxScore: number;
  confidenceScore: number; // 0 - 100
  reviewRecommendation: ReviewStatus; // 'verde', 'amarelo', 'vermelho'
  reviewReason?: string;
  criteriaEvaluations: CriterionEvaluation[];
  detectedErrors: { code: string; title: string; description: string }[];
  feedbackPedagogico: string;
  
  // Teacher Override / Gold Standard
  status: 'ia_gerado' | 'revisado_professor' | 'aprovado';
  humanEvaluation?: HumanEvaluation;
}

export interface SystemStats {
  totalEvaluated: number;
  averageScore: number;
  maxScorePossible: number;
  distribution: {
    range0_2: number;
    range2_5: number;
    range5_8: number;
    range8_10: number;
  };
  statusCounts: {
    verde: number;
    amarelo: number;
    vermelho: number;
  };
  mostCommonErrors: { code: string; title: string; count: number }[];
  criteriaAverageScores: Record<string, { average: number; maxScore: number; title: string }>;
}
