import React, { useState, useMemo } from 'react';
import { questions } from './data';
import { Question } from './types';
import { Check, X, ChevronDown, ChevronUp, ArrowUp } from 'lucide-react';

type FilterType = 'all' | 'recall' | 'critical' | 'unanswered' | 'wrong';

const SET_SIZE = 50;

export default function App() {
  const [answered, setAnswered] = useState<Record<number, number>>({});
  const [filter, setFilter] = useState<FilterType>('all');
  const [currentSet, setCurrentSet] = useState<number>(0);
  const [showSetDropdown, setShowSetDropdown] = useState(false);
  const [showScore, setShowScore] = useState(false);

  const numSets = Math.ceil(questions.length / SET_SIZE);
  const setOptions = Array.from({ length: numSets }, (_, i) => {
    const isBonus = i * SET_SIZE >= 300;
    return {
      id: i,
      label: `Revision Set ${i + 1} ${isBonus ? '(Bonus)' : '(Original)'}: Questions ${i * SET_SIZE + 1} - ${Math.min((i + 1) * SET_SIZE, questions.length)}`
    };
  });

  const activeQuestions = useMemo(() => {
    return questions.slice(currentSet * SET_SIZE, (currentSet + 1) * SET_SIZE);
  }, [currentSet]);

  const filteredQuestions = useMemo(() => {
    return activeQuestions.filter(q => {
      if (filter === 'all') return true;
      if (filter === 'recall') return q.type === 'recall';
      if (filter === 'critical') return q.type === 'critical';
      if (filter === 'unanswered') return answered[q.id] === undefined;
      if (filter === 'wrong') return answered[q.id] !== undefined && answered[q.id] !== q.correct;
      return true;
    });
  }, [filter, answered, activeQuestions]);

  const stats = useMemo(() => {
    const total = activeQuestions.length;
    let ansCount = 0;
    let correct = 0;
    activeQuestions.forEach((q) => {
      const idx = answered[q.id];
      if (idx !== undefined) {
        ansCount++;
        if (q.correct === idx) correct++;
      }
    });
    const wrong = ansCount - correct;
    const remain = total - ansCount;
    const pct = ansCount > 0 ? Math.round((correct / ansCount) * 100) : 0;
    const progressPct = total > 0 ? Math.round((ansCount / total) * 100) : 0;
    return { total, ansCount, correct, wrong, remain, pct, progressPct };
  }, [answered, activeQuestions]);

  const handleAnswer = (qid: number, idx: number) => {
    if (answered[qid] !== undefined) return;
    setAnswered(prev => ({ ...prev, [qid]: idx }));
  };

  const getPerformanceMessage = () => {
    if (stats.ansCount < stats.total) return `You have ${stats.remain} unanswered questions remaining in this set. Keep going!`;
    if (stats.pct >= 90) return '🌟 Outstanding! You\'ve mastered these concepts. You\'re ready for clinical application.';
    if (stats.pct >= 75) return '✓ Good performance! Review the explanations for any missed questions and you\'ll be fully prepared.';
    if (stats.pct >= 60) return 'Keep studying! Re-read the explanations carefully and attempt unanswered questions.';
    return 'More review needed. Go through each explanation and use the exam tips provided.';
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const modules = {
    module1: { title: 'Module 1: Growth, Development & Principles', badge: 'General Concepts' },
    module2: { title: 'Module 2: Embryonic Development & Fetal Circulation', badge: 'Embryology' },
    module3: { title: 'Module 3: Growth & Development in Early Childhood', badge: 'Paediatrics' },
    p_module1: { title: 'Module 1: Intro to Pediatrics & Human Development', badge: 'Definitions · Meiosis' },
    p_module2: { title: 'Module 2: Embryonic Development & Fetal Circulation', badge: 'Embryology' },
    p_module3: { title: 'Module 3: Pediatric Nursing Principles', badge: 'FCC · Atraumatic Care' },
    p_module4: { title: 'Module 4: Pediatric History Taking', badge: 'I CHIEF DOCTOR · Milestones' }
  };

  // Group filtered questions by module for rendering
  const groupedQuestions = useMemo(() => {
    const groups: Record<string, Question[]> = {};
    filteredQuestions.forEach(q => {
      if (!groups[q.module]) groups[q.module] = [];
      groups[q.module].push(q);
    });
    return groups;
  }, [filteredQuestions]);

  const restartQuiz = () => {
    setAnswered({});
    setShowScore(false);
    scrollToTop();
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#e6edf3] font-sans pb-24 selection:bg-[#58a6ff] selection:text-white">
      {/* Header Section */}
      <header className="sticky top-0 z-50 bg-[#161b22] border-b border-[#30363d] pt-3 pb-3 px-4 sm:px-6 text-center shadow-lg">
        <h1 className="text-lg sm:text-xl font-bold leading-tight tracking-tight text-[#e6edf3] mb-2">
          Paediatrics 1 Revision
        </h1>
        
        {/* Progress Bar Container */}
        <div className="max-w-2xl mx-auto px-2 sm:px-4">
          <div className="flex justify-between text-xs text-[#8b949e] mb-1 font-medium">
            <span>{stats.ansCount} / {stats.total} Answered (Set {currentSet + 1})</span>
            <span>{stats.progressPct}%</span>
          </div>
          <div className="h-1.5 bg-[#30363d] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#58a6ff] rounded-full transition-all duration-500 ease-out"
              style={{ width: `${stats.progressPct}%` }}
            />
          </div>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 py-2 px-2 sm:py-3 sm:px-4 bg-[#21262d] border-b border-[#30363d]">
        <div className="flex items-center gap-1.5 sm:gap-2 text-[0.65rem] sm:text-xs font-medium py-1 px-2.5 sm:px-3 rounded-full bg-[#161b22] border border-[#30363d]">
          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#58a6ff]" /><span><span className="sm:hidden">{stats.total} Total</span><span className="hidden sm:inline">{stats.total} Questions</span></span>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 text-[0.65rem] sm:text-xs font-medium py-1 px-2.5 sm:px-3 rounded-full bg-[#161b22] border border-[#30363d]">
          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#3fb950]" /><span>{stats.correct} Correct</span>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 text-[0.65rem] sm:text-xs font-medium py-1 px-2.5 sm:px-3 rounded-full bg-[#161b22] border border-[#30363d]">
          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#f85149]" /><span>{stats.wrong} Wrong</span>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 text-[0.65rem] sm:text-xs font-medium py-1 px-2.5 sm:px-3 rounded-full bg-[#161b22] border border-[#30363d]">
          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#e3b341]" /><span><span className="sm:hidden">{stats.remain} Remain</span><span className="hidden sm:inline">{stats.remain} Remaining</span></span>
        </div>
      </div>

      {/* Revision Sets Dropdown */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4 pb-2 relative z-40">
        <button 
          onClick={() => setShowSetDropdown(!showSetDropdown)}
          onBlur={() => setTimeout(() => setShowSetDropdown(false), 200)}
          className="w-full flex items-center justify-between py-2.5 px-4 bg-[#161b22] border border-[#30363d] rounded-lg text-sm font-medium text-[#e6edf3] hover:border-[#58a6ff] transition-colors"
        >
          <span>{setOptions.find(s => s.id === currentSet)?.label || 'Select Revision Set'}</span>
          {showSetDropdown ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {showSetDropdown && (
          <div className="absolute left-4 right-4 sm:left-6 sm:right-6 mt-2 bg-[#161b22] border border-[#30363d] rounded-lg shadow-xl overflow-hidden z-50">
            {setOptions.map(s => (
              <button
                key={s.id}
                onClick={() => {
                  setCurrentSet(s.id);
                  setShowSetDropdown(false);
                  scrollToTop();
                }}
                className={`w-full text-left px-4 py-3 text-sm border-b border-[#30363d]/50 last:border-b-0 transition-colors ${
                  currentSet === s.id 
                    ? 'bg-[#3fb950]/10 text-[#3fb950] font-semibold'
                    : 'text-[#8b949e] hover:bg-[#21262d] hover:text-[#e6edf3]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-2 pt-2 pb-4 px-4 sm:px-6 max-w-4xl mx-auto border-b border-[#30363d]/50">
        {[
          { id: 'all', label: `All (${activeQuestions.length})` },
          { id: 'recall', label: 'Recall' },
          { id: 'critical', label: 'Critical' },
          { id: 'unanswered', label: 'Unanswered' },
          { id: 'wrong', label: 'Review Wrong' }
        ].map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id as FilterType)}
            className={`py-1 sm:py-1.5 px-3 sm:px-4 rounded-full border text-[0.65rem] sm:text-xs font-medium transition-all duration-200 ${
              filter === f.id 
                ? 'bg-[#58a6ff] border-[#58a6ff] text-white' 
                : 'bg-[#161b22] border-[#30363d] text-[#8b949e] hover:border-[#58a6ff] hover:text-[#58a6ff]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <main className="max-w-4xl mx-auto px-4 pt-6 pb-8">
        
        {/* Score Modal */}
        {showScore && (
          <div className="bg-[#1c2330] border border-[#30363d] rounded-xl p-8 text-center my-8 animate-in slide-in-from-top-4 duration-400">
            <div className="font-bold text-6xl text-[#58a6ff] leading-none mb-2">{stats.pct}%</div>
            <div className="text-[#8b949e] text-sm">{stats.ansCount} of {stats.total} questions answered</div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8">
              <div className="bg-[#21262d] border border-[#30363d] rounded-lg p-3">
                <div className="text-2xl font-bold text-[#3fb950]">{stats.correct}</div>
                <div className="text-xs text-[#8b949e] mt-1">Correct</div>
              </div>
              <div className="bg-[#21262d] border border-[#30363d] rounded-lg p-3">
                <div className="text-2xl font-bold text-[#f85149]">{stats.wrong}</div>
                <div className="text-xs text-[#8b949e] mt-1">Incorrect</div>
              </div>
              <div className="bg-[#21262d] border border-[#30363d] rounded-lg p-3 col-span-2 sm:col-span-1">
                <div className="text-2xl font-bold text-[#8b949e]">{stats.remain}</div>
                <div className="text-xs text-[#8b949e] mt-1">Unanswered</div>
              </div>
            </div>
            
            <p className="text-[#8b949e] text-sm mt-6">{getPerformanceMessage()}</p>
            
            <button 
              onClick={restartQuiz}
              className="mt-8 py-3 px-8 bg-[#58a6ff] hover:bg-[#79bfff] text-white rounded-lg font-semibold text-sm transition-all duration-200 transform hover:-translate-y-px"
            >
              ↺ Restart All Questions
            </button>
          </div>
        )}

        {filteredQuestions.length === 0 ? (
          <p className="text-center text-[#8b949e] py-12">No questions match this filter.</p>
        ) : (
          Object.keys(groupedQuestions).map((moduleKey) => {
            const moduleQuestions = groupedQuestions[moduleKey];
            const m = modules[moduleKey as keyof typeof modules] || { title: moduleKey, badge: 'General' };
            return (
              <div key={moduleKey} className="mb-8">
                <div className="flex items-center gap-4 mt-8 mb-4">
                  <h2 className="font-bold text-lg text-[#e3b341]">{m.title}</h2>
                  <div className="flex-1 h-px bg-[#30363d]" />
                  <span className="hidden sm:inline-block bg-[#e3b341]/10 border border-[#e3b341]/30 text-[#e3b341] text-[0.65rem] font-semibold tracking-widest uppercase py-1 px-3 rounded-full whitespace-nowrap">
                    {m.badge}
                  </span>
                </div>
                
                <div className="flex flex-col gap-5">
                  {moduleQuestions.map((q: Question) => (
                    <QuestionCard 
                      key={q.id} 
                      q={q} 
                      answeredIdx={answered[q.id]} 
                      onAnswer={(idx) => handleAnswer(q.id, idx)} 
                    />
                  ))}
                </div>
              </div>
            );
          })
        )}
      </main>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#161b22]/90 backdrop-blur-md border-t border-[#30363d] py-2 sm:py-3 px-4 sm:px-6 flex items-center justify-center gap-3 sm:gap-4 z-40">
        <button 
          onClick={scrollToTop}
          className="flex items-center gap-1 sm:gap-1.5 py-1.5 px-3 sm:py-2 sm:px-5 rounded-lg border border-[#30363d] bg-[#1c2330] text-[#e6edf3] text-[0.7rem] sm:text-sm font-medium hover:border-[#58a6ff] hover:text-[#58a6ff] transition-all"
        >
          <ArrowUp size={14} className="sm:hidden" />
          <ArrowUp size={16} className="hidden sm:block" />
          Top
        </button>
        <span className="font-mono text-[0.65rem] sm:text-xs text-[#8b949e] min-w-[50px] sm:min-w-[70px] text-center">
          {stats.remain} left
        </span>
      </div>
    </div>
  );
}

const QuestionCard: React.FC<{ q: Question; answeredIdx?: number; onAnswer: (idx: number) => void }> = ({ q, answeredIdx, onAnswer }) => {
  const [showExp, setShowExp] = useState(false);
  const letters = ['A', 'B', 'C', 'D'];
  const isAnswered = answeredIdx !== undefined;
  const isCorrect = isAnswered && answeredIdx === q.correct;
  
  return (
    <div className={`bg-[#1c2330] border rounded-xl overflow-hidden shadow-lg transition-all duration-300 animate-in slide-in-from-bottom-4 ${
      isCorrect ? 'border-[#3fb950]' : (isAnswered && !isCorrect ? 'border-[#f85149]' : 'border-[#30363d]')
    }`}>
      <div className="flex items-start gap-3 p-4 sm:p-5 pb-3">
        <span className="bg-[#21262d] border border-[#30363d] text-[#8b949e] font-mono text-xs font-medium py-1 px-2.5 rounded-md whitespace-nowrap mt-0.5 shrink-0">
          Q{q.id}
        </span>
        <p className="text-[0.95rem] font-medium leading-relaxed text-[#e6edf3] flex-1" dangerouslySetInnerHTML={{ __html: q.text }} />
      </div>

      <div className="px-4 sm:px-5 pb-4 flex flex-col gap-2">
        {q.options.map((opt, i) => {
          let btnClass = "bg-[#21262d] border-[#30363d] text-[#e6edf3] hover:border-[#58a6ff] hover:bg-[#58a6ff]/10";
          let letterClass = "bg-[#161b22] border-[#30363d] text-[#8b949e]";
          
          if (isAnswered) {
            btnClass = "opacity-90 bg-[#21262d] border-[#30363d] text-[#e6edf3]"; // default disabled state
            
            if (i === answeredIdx && isCorrect) {
              btnClass = "border-[#3fb950] bg-[#3fb950]/10";
              letterClass = "bg-[#3fb950] border-[#3fb950] text-[#0d1117]";
            } else if (i === answeredIdx && !isCorrect) {
              btnClass = "border-[#f85149] bg-[#f85149]/10";
              letterClass = "bg-[#f85149] border-[#f85149] text-white";
            } else if (i === q.correct && !isCorrect) {
              btnClass = "border-[#3fb950]/40 bg-[#3fb950]/5";
              letterClass = "border-[#3fb950] text-[#3fb950]";
            }
          }

          return (
            <button
              key={i}
              disabled={isAnswered}
              onClick={() => onAnswer(i)}
              className={`flex items-start gap-3 p-3 rounded-lg border text-left transition-all duration-200 w-full text-sm leading-relaxed ${btnClass} disabled:cursor-default`}
            >
              <div className={`font-mono text-xs font-medium w-6 h-6 rounded flex items-center justify-center shrink-0 border transition-all ${letterClass}`}>
                {letters[i]}
              </div>
              <span className="mt-0.5">{opt.substring(3)}</span>
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className="animate-in fade-in zoom-in-95 duration-200">
          <div className="flex items-center gap-2.5 px-4 sm:px-5 py-2.5 pb-3">
            {isCorrect ? (
              <Check size={18} className="text-[#3fb950]" />
            ) : (
              <X size={18} className="text-[#f85149]" />
            )}
            <span className={`text-sm font-medium ${isCorrect ? 'text-[#3fb950]' : 'text-[#f85149]'}`}>
              {isCorrect ? 'Correct!' : `Incorrect — correct answer: ${letters[q.correct]}`}
            </span>
          </div>

          <button 
            onClick={() => setShowExp(!showExp)}
            className={`mx-4 sm:mx-5 mb-4 py-2 px-4 bg-transparent border rounded-lg text-sm font-medium flex items-center space-x-2 transition-all ${
              showExp ? 'text-[#58a6ff] border-[#58a6ff]' : 'text-[#8b949e] border-[#30363d] hover:text-[#58a6ff] hover:border-[#58a6ff]'
            }`}
          >
            <span>{showExp ? 'Hide Explanation' : 'Show Explanation'}</span>
            {showExp ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {showExp && (
            <div className="mx-4 sm:mx-5 mb-5 border border-[#30363d] rounded-lg overflow-hidden animate-in slide-in-from-top-2 fade-in duration-200">
              <div className="p-4 border-b border-[#30363d] text-sm leading-relaxed">
                <div className="text-[0.65rem] font-bold tracking-widest uppercase text-[#3fb950] mb-2 flex items-center gap-1.5">
                  ✓ Why this answer is correct
                </div>
                <p className="text-[#8b949e] [&>strong]:text-[#e6edf3]" dangerouslySetInnerHTML={{ __html: q.explanation }} />
              </div>
              <div className="p-4 text-sm leading-relaxed">
                <div className="text-[0.65rem] font-bold tracking-widest uppercase text-[#e3b341] mb-2 flex items-center gap-1.5">
                  ★ Exam Approach Tip
                </div>
                <p className="text-[#8b949e] [&>strong]:text-[#e6edf3]">{q.tip}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
