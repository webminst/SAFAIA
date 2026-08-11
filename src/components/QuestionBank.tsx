import React, { useState } from 'react';
import { Question, RubricCriterion, CriticalErrorDefinition } from '../types';
import { 
  BookOpen, 
  Plus, 
  Check, 
  Trash2, 
  Award, 
  AlertTriangle, 
  Layers, 
  HelpCircle,
  FileText
} from 'lucide-react';

interface QuestionBankProps {
  questions: Question[];
  selectedQuestionId: string;
  onSelectQuestionId: (id: string) => void;
  onQuestionCreated: (newQ: Question) => void;
}

export const QuestionBank: React.FC<QuestionBankProps> = ({
  questions,
  selectedQuestionId,
  onSelectQuestionId,
  onQuestionCreated
}) => {
  const currentQuestion = questions.find((q) => q.id === selectedQuestionId) || questions[0];

  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newArea, setNewArea] = useState('Engenharia de Software');
  const [newEnunciado, setNewEnunciado] = useState('');
  const [newObjetivo, setNewObjetivo] = useState('');
  const [newGabarito, setNewGabarito] = useState('');

  const [rubricItems, setRubricItems] = useState<RubricCriterion[]>([
    {
      id: 'C1',
      title: 'Compreensão Conceitual Principal',
      weight: 5.0,
      description: 'Diferencia os conceitos fundamentais pedidos.',
      expectedEvidences: ['Definição do conceito A', 'Definição do conceito B'],
      levels: [
        { levelName: 'Nível 0', score: 0.0, description: 'Ausente ou incorreto' },
        { levelName: 'Nível 1', score: 2.5, description: 'Atendeu parcialmente' },
        { levelName: 'Nível 2', score: 5.0, description: 'Atendeu totalmente' }
      ]
    },
    {
      id: 'C2',
      title: 'Aplicação Contextual Prática',
      weight: 5.0,
      description: 'Aplica a teoria ao problema concreto do enunciado.',
      expectedEvidences: ['Aplicação prática ao caso'],
      levels: [
        { levelName: 'Nível 0', score: 0.0, description: 'Ausente' },
        { levelName: 'Nível 1', score: 5.0, description: 'Aplicou com clareza' }
      ]
    }
  ]);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newEnunciado || !newGabarito) {
      alert('Preencha os campos obrigatórios (Título, Enunciado e Gabarito).');
      return;
    }

    const totalWeight = rubricItems.reduce((acc, curr) => acc + curr.weight, 0);

    const created: Question = {
      id: 'Q-' + Date.now(),
      title: newTitle,
      area: newArea,
      maxScore: totalWeight || 10.0,
      enunciado: newEnunciado,
      objetivoAprendizagem: newObjetivo || 'Avaliar o domínio teórico e prático do estudante.',
      gabaritoConceitual: newGabarito,
      rubric: rubricItems,
      criticalErrors: []
    };

    onQuestionCreated(created);
    setIsCreating(false);
    // Reset
    setNewTitle('');
    setNewEnunciado('');
    setNewGabarito('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Gerenciador Didático
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
            Banco de Questões e Rubricas Explícitas
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Cadastre novas questões dissertativas, configure seus gabaritos conceituais e defina os critérios e pesos de cada rubrica.
          </p>
        </div>

        <button
          onClick={() => setIsCreating(!isCreating)}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-md shadow-xs transition flex items-center space-x-2 self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{isCreating ? 'Cancelar Cadastro' : 'Cadastrar Nova Questão'}</span>
        </button>
      </div>

      {/* Creation Form */}
      {isCreating && (
        <form onSubmit={handleCreateSubmit} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm space-y-6 animate-in fade-in duration-200">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="font-bold text-slate-900 text-base flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              <span>Cadastrar Nova Questão Dissertativa</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Título da Questão:</label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Ex: Ética e Privacidade na IA"
                className="w-full bg-slate-50 border border-slate-300 rounded-md p-2.5 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Área / Disciplina:</label>
              <input
                type="text"
                value={newArea}
                onChange={(e) => setNewArea(e.target.value)}
                placeholder="Ex: Engenharia de Software"
                className="w-full bg-slate-50 border border-slate-300 rounded-md p-2.5 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Enunciado Completo da Questão:</label>
            <textarea
              value={newEnunciado}
              onChange={(e) => setNewEnunciado(e.target.value)}
              rows={4}
              className="w-full bg-slate-50 border border-slate-300 rounded-md p-3 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none font-normal"
              placeholder="Descreva o cenário e a pergunta para o estudante..."
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Gabarito Conceitual Esperado:</label>
            <textarea
              value={newGabarito}
              onChange={(e) => setNewGabarito(e.target.value)}
              rows={4}
              className="w-full bg-slate-50 border border-slate-300 rounded-md p-3 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none font-normal"
              placeholder="Apresente a resposta ideal e os conceitos chave..."
              required
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-md shadow-xs transition"
            >
              Salvar Nova Questão no Banco
            </button>
          </div>
        </form>
      )}

      {/* Active Question Detail */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-semibold px-2.5 py-1 bg-blue-100 text-blue-800 rounded-md">
              {currentQuestion.id}
            </span>
            <h2 className="text-lg font-bold text-slate-900 mt-2">
              {currentQuestion.title}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Área: {currentQuestion.area} | Valor Máximo: <strong>{currentQuestion.maxScore.toFixed(1)} pontos</strong>
            </p>
          </div>

          <div className="flex items-center space-x-2">
            {questions.map((q) => (
              <button
                key={q.id}
                onClick={() => onSelectQuestionId(q.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition ${
                  q.id === selectedQuestionId
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {q.id}
              </button>
            ))}
          </div>
        </div>

        {/* Enunciado & Gabarito */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-2">
            <h3 className="font-semibold text-xs uppercase text-slate-500 tracking-wider flex items-center space-x-1.5">
              <FileText className="w-4 h-4 text-blue-600" />
              <span>Enunciado da Questão</span>
            </h3>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 leading-relaxed font-normal whitespace-pre-line">
              {currentQuestion.enunciado}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-xs uppercase text-slate-500 tracking-wider flex items-center space-x-1.5">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              <span>Gabarito Conceitual de Referência</span>
            </h3>
            <div className="p-4 bg-emerald-50/50 border border-emerald-200 rounded-lg text-xs text-emerald-950 leading-relaxed font-normal whitespace-pre-line">
              {currentQuestion.gabaritoConceitual}
            </div>
          </div>
        </div>

        {/* Rubrics Detail */}
        <div className="space-y-4 pt-4 border-t border-slate-100">
          <h3 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
            <Award className="w-5 h-5 text-blue-600" />
            <span>Rubrica Detalhada por Critério ({currentQuestion.rubric.length})</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentQuestion.rubric.map((crit) => (
              <div key={crit.id} className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="font-bold text-xs text-slate-900">{crit.id} — {crit.title}</span>
                  <span className="font-semibold text-xs px-2.5 py-0.5 bg-blue-100 text-blue-800 rounded">
                    Peso: {crit.weight.toFixed(1)} pts
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {crit.description}
                </p>

                <div className="space-y-1">
                  <span className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider block">
                    Níveis de Desempenho:
                  </span>
                  <div className="space-y-1">
                    {crit.levels.map((lvl, idx) => (
                      <div key={idx} className="bg-white p-2 rounded border border-slate-200/80 text-[11px] flex items-center justify-between">
                        <span className="font-semibold text-slate-800">{lvl.levelName}</span>
                        <span className="font-bold text-blue-700">{lvl.score.toFixed(1)} pts</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Critical Errors */}
        {currentQuestion.criticalErrors && currentQuestion.criticalErrors.length > 0 && (
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h3 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-rose-600" />
              <span>Erros Conceituais Críticos Mapeados ({currentQuestion.criticalErrors.length})</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {currentQuestion.criticalErrors.map((err) => (
                <div key={err.code} className="bg-rose-50/60 p-3 rounded-lg border border-rose-200 text-xs space-y-1">
                  <span className="font-bold text-rose-800 uppercase tracking-wide block">
                    [{err.code}] {err.title}
                  </span>
                  <p className="text-slate-700 leading-relaxed">{err.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
