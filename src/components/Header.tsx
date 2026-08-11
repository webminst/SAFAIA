import React from 'react';
import { 
  GraduationCap, 
  LayoutDashboard, 
  BarChart3, 
  GitCompare, 
  Sparkles,
  BookOpen
} from 'lucide-react';

export type TabType = 'student' | 'teacher' | 'questions' | 'analytics' | 'calibration';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  pendingReviewsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  pendingReviewsCount
}) => {
  return (
    <header className="bg-[#0F172A] text-white border-b border-slate-800 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & System Name */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded bg-blue-500 flex items-center justify-center text-white font-bold text-lg shadow-sm">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-base sm:text-lg tracking-tight text-white">Avaliador IA</span>
                <span className="px-2 py-0.5 text-[11px] font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded">
                  Rubrica Explícita
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Sistema de Avaliação Formativa com Assistência de IA
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center space-x-1 sm:space-x-2 overflow-x-auto py-2">
            <button
              onClick={() => setActiveTab('student')}
              className={`px-3 py-2 rounded-md text-xs sm:text-sm font-medium transition-all flex items-center space-x-2 whitespace-nowrap ${
                activeTab === 'student'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Visão Aluno</span>
            </button>

            <button
              onClick={() => setActiveTab('teacher')}
              className={`px-3 py-2 rounded-md text-xs sm:text-sm font-medium transition-all flex items-center space-x-2 whitespace-nowrap relative ${
                activeTab === 'teacher'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Painel do Professor</span>
              {pendingReviewsCount > 0 && (
                <span className="ml-1 px-1.5 py-0.5 text-[10px] font-bold bg-amber-500 text-slate-950 rounded-full animate-pulse">
                  {pendingReviewsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('questions')}
              className={`px-3 py-2 rounded-md text-xs sm:text-sm font-medium transition-all flex items-center space-x-2 whitespace-nowrap ${
                activeTab === 'questions'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Banco de Questões</span>
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-3 py-2 rounded-md text-xs sm:text-sm font-medium transition-all flex items-center space-x-2 whitespace-nowrap ${
                activeTab === 'analytics'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Diagnóstico</span>
            </button>

            <button
              onClick={() => setActiveTab('calibration')}
              className={`px-3 py-2 rounded-md text-xs sm:text-sm font-medium transition-all flex items-center space-x-2 whitespace-nowrap ${
                activeTab === 'calibration'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <GitCompare className="w-4 h-4" />
              <span>Calibração Humano x IA</span>
            </button>
          </nav>

        </div>
      </div>
    </header>
  );
};
