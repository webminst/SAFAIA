import React, { useState, useEffect } from 'react';
import { Question, EvaluationResult } from './types';
import { defaultQuestion, seedEvaluations } from './data/seedData';
import { Header, TabType } from './components/Header';
import { StudentView } from './components/StudentView';
import { TeacherDashboard } from './components/TeacherDashboard';
import { QuestionBank } from './components/QuestionBank';
import { DiagnosticReport } from './components/DiagnosticReport';
import { CalibrationView } from './components/CalibrationView';
import { EvaluationDetailModal } from './components/EvaluationDetailModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('student');
  const [questions, setQuestions] = useState<Question[]>([defaultQuestion]);
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>('EC-001');
  const [evaluations, setEvaluations] = useState<EvaluationResult[]>([...seedEvaluations]);
  const [inspectingEval, setInspectingEval] = useState<EvaluationResult | null>(null);

  // Fetch initial data from server
  useEffect(() => {
    fetchQuestions();
    fetchEvaluations();
  }, []);

  const fetchQuestions = async () => {
    try {
      const res = await fetch('/api/questions');
      if (res.ok) {
        const data = await res.json();
        if (data && data.length > 0) {
          setQuestions(data);
        }
      }
    } catch (err) {
      console.error('Failed to load questions:', err);
    }
  };

  const fetchEvaluations = async () => {
    try {
      const res = await fetch('/api/evaluations');
      if (res.ok) {
        const data = await res.json();
        setEvaluations(data);
      }
    } catch (err) {
      console.error('Failed to load evaluations:', err);
    }
  };

  const handleEvaluationCreated = (newEval: EvaluationResult) => {
    setEvaluations((prev) => [newEval, ...prev]);
  };

  const handleQuestionCreated = (newQ: Question) => {
    setQuestions((prev) => [...prev, newQ]);
    setSelectedQuestionId(newQ.id);
  };

  const handleSaveOverride = (updatedEval: EvaluationResult) => {
    setEvaluations((prev) =>
      prev.map((item) => (item.id === updatedEval.id ? updatedEval : item))
    );
  };

  const handleResetEvaluations = async () => {
    try {
      const res = await fetch('/api/evaluations/reset', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        setEvaluations(data.evaluations || [...seedEvaluations]);
      }
    } catch (err) {
      console.error('Failed to reset evaluations:', err);
    }
  };

  const currentQuestion = questions.find((q) => q.id === selectedQuestionId) || questions[0] || defaultQuestion;

  const pendingReviewsCount = evaluations.filter(
    (e) => e.reviewRecommendation === 'vermelho' || e.reviewRecommendation === 'amarelo'
  ).length;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans flex flex-col antialiased">
      
      {/* Header with Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        pendingReviewsCount={pendingReviewsCount}
      />

      {/* Main Content View */}
      <main className="flex-1 pb-16">
        {activeTab === 'student' && (
          <StudentView
            questions={questions}
            selectedQuestionId={selectedQuestionId}
            onSelectQuestionId={setSelectedQuestionId}
            onEvaluationCreated={handleEvaluationCreated}
          />
        )}

        {activeTab === 'teacher' && (
          <TeacherDashboard
            evaluations={evaluations}
            onSelectEvaluation={(item) => setInspectingEval(item)}
            onResetEvaluations={handleResetEvaluations}
          />
        )}

        {activeTab === 'questions' && (
          <QuestionBank
            questions={questions}
            selectedQuestionId={selectedQuestionId}
            onSelectQuestionId={setSelectedQuestionId}
            onQuestionCreated={handleQuestionCreated}
          />
        )}

        {activeTab === 'analytics' && (
          <DiagnosticReport question={currentQuestion} />
        )}

        {activeTab === 'calibration' && (
          <CalibrationView
            evaluations={evaluations}
            question={currentQuestion}
          />
        )}
      </main>

      {/* Inspection Modal */}
      {inspectingEval && (
        <EvaluationDetailModal
          evaluation={inspectingEval}
          question={currentQuestion}
          onClose={() => setInspectingEval(null)}
          onSaveOverride={handleSaveOverride}
        />
      )}

      {/* Footer */}
      <footer className="bg-[#0F172A] text-slate-400 text-xs py-5 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Avaliador IA de Questões Dissertativas — Sistema de Avaliação baseado em Rubrica Explícita</span>
          <span className="text-slate-500">Assistido por Gemini AI | CORE-EVAL Engine</span>
        </div>
      </footer>

    </div>
  );
}
