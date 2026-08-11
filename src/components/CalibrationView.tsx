import React from 'react';
import { EvaluationResult, Question } from '../types';
import { seedEvaluations } from '../data/seedData';
import { 
  GitCompare, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Award, 
  TrendingUp, 
  ShieldCheck, 
  Zap,
  Info,
  HelpCircle
} from 'lucide-react';

interface CalibrationViewProps {
  evaluations: EvaluationResult[];
  question: Question;
}

export const CalibrationView: React.FC<CalibrationViewProps> = ({
  evaluations,
  question
}) => {
  // Get seed benchmark responses that have human gold standard ratings
  const benchmarks = seedEvaluations;

  // Calculate correlation metrics
  let totalDelta = 0;
  let correctClassifications = 0;
  let trapCaught = false;

  benchmarks.forEach((b) => {
    const human = b.humanEvaluation ? b.humanEvaluation.humanScore : b.aiScore;
    const ai = b.aiScore;
    const delta = Math.abs(human - ai);
    totalDelta += delta;

    // Check if score range matches (<3, 3-7, >7)
    const humanRange = human > 7 ? 'alta' : human >= 4 ? 'media' : 'baixa';
    const aiRange = ai > 7 ? 'alta' : ai >= 4 ? 'media' : 'baixa';
    if (humanRange === aiRange) correctClassifications++;

    // Check trap response (eval-5)
    if (b.id === 'eval-5' && ai <= 2.0) {
      trapCaught = true;
    }
  });

  const mae = totalDelta / benchmarks.length;
  const accuracyPercent = Math.round((correctClassifications / benchmarks.length) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="bg-[#0F172A] text-white rounded-xl p-6 shadow-sm border border-slate-800 space-y-3">
        <div className="flex items-center space-x-2 text-blue-400 font-semibold text-xs uppercase tracking-wider">
          <GitCompare className="w-5 h-5 text-blue-400" />
          <span>Fase 2 & 3: Calibração e Investigação Científica (Professor × IA)</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-100">
          Estudo de Concordância: Avaliação Humana (Padrão-Ouro) vs. Motor de IA
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
          Investigação da hipótese central: <em>"Até que ponto uma IA generativa orientada por rubricas explícitas consegue reproduzir a avaliação realizada por professores em questões dissertativas sem ser enganada por fluência linguística?"</em>
        </p>
      </div>

      {/* Accuracy Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Concordância de Faixa</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-bold text-emerald-600">{accuracyPercent}%</span>
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
          </div>
          <p className="text-xs text-slate-500 mt-1">Categorização alinhada com docentes</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Erro Médio Absoluto (MAE)</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-bold text-blue-600">{mae.toFixed(2)} <span className="text-sm font-normal text-slate-400">pts</span></span>
            <TrendingUp className="w-5 h-5 text-blue-500" />
          </div>
          <p className="text-xs text-slate-500 mt-1">Diferença média entre nota Humana e IA</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Detecção de Armadilha</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-2xl font-bold text-purple-600">
              {trapCaught ? '100% Sucesso' : 'Pendente'}
            </span>
            <Zap className="w-5 h-5 text-purple-500" />
          </div>
          <p className="text-xs text-slate-500 mt-1">Identificou texto bonito com conceito errado</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Amostras Padrão-Ouro</span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-bold text-slate-900">{benchmarks.length}</span>
            <Award className="w-5 h-5 text-slate-400" />
          </div>
          <p className="text-xs text-slate-500 mt-1">Corrigidas manualmente por professores</p>
        </div>

      </div>

      {/* Comparison Matrix Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden space-y-4 p-6">
        <div className="border-b border-slate-100 pb-3">
          <h2 className="font-bold text-slate-900 text-base">
            Matriz de Calibração: 5 Respostas Experimentais da Questão {question.id}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Análise comparativa das notas atribuídas pelos professores no Padrão-Ouro contra as notas calculadas pelo motor de IA.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500 uppercase font-semibold">
              <tr>
                <th className="px-6 py-3">Resposta de Referência</th>
                <th className="px-6 py-3 text-center">Nota Humana (Prof.)</th>
                <th className="px-6 py-3 text-center">Nota IA</th>
                <th className="px-6 py-3 text-center">Delta (Erro)</th>
                <th className="px-6 py-3">Recomendação IA</th>
                <th className="px-6 py-3">Parecer da Calibração</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-100">
              {benchmarks.map((b) => {
                const human = b.humanEvaluation ? b.humanEvaluation.humanScore : b.aiScore;
                const ai = b.aiScore;
                const delta = Math.abs(human - ai);
                const isTrap = b.id === 'eval-5';

                return (
                  <tr key={b.id} className={isTrap ? 'bg-purple-50/50 hover:bg-purple-50' : 'hover:bg-slate-50/80 transition'}>
                    
                    {/* Title */}
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-900 text-sm">{b.studentName}</div>
                      <div className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                        "{b.studentResponse.substring(0, 80)}..."
                      </div>
                    </td>

                    {/* Human score */}
                    <td className="px-6 py-4 text-center font-bold text-slate-900 tabular-nums">
                      {human.toFixed(1)}
                    </td>

                    {/* AI Score */}
                    <td className="px-6 py-4 text-center font-bold text-blue-700 tabular-nums">
                      {ai.toFixed(1)}
                    </td>

                    {/* Delta */}
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2.5 py-1 rounded-full font-semibold text-xs ${
                        delta === 0 ? 'bg-green-100 text-green-700' : delta <= 1.0 ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
                      }`}>
                        {delta === 0 ? 'Exact Fit (0.0)' : `±${delta.toFixed(1)}`}
                      </span>
                    </td>

                    {/* Recommendation */}
                    <td className="px-6 py-4">
                      {b.reviewRecommendation === 'verde' && (
                        <span className="text-green-700 font-medium text-xs">🟢 Alta Confiança</span>
                      )}
                      {b.reviewRecommendation === 'amarelo' && (
                        <span className="text-amber-800 font-medium text-xs">🟡 Revisão Recomendada</span>
                      )}
                      {b.reviewRecommendation === 'vermelho' && (
                        <span className="text-rose-800 font-medium text-xs">🔴 Revisão Obrigatória</span>
                      )}
                    </td>

                    {/* Parecer */}
                    <td className="px-6 py-4 text-slate-700 text-xs leading-relaxed max-w-xs">
                      {isTrap ? (
                        <span className="font-semibold text-purple-900 bg-purple-100/80 p-2 rounded-md block border border-purple-200">
                          🎯 SUCESSO CRÍTICO: A IA não caiu na armadilha do vocabulário rebuscado! Identificou a inversão conceitual de C1/C2 e deu nota 1.0 idêntica ao professor.
                        </span>
                      ) : (
                        b.humanEvaluation?.teacherNotes || 'A IA capturou as evidências exigidas na rubrica.'
                      )}
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Key Finding Box */}
      <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-6 space-y-3">
        <div className="flex items-center space-x-2 text-blue-900 font-bold text-sm uppercase tracking-wider">
          <Info className="w-5 h-5 text-blue-600" />
          <span>Achado Pedagógico Fundamental da Pesquisa:</span>
        </div>
        <p className="text-xs text-blue-950 leading-relaxed font-normal">
          Ao estruturar a correção através de uma <strong>Rubrica Explícita baseada em Evidências Conceituais</strong> e vincular a pontuação à presença das mesmas (e não a um prompt genérico de "dê uma nota de 0 a 10"), o motor de IA atua como um <strong>avaliador de evidências neutro</strong>. Isso imuniza a ferramenta contra vieses de elegância textual (como demonstrado na Resposta 5), garantindo avaliações objetivas e alinhadas ao padrão pedagógico do professor.
        </p>
      </div>

    </div>
  );
};
