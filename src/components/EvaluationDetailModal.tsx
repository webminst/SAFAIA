import React, { useState } from 'react';
import { EvaluationResult, Question } from '../types';
import { 
  X, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Save, 
  UserCheck, 
  FileText, 
  Award,
  Info
} from 'lucide-react';

interface EvaluationDetailModalProps {
  evaluation: EvaluationResult;
  question: Question;
  onClose: () => void;
  onSaveOverride: (updatedEval: EvaluationResult) => void;
}

export const EvaluationDetailModal: React.FC<EvaluationDetailModalProps> = ({
  evaluation,
  question,
  onClose,
  onSaveOverride
}) => {
  const [humanScore, setHumanScore] = useState<number>(
    evaluation.humanEvaluation ? evaluation.humanEvaluation.humanScore : evaluation.aiScore
  );

  const initialCriteriaScores: Record<string, number> = {};
  evaluation.criteriaEvaluations.forEach((c) => {
    initialCriteriaScores[c.criterionId] = evaluation.humanEvaluation?.criteriaScores?.[c.criterionId] ?? c.score;
  });

  const [criteriaScores, setCriteriaScores] = useState<Record<string, number>>(initialCriteriaScores);
  const [teacherNotes, setTeacherNotes] = useState<string>(
    evaluation.humanEvaluation?.teacherNotes || 'Ajuste e validação efetuados pelo professor de referência.'
  );
  const [teacherName, setTeacherName] = useState<string>(
    evaluation.humanEvaluation?.evaluatedBy || 'Prof. Dr. Ricardo Oliveira'
  );

  const [isSaving, setIsSaving] = useState(false);

  const handleCriterionScoreChange = (criterionId: string, value: number) => {
    const updated = { ...criteriaScores, [criterionId]: value };
    setCriteriaScores(updated);

    // Sum up total
    const valuesList = Object.values(updated) as number[];
    const newTotal = valuesList.reduce((acc: number, curr: number) => acc + (curr || 0), 0);
    setHumanScore(Math.round(newTotal * 10) / 10);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch(`/api/evaluations/${evaluation.id}/human-override`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          humanScore,
          criteriaScores,
          teacherNotes,
          evaluatedBy: teacherName
        })
      });

      if (!response.ok) {
        throw new Error('Falha ao salvar nota revisada.');
      }

      const updated: EvaluationResult = await response.json();
      onSaveOverride(updated);
      onClose();
    } catch (err) {
      console.error(err);
      alert('Erro ao salvar decisão do professor.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      
      <div className="bg-white rounded-xl max-w-5xl w-full border border-slate-200 shadow-xl overflow-hidden max-h-[90vh] flex flex-col my-auto animate-in fade-in zoom-in-95 duration-150">
        
        {/* Modal Header */}
        <div className="bg-[#0F172A] text-white p-5 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-base">Inspecionar e Ajustar Nota (Human-in-the-Loop)</span>
              <span className="text-xs px-2 py-0.5 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-md">
                ID: {evaluation.studentId}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Estudante: <strong className="text-white">{evaluation.studentName}</strong> | Questão: {question.id}
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-900">
          
          {/* Top Banner Status */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg bg-slate-50 border border-slate-200">
            <div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                Recomendação da IA
              </span>
              <div className="mt-1 flex items-center space-x-2">
                {evaluation.reviewRecommendation === 'verde' && (
                  <span className="px-2.5 py-1 bg-green-100 text-green-800 rounded-md text-xs font-semibold flex items-center space-x-1">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span>🟢 Alta Confiança ({evaluation.confidenceScore}%)</span>
                  </span>
                )}
                {evaluation.reviewRecommendation === 'amarelo' && (
                  <span className="px-2.5 py-1 bg-amber-100 text-amber-800 rounded-md text-xs font-semibold flex items-center space-x-1">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span>🟡 Revisão Recomendada ({evaluation.confidenceScore}%)</span>
                  </span>
                )}
                {evaluation.reviewRecommendation === 'vermelho' && (
                  <span className="px-2.5 py-1 bg-rose-100 text-rose-800 rounded-md text-xs font-semibold flex items-center space-x-1">
                    <XCircle className="w-4 h-4 text-rose-600" />
                    <span>🔴 Revisão Obrigatória ({evaluation.confidenceScore}%)</span>
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="text-center">
                <span className="text-xs text-slate-500 block font-medium">Nota Sugerida IA</span>
                <span className="text-xl font-bold text-slate-700">{evaluation.aiScore.toFixed(1)} / 10.0</span>
              </div>
              <div className="text-center bg-blue-50 border border-blue-200 p-2.5 rounded-lg">
                <span className="text-xs text-blue-700 block font-bold">Nota Definitiva Professor</span>
                <span className="text-2xl font-black text-blue-900">{humanScore.toFixed(1)} / 10.0</span>
              </div>
            </div>
          </div>

          {/* Side by side: Student Answer vs AI Criteria breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Student text */}
            <div className="space-y-2">
              <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center space-x-1.5">
                <FileText className="w-4 h-4 text-blue-600" />
                <span>Resposta do Estudante</span>
              </h3>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 leading-relaxed font-normal whitespace-pre-line max-h-80 overflow-y-auto">
                {evaluation.studentResponse}
              </div>

              {/* Detected Errors */}
              {evaluation.detectedErrors && evaluation.detectedErrors.length > 0 && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg space-y-1 mt-3">
                  <span className="text-xs font-bold text-rose-800 flex items-center space-x-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                    <span>Erros Conceituais Sinalizados:</span>
                  </span>
                  {evaluation.detectedErrors.map((err, i) => (
                    <div key={i} className="text-xs text-rose-900">
                      <strong>[{err.code}] {err.title}:</strong> {err.description}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Criteria Controls */}
            <div className="space-y-3">
              <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center space-x-1.5">
                <Award className="w-4 h-4 text-blue-600" />
                <span>Ajuste por Critério da Rubrica</span>
              </h3>

              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {evaluation.criteriaEvaluations.map((c) => {
                  const currentScore = criteriaScores[c.criterionId] ?? c.score;
                  return (
                    <div key={c.criterionId} className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-slate-900">{c.criterionId} — {c.criterionTitle.replace(/^C\d+\s*—\s*/, '')}</span>
                        <div className="flex items-center space-x-1">
                          <input
                            type="number"
                            step="0.1"
                            min="0"
                            max={c.maxScore}
                            value={currentScore}
                            onChange={(e) => handleCriterionScoreChange(c.criterionId, parseFloat(e.target.value) || 0)}
                            className="w-16 p-1 text-center bg-white border border-slate-300 rounded-md font-bold text-xs text-blue-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                          />
                          <span className="text-xs text-slate-500">/ {c.maxScore.toFixed(1)}</span>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-600 italic">{c.justification}</p>

                      {c.evidencesFound && c.evidencesFound.length > 0 && (
                        <div className="text-[11px] text-emerald-800">
                          <strong>Evidências:</strong> {c.evidencesFound.join('; ')}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Teacher Notes Form */}
          <div className="bg-slate-50 p-4 border border-slate-200 rounded-lg space-y-3">
            <h3 className="font-bold text-xs text-slate-800 uppercase tracking-wider flex items-center space-x-1.5">
              <UserCheck className="w-4 h-4 text-blue-600" />
              <span>Observação / Parecer Pedagógico do Professor</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Nome do Avaliador Responsável:
                </label>
                <input
                  type="text"
                  value={teacherName}
                  onChange={(e) => setTeacherName(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-md p-2 text-xs font-medium text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Nota Total Definitiva Manual (Sobrescrita):
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="10"
                  value={humanScore}
                  onChange={(e) => setHumanScore(parseFloat(e.target.value) || 0)}
                  className="w-full bg-white border border-slate-300 rounded-md p-2 text-xs font-bold text-blue-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Justificativa / Parecer do Professor:
              </label>
              <textarea
                value={teacherNotes}
                onChange={(e) => setTeacherNotes(e.target.value)}
                rows={2}
                className="w-full bg-white border border-slate-300 rounded-md p-2.5 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-700 hover:text-slate-900 rounded-md hover:bg-slate-200 transition"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-md shadow-xs transition flex items-center space-x-1.5"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Salvando...' : 'Aprovar Nota Definitiva do Professor'}</span>
          </button>
        </div>

      </div>

    </div>
  );
};
