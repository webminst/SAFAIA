import React, { useState } from 'react';
import { EvaluationResult, ReviewStatus } from '../types';
import { 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Eye, 
  Edit3, 
  RotateCcw, 
  Search, 
  Filter, 
  SlidersHorizontal,
  Check,
  UserCheck,
  Sparkles,
  Award
} from 'lucide-react';

interface TeacherDashboardProps {
  evaluations: EvaluationResult[];
  onSelectEvaluation: (evalItem: EvaluationResult) => void;
  onResetEvaluations: () => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  evaluations,
  onSelectEvaluation,
  onResetEvaluations
}) => {
  const [statusFilter, setStatusFilter] = useState<'todos' | ReviewStatus>('todos');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter evaluations
  const filtered = evaluations.filter((e) => {
    const matchesStatus = statusFilter === 'todos' || e.reviewRecommendation === statusFilter;
    const matchesSearch = 
      e.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.studentId.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const greenCount = evaluations.filter((e) => e.reviewRecommendation === 'verde').length;
  const yellowCount = evaluations.filter((e) => e.reviewRecommendation === 'amarelo').length;
  const redCount = evaluations.filter((e) => e.reviewRecommendation === 'vermelho').length;
  const reviewedCount = evaluations.filter((e) => e.status === 'revisado_professor').length;

  const totalEvaluated = evaluations.length;
  const avgScore = totalEvaluated > 0 
    ? evaluations.reduce((acc, curr) => acc + (curr.humanEvaluation ? curr.humanEvaluation.humanScore : curr.aiScore), 0) / totalEvaluated
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header & Overview Stats */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Painel de Gestão Pedagógica
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
            Correção e Revisão pelo Professor (Human-in-the-Loop)
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Garantia de segurança pedagógica: A IA sugere notas e sinaliza respostas ambíguas ou divergentes para a decisão final do professor.
          </p>
        </div>

        <button
          onClick={onResetEvaluations}
          className="px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-md transition flex items-center space-x-2 self-start md:self-auto border border-slate-300 shadow-xs"
        >
          <RotateCcw className="w-4 h-4 text-slate-600" />
          <span>Resetar para 5 Respostas Padrão-Ouro</span>
        </button>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total de Submissões</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-bold text-slate-900">{totalEvaluated}</span>
            <span className="text-xs font-medium px-2.5 py-1 bg-blue-100 text-blue-700 rounded-full">
              {reviewedCount} revisadas
            </span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Média da Turma</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-bold text-blue-600">{avgScore.toFixed(1)} <span className="text-sm text-slate-400 font-normal">/ 10.0</span></span>
            <Award className="w-5 h-5 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Alta Confiança</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-bold text-emerald-600">{greenCount}</span>
            <span className="text-xs text-slate-500">Auto-aprovação viável</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Revisão Pendente</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-bold text-amber-600">{yellowCount + redCount}</span>
            <span className="text-xs text-amber-700 font-semibold">{redCount} obrigatórias</span>
          </div>
        </div>
      </div>

      {/* Filters & Table Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        
        {/* Filter bar */}
        <div className="p-4 sm:p-6 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Status Tabs */}
          <div className="flex items-center space-x-1 overflow-x-auto w-full sm:w-auto">
            <button
              onClick={() => setStatusFilter('todos')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition whitespace-nowrap ${
                statusFilter === 'todos'
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              Todas ({evaluations.length})
            </button>
            <button
              onClick={() => setStatusFilter('vermelho')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition whitespace-nowrap flex items-center space-x-1 ${
                statusFilter === 'vermelho'
                  ? 'bg-rose-600 text-white'
                  : 'bg-white text-rose-700 border border-rose-200 hover:bg-rose-50'
              }`}
            >
              <XCircle className="w-3.5 h-3.5" />
              <span>Revisão Obrigatória ({redCount})</span>
            </button>
            <button
              onClick={() => setStatusFilter('amarelo')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition whitespace-nowrap flex items-center space-x-1 ${
                statusFilter === 'amarelo'
                  ? 'bg-amber-600 text-white'
                  : 'bg-white text-amber-800 border border-amber-200 hover:bg-amber-50'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Recomendada ({yellowCount})</span>
            </button>
            <button
              onClick={() => setStatusFilter('verde')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition whitespace-nowrap flex items-center space-x-1 ${
                statusFilter === 'verde'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white text-emerald-800 border border-emerald-200 hover:bg-emerald-50'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Aceitas ({greenCount})</span>
            </button>
          </div>

          {/* Search box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar aluno ou ID..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-300 rounded-md text-xs text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500 uppercase font-semibold">
              <tr>
                <th className="px-6 py-3">Estudante</th>
                <th className="px-6 py-3 text-center">Nota IA</th>
                <th className="px-6 py-3 text-center">Nota Final (Humano)</th>
                <th className="px-6 py-3">Confiança IA</th>
                <th className="px-6 py-3">Estado / Recomendação</th>
                <th className="px-6 py-3 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    Nenhuma submissão encontrada para este filtro.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => {
                  const finalScore = item.humanEvaluation ? item.humanEvaluation.humanScore : item.aiScore;
                  const isReviewed = item.status === 'revisado_professor';

                  return (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition">
                      
                      {/* Student */}
                      <td className="px-6 py-4 font-medium text-slate-900">
                        <div className="font-semibold text-slate-900 text-sm">{item.studentName}</div>
                        <div className="text-slate-500 text-xs font-mono">{item.studentId} • {new Date(item.submissionDate).toLocaleDateString('pt-BR')}</div>
                      </td>

                      {/* AI Score */}
                      <td className="px-6 py-4 text-center tabular-nums">
                        <span className="font-bold text-slate-900">
                          {item.aiScore.toFixed(1)}
                        </span>
                        <span className="text-slate-400 text-xs"> / 10.0</span>
                      </td>

                      {/* Human Score */}
                      <td className="px-6 py-4 text-center tabular-nums">
                        {isReviewed ? (
                          <span className="font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
                            {item.humanEvaluation?.humanScore.toFixed(1)} pts
                          </span>
                        ) : (
                          <span className="text-slate-400 text-xs italic">Aguardando</span>
                        )}
                      </td>

                      {/* Confidence */}
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-16 bg-slate-100 rounded-full h-2 overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${
                                item.confidenceScore >= 90 ? 'bg-emerald-500' : item.confidenceScore >= 80 ? 'bg-amber-500' : 'bg-rose-500'
                              }`}
                              style={{ width: `${item.confidenceScore}%` }}
                            />
                          </div>
                          <span className="font-semibold text-slate-700 text-xs tabular-nums">{item.confidenceScore}%</span>
                        </div>
                      </td>

                      {/* Recommendation Status Badge */}
                      <td className="px-6 py-4">
                        {item.reviewRecommendation === 'verde' && (
                          <span className="px-2.5 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium inline-flex items-center space-x-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                            <span>Alta Confiança</span>
                          </span>
                        )}
                        {item.reviewRecommendation === 'amarelo' && (
                          <span className="px-2.5 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium inline-flex items-center space-x-1">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                            <span>Revisão Recomendada</span>
                          </span>
                        )}
                        {item.reviewRecommendation === 'vermelho' && (
                          <span className="px-2.5 py-1 bg-rose-100 text-rose-700 rounded-full text-xs font-medium inline-flex items-center space-x-1">
                            <XCircle className="w-3.5 h-3.5 text-rose-600" />
                            <span>Revisão Obrigatória</span>
                          </span>
                        )}
                      </td>

                      {/* Action */}
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => onSelectEvaluation(item)}
                          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-md shadow-xs transition flex items-center space-x-1 ml-auto"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>{isReviewed ? 'Ver / Editar' : 'Avaliar'}</span>
                        </button>
                      </td>

                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
};
