import React, { useState } from 'react';
import { Question, EvaluationResult } from '../types';
import { seedEvaluations } from '../data/seedData';
import { 
  Send, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  BookOpen, 
  User, 
  Award, 
  Lightbulb, 
  ChevronRight,
  FileText,
  RotateCcw,
  Info
} from 'lucide-react';

interface StudentViewProps {
  questions: Question[];
  selectedQuestionId: string;
  onSelectQuestionId: (id: string) => void;
  onEvaluationCreated: (evaluation: EvaluationResult) => void;
}

export const StudentView: React.FC<StudentViewProps> = ({
  questions,
  selectedQuestionId,
  onSelectQuestionId,
  onEvaluationCreated
}) => {
  const currentQuestion = questions.find((q) => q.id === selectedQuestionId) || questions[0];

  const [studentName, setStudentName] = useState('Mariana Alves');
  const [studentResponse, setStudentResponse] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<EvaluationResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Load preset student response
  const handleLoadPreset = (presetIndex: number) => {
    const preset = seedEvaluations[presetIndex];
    if (preset) {
      setStudentName(preset.studentName);
      setStudentResponse(preset.studentResponse);
      setEvaluationResult(null);
      setErrorMsg(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentResponse.trim()) {
      setErrorMsg('Por favor, digite a sua resposta antes de enviar.');
      return;
    }

    setIsEvaluating(true);
    setErrorMsg(null);
    setEvaluationResult(null);

    try {
      const response = await fetch('/api/evaluations/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: currentQuestion.id,
          studentName: studentName || 'Aluno(a) Anônimo(a)',
          studentResponse: studentResponse.trim(),
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Falha ao avaliar resposta com IA');
      }

      const result: EvaluationResult = await response.json();
      setEvaluationResult(result);
      onEvaluationCreated(result);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Ocorreu um erro ao conectar ao motor de IA.');
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Question Selector Header */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Ambiente de Avaliação Formativa
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
            {currentQuestion.title}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Área: <span className="font-semibold text-slate-800">{currentQuestion.area}</span> | Valor total: <span className="font-semibold text-blue-700">{currentQuestion.maxScore.toFixed(1)} pontos</span>
          </p>
        </div>

        {questions.length > 1 && (
          <div className="flex items-center space-x-2">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Questão:</label>
            <select
              value={selectedQuestionId}
              onChange={(e) => onSelectQuestionId(e.target.value)}
              className="bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-md p-2 font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              {questions.map((q) => (
                <option key={q.id} value={q.id}>
                  {q.id}: {q.title}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Question Details & Input Form (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Question Prompt Card */}
          <div className="bg-[#0F172A] text-white rounded-xl p-6 shadow-sm border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <BookOpen className="w-5 h-5 text-blue-400" />
                <h2 className="font-semibold text-base text-slate-100">Enunciado da Questão Dissertativa</h2>
              </div>
              <span className="px-2.5 py-1 text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded">
                {currentQuestion.id}
              </span>
            </div>

            <div className="text-slate-300 text-sm leading-relaxed whitespace-pre-line font-normal">
              {currentQuestion.enunciado}
            </div>

            {/* Objetivo */}
            <div className="bg-slate-800/80 rounded-lg p-3.5 text-xs border border-slate-700/60 text-slate-300">
              <span className="font-semibold text-blue-300 uppercase tracking-wider block mb-1">
                Objetivo Pedagógico Esperado:
              </span>
              {currentQuestion.objetivoAprendizagem}
            </div>

            {/* Rubric Criteria Summary */}
            <div className="pt-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Rubrica de Critérios Explícita ({currentQuestion.rubric.length} Critérios)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentQuestion.rubric.map((crit) => (
                  <div key={crit.id} className="bg-slate-800/50 rounded-md p-2.5 border border-slate-700/50 flex items-start justify-between">
                    <div>
                      <span className="font-bold text-xs text-blue-300">{crit.id}</span>
                      <p className="text-xs text-slate-300 line-clamp-1">{crit.title.replace(/^C\d+\s*—\s*/, '')}</p>
                    </div>
                    <span className="text-xs font-medium px-2 py-0.5 bg-slate-700 text-slate-200 rounded">
                      {crit.weight.toFixed(1)} pts
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Preset Buttons for Quick Testing */}
          <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center space-x-2 text-blue-900 font-semibold text-xs uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span>Testar com Respostas Experimentais de Referência (Padrão-Ouro):</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleLoadPreset(0)}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-md shadow-xs transition"
              >
                1. Resposta Excelente (10,0)
              </button>
              <button
                type="button"
                onClick={() => handleLoadPreset(1)}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-md shadow-xs transition"
              >
                2. Resposta Boa (9,0)
              </button>
              <button
                type="button"
                onClick={() => handleLoadPreset(2)}
                className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-medium rounded-md shadow-xs transition"
              >
                3. Resposta Mediana (7,0)
              </button>
              <button
                type="button"
                onClick={() => handleLoadPreset(3)}
                className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium rounded-md shadow-xs transition"
              >
                4. Resposta Ruim (1,0)
              </button>
              <button
                type="button"
                onClick={() => handleLoadPreset(4)}
                className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-medium border border-purple-400/30 rounded-md shadow-xs transition flex items-center space-x-1"
                title="Texto muito bem escrito que inverte os conceitos de ética e moral"
              >
                <span>5. Armadilha Texto Rebuscado (1,0)</span>
              </button>
            </div>
          </div>

          {/* Student Response Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900 text-base flex items-center space-x-2">
                <FileText className="w-5 h-5 text-blue-600" />
                <span>Sua Resposta Dissertativa</span>
              </h2>
              <span className="text-xs text-slate-500 font-medium">
                {studentResponse.length} caracteres
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Nome do Estudante:
              </label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-md p-2.5 text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Digite seu nome..."
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Texto da Resposta:
              </label>
              <textarea
                value={studentResponse}
                onChange={(e) => setStudentResponse(e.target.value)}
                rows={9}
                className="w-full bg-slate-50 border border-slate-300 rounded-md p-3.5 text-sm text-slate-900 leading-relaxed focus:ring-2 focus:ring-blue-500 focus:outline-none font-normal"
                placeholder="Desenvolva sua resposta explicitando a diferença entre ética e moral e aplicando ao contexto profissional..."
                required
              />
            </div>

            {errorMsg && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-md text-xs flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => {
                  setStudentResponse('');
                  setEvaluationResult(null);
                  setErrorMsg(null);
                }}
                className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition flex items-center space-x-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Limpar</span>
              </button>

              <button
                type="submit"
                disabled={isEvaluating || !studentResponse.trim()}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-semibold rounded-md shadow-xs transition flex items-center space-x-2"
              >
                {isEvaluating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Avaliando com IA...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Avaliar Resposta com IA</span>
                  </>
                )}
              </button>
            </div>
          </form>

        </div>

        {/* Right Column: AI Evaluation Output (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {!evaluationResult && !isEvaluating && (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3 shadow-xs">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mx-auto">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-800 text-base">
                Aguardando Submissão
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto">
                Escreva sua resposta ao lado ou escolha um dos botões de teste pré-carregados para ver o motor de IA avaliar segundo a rubrica de 4 critérios.
              </p>
            </div>
          )}

          {isEvaluating && (
            <div className="bg-white border border-blue-200 rounded-xl p-8 text-center space-y-4 shadow-xs animate-pulse">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mx-auto animate-bounce">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-base">O Motor de IA está Analisando...</h3>
                <p className="text-xs text-slate-500 mt-1">
                  1. Mapeando evidências conceituais na resposta
                  <br />
                  2. Comparando com a rubrica explícita
                  <br />
                  3. Verificando erros conceituais (EC01–EC05)
                  <br />
                  4. Gerando pontuação por critério e feedback
                </p>
              </div>
            </div>
          )}

          {evaluationResult && (
            <div className="space-y-6 animate-in fade-in duration-300">
              
              {/* Overall Score Badge */}
              <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Resultado da Avaliação IA
                  </span>
                  <span className="text-xs text-slate-400">
                    {new Date(evaluationResult.submissionDate).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-3xl font-bold text-slate-900">
                      {evaluationResult.aiScore.toFixed(1)}
                    </span>
                    <span className="text-sm font-semibold text-slate-400">
                      / {evaluationResult.maxScore.toFixed(1)} pts
                    </span>
                  </div>

                  {/* Review Status Badge */}
                  <div>
                    {evaluationResult.reviewRecommendation === 'verde' && (
                      <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full flex items-center space-x-1.5 text-xs font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                        <span>Alta Confiança</span>
                      </div>
                    )}
                    {evaluationResult.reviewRecommendation === 'amarelo' && (
                      <div className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full flex items-center space-x-1.5 text-xs font-medium">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                        <span>Revisão Recomendada</span>
                      </div>
                    )}
                    {evaluationResult.reviewRecommendation === 'vermelho' && (
                      <div className="px-3 py-1 bg-rose-100 text-rose-700 rounded-full flex items-center space-x-1.5 text-xs font-medium">
                        <XCircle className="w-3.5 h-3.5 text-rose-600" />
                        <span>Revisão Obrigatória</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-600">
                  <span>Confiança do modelo: <strong className="text-slate-900">{evaluationResult.confidenceScore}%</strong></span>
                  <span>Estudante: <strong className="text-slate-900">{evaluationResult.studentName}</strong></span>
                </div>

                {evaluationResult.reviewReason && (
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 flex items-start space-x-2">
                    <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                    <span><strong>Nota de Avaliação:</strong> {evaluationResult.reviewReason}</span>
                  </div>
                )}
              </div>

              {/* Detected Errors Alert */}
              {evaluationResult.detectedErrors && evaluationResult.detectedErrors.length > 0 && (
                <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 space-y-2">
                  <div className="flex items-center space-x-2 text-rose-800 font-bold text-xs uppercase tracking-wider">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                    <span>Erros Conceituais Detectados ({evaluationResult.detectedErrors.length}):</span>
                  </div>
                  <ul className="space-y-1.5">
                    {evaluationResult.detectedErrors.map((err, idx) => (
                      <li key={idx} className="bg-white p-2.5 rounded border border-rose-100 text-xs text-rose-900 space-y-0.5">
                        <span className="font-bold uppercase tracking-wide text-rose-700 mr-2">[{err.code}] {err.title}</span>
                        <p className="text-slate-700 leading-relaxed">{err.description}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Criteria Breakdown */}
              <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">
                  Detalhamento por Critério da Rubrica
                </h3>

                <div className="space-y-3">
                  {evaluationResult.criteriaEvaluations.map((c) => (
                    <div key={c.criterionId} className="bg-slate-50 rounded-lg p-3.5 border border-slate-200/80 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-slate-900">{c.criterionId} — {c.criterionTitle.replace(/^C\d+\s*—\s*/, '')}</span>
                        <span className="font-bold text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">
                          {c.score.toFixed(1)} / {c.maxScore.toFixed(1)}
                        </span>
                      </div>

                      <div className="text-xs text-slate-600">
                        Nível: <span className="font-semibold text-slate-800">{c.level}</span>
                      </div>

                      {/* Justification */}
                      <p className="text-xs text-slate-700 bg-white p-2.5 rounded border border-slate-200/60 leading-relaxed">
                        {c.justification}
                      </p>

                      {/* Evidences */}
                      {c.evidencesFound && c.evidencesFound.length > 0 && (
                        <div className="space-y-1 pt-1">
                          <span className="text-[11px] font-semibold text-green-700 uppercase tracking-wider block">
                            Evidências Identificadas:
                          </span>
                          <ul className="list-disc list-inside text-xs text-slate-600 space-y-0.5">
                            {c.evidencesFound.map((ev, i) => (
                              <li key={i}>{ev}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Limitations */}
                      {c.limitations && (
                        <div className="pt-1">
                          <span className="text-[11px] font-semibold text-amber-700 uppercase tracking-wider block">
                            Limitação / Omissão:
                          </span>
                          <p className="text-xs text-amber-900">{c.limitations}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Pedagogical Feedback */}
              <div className="bg-[#0F172A] text-white rounded-xl p-6 shadow-sm border border-slate-800 space-y-3">
                <div className="flex items-center space-x-2 text-blue-300 font-semibold text-xs uppercase tracking-wider">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  <span>Feedback Pedagógico para o Aluno</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed font-normal">
                  {evaluationResult.feedbackPedagogico}
                </p>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
};
