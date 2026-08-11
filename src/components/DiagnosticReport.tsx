import React, { useState, useEffect } from 'react';
import { Question, SystemStats } from '../types';
import { 
  BarChart3, 
  PieChart, 
  AlertTriangle, 
  Award, 
  Users, 
  TrendingUp, 
  HelpCircle,
  FileCheck2,
  BookOpen
} from 'lucide-react';

interface DiagnosticReportProps {
  question: Question;
}

export const DiagnosticReport: React.FC<DiagnosticReportProps> = ({ question }) => {
  const [stats, setStats] = useState<SystemStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, [question.id]);

  const fetchStats = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/stats?questionId=${question.id}`);
      if (response.ok) {
        const data: SystemStats = await response.json();
        setStats(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading || !stats) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center text-slate-500">
        <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        <span>Carregando diagnóstico pedagógico...</span>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Relatório Diagnóstico da Turma
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
            Análise de Desempenho e Erros Conceituais Recorrentes
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Questão: <span className="font-semibold text-slate-900">{question.id} — {question.title}</span>
          </p>
        </div>

        <button
          onClick={fetchStats}
          className="px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold rounded-md transition flex items-center space-x-1.5 self-start md:self-auto border border-blue-200"
        >
          <BarChart3 className="w-4 h-4" />
          <span>Atualizar Dados</span>
        </button>
      </div>

      {/* Top Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Amostra de Alunos</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-bold text-slate-900">{stats.totalEvaluated}</span>
            <Users className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-xs text-slate-500 mt-1">Respostas avaliadas</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Média Geral</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-bold text-blue-600">{stats.averageScore.toFixed(1)}</span>
            <span className="text-xs font-semibold text-slate-400">/ 10.0</span>
          </div>
          <p className="text-xs text-slate-500 mt-1">Pontuação média da turma</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Submissões Auditadas</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-bold text-emerald-600">{stats.statusCounts.verde}</span>
            <FileCheck2 className="w-5 h-5 text-emerald-500" />
          </div>
          <p className="text-xs text-slate-500 mt-1">Alta confiança da IA</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Erros Críticos Mapeados</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-bold text-rose-600">{stats.mostCommonErrors.reduce((acc, curr) => acc + curr.count, 0)}</span>
            <AlertTriangle className="w-5 h-5 text-rose-500" />
          </div>
          <p className="text-xs text-slate-500 mt-1">Ocorrências de equívocos</p>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Histogram Distribution (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="font-bold text-slate-900 text-base flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              <span>Distribuição das Notas da Turma</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Histograma visual do desempenho dos estudantes por faixa de pontuação.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            
            {/* Range 8.1 - 10.0 */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-slate-800 font-semibold">Excelente (8,1 – 10,0 pts)</span>
                <span className="text-slate-600 font-bold">{stats.distribution.range8_10} alunos</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${stats.totalEvaluated > 0 ? (stats.distribution.range8_10 / stats.totalEvaluated) * 100 : 0}%` }}
                />
              </div>
            </div>

            {/* Range 5.1 - 8.0 */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-slate-800 font-semibold">Satisfatório (5,1 – 8,0 pts)</span>
                <span className="text-slate-600 font-bold">{stats.distribution.range5_8} alunos</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${stats.totalEvaluated > 0 ? (stats.distribution.range5_8 / stats.totalEvaluated) * 100 : 0}%` }}
                />
              </div>
            </div>

            {/* Range 2.1 - 5.0 */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-slate-800 font-semibold">Abaixo da Média (2,1 – 5,0 pts)</span>
                <span className="text-slate-600 font-bold">{stats.distribution.range2_5} alunos</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-amber-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${stats.totalEvaluated > 0 ? (stats.distribution.range2_5 / stats.totalEvaluated) * 100 : 0}%` }}
                />
              </div>
            </div>

            {/* Range 0.0 - 2.0 */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-slate-800 font-semibold">Insuficiente (0,0 – 2,0 pts)</span>
                <span className="text-slate-600 font-bold">{stats.distribution.range0_2} alunos</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-rose-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${stats.totalEvaluated > 0 ? (stats.distribution.range0_2 / stats.totalEvaluated) * 100 : 0}%` }}
                />
              </div>
            </div>

          </div>
        </div>

        {/* Criteria Mastery Bars (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="font-bold text-slate-900 text-base flex items-center space-x-2">
              <Award className="w-5 h-5 text-blue-600" />
              <span>Desempenho por Critério da Rubrica</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Média obtida em cada competência avaliada.
            </p>
          </div>

          <div className="space-y-4 pt-1">
            {Object.entries(stats.criteriaAverageScores).map(([critId, item]) => {
              const cData = item as { average: number; maxScore: number; title: string };
              const percent = cData.maxScore > 0 ? Math.round((cData.average / cData.maxScore) * 100) : 0;

              return (
                <div key={critId} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-slate-900">{critId} — {cData.title.replace(/^C\d+\s*—\s*/, '')}</span>
                    <span className="font-bold text-blue-700">{cData.average.toFixed(1)} / {cData.maxScore.toFixed(1)} ({percent}%)</span>
                  </div>
                  <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        percent >= 80 ? 'bg-blue-600' : percent >= 60 ? 'bg-amber-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Common Misconceptions Card */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <h2 className="font-bold text-slate-900 text-base flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-rose-600" />
            <span>Erros Conceituais Mais Frequentes na Turma</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Mapeamento automático das principais dificuldades conceituais para orientar a intervenção pedagógica do professor.
          </p>
        </div>

        {stats.mostCommonErrors.length === 0 ? (
          <p className="text-xs text-slate-500 italic py-4">
            Nenhum erro crítico foi detectado na amostra atual.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stats.mostCommonErrors.map((err) => (
              <div key={err.code} className="bg-rose-50/60 p-4 rounded-lg border border-rose-200 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-rose-800 uppercase tracking-wide">
                    [{err.code}] {err.title}
                  </span>
                  <span className="px-2 py-0.5 bg-rose-600 text-white font-bold text-[10px] rounded-full">
                    {err.count} {err.count === 1 ? 'aluno' : 'alunos'}
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed pt-1">
                  Recomendação de aula: Dedicar 15 minutos para revisar este ponto com a turma.
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
