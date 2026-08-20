import React, { useState } from 'react';
import { useSafetyData } from '../context/SafetyDataContext';
import { useAuth } from '../context/AuthContext';
import { TrainingCourse } from '../types';
import {
  GraduationCap,
  CheckCircle2,
  Award,
  Play,
  Clock,
  BookOpen,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';

export const TrainingCenterView: React.FC = () => {
  const { trainingCourses, trainingProgress, completeTrainingQuiz } = useSafetyData();
  const { currentUser } = useAuth();

  const [activeCourse, setActiveCourse] = useState<TrainingCourse | null>(trainingCourses[0]);
  const [currentAnswers, setCurrentAnswers] = useState<{ [qIdx: number]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [activeCert, setActiveCert] = useState<{ courseTitle: string; certId: string } | null>(null);

  const handleSelectCourse = (course: TrainingCourse) => {
    setActiveCourse(course);
    setCurrentAnswers({});
    setQuizSubmitted(false);
  };

  const handleSelectAnswer = (qIdx: number, optIdx: number) => {
    setCurrentAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleGradeQuiz = () => {
    if (!activeCourse) return;
    let correctCount = 0;
    activeCourse.quizQuestions.forEach((q, idx) => {
      if (currentAnswers[idx] === q.correctAnswerIndex) {
        correctCount += 1;
      }
    });

    const score = Math.round((correctCount / activeCourse.quizQuestions.length) * 100);
    completeTrainingQuiz(activeCourse.id, score);
    setQuizSubmitted(true);
  };

  const progress = activeCourse ? trainingProgress[activeCourse.id] : undefined;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-blue-400 uppercase tracking-wider">
              WORKFORCE SAFETY COMPETENCY & TRAINING
            </span>
            <span className="text-[10px] px-2 py-0.2 rounded bg-slate-800 text-slate-400 font-mono border border-slate-700">
              DIGITAL CERTIFICATION
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            Safety Academy & Certification Hub
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Interactive micro-modules and competency assessments for critical industrial safety protocols.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700 text-xs font-mono text-slate-300">
          <Award className="w-4 h-4 text-amber-400" />
          <span>Learner: <strong className="text-white">{currentUser.name}</strong></span>
        </div>
      </div>

      {/* Courses Catalog & Active Player Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Course Catalog (1 col) */}
        <div className="space-y-3">
          <div className="text-xs font-mono font-bold text-slate-400 uppercase">COURSE MODULES:</div>
          {trainingCourses.map((course) => {
            const isSelected = activeCourse?.id === course.id;
            const courseProgress = trainingProgress[course.id];
            return (
              <div
                key={course.id}
                onClick={() => handleSelectCourse(course)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-blue-950/40 border-blue-500 text-white shadow-lg shadow-blue-950/20'
                    : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-blue-400 font-bold">{course.id}</span>
                  <div className="flex items-center gap-1 text-[10px] text-slate-400 font-mono">
                    <Clock className="w-3 h-3" />
                    <span>{course.durationMinutes} min</span>
                  </div>
                </div>

                <h3 className="font-bold text-xs text-white mt-1">{course.title}</h3>
                <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2">{course.description}</p>

                <div className="flex items-center justify-between pt-2 mt-2 border-t border-slate-800/60 text-[10px] font-mono">
                  <span className="text-slate-500">{course.category}</span>
                  {courseProgress?.completed ? (
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Certified ({courseProgress.score}%)
                    </span>
                  ) : (
                    <span className="text-amber-400 font-semibold">Incomplete</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Active Course Content & Interactive Quiz (2 cols) */}
        {activeCourse && (
          <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-2">
              <div>
                <span className="text-[10px] font-mono text-blue-400 font-bold">{activeCourse.id} • {activeCourse.category}</span>
                <h3 className="text-lg font-bold text-white mt-0.5">{activeCourse.title}</h3>
              </div>

              {progress?.completed && (
                <button
                  onClick={() => setActiveCert({ courseTitle: activeCourse.title, certId: progress.certificateId || 'CERT-TC-2026' })}
                  className="px-3 py-1.5 rounded-lg bg-emerald-950 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-900 text-xs font-bold flex items-center gap-1.5"
                >
                  <Award className="w-4 h-4 text-emerald-400" />
                  <span>View Certificate</span>
                </button>
              )}
            </div>

            {/* Micro-Module Text Content */}
            <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-800 space-y-2">
              <div className="text-xs font-mono font-bold text-slate-300 uppercase flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-blue-400" />
                <span>Standard Operating Safety Principles:</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">{activeCourse.content}</p>
            </div>

            {/* Interactive Knowledge Quiz */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between">
                <div className="text-xs font-mono font-bold text-amber-400 uppercase">
                  COMPETENCY ASSESSMENT QUIZ ({activeCourse.quizQuestions.length} Questions):
                </div>
                <span className="text-[11px] text-slate-400 font-mono">Passing Grade: 66%+</span>
              </div>

              <div className="space-y-4">
                {activeCourse.quizQuestions.map((q, qIdx) => {
                  const selectedOpt = currentAnswers[qIdx];
                  return (
                    <div key={q.id} className="p-4 rounded-xl bg-slate-800/40 border border-slate-800 space-y-2.5">
                      <div className="text-xs font-bold text-white flex items-start gap-2">
                        <span className="text-blue-400 font-mono">Q{qIdx + 1}.</span>
                        <span>{q.question}</span>
                      </div>

                      <div className="space-y-1.5">
                        {q.options.map((opt, optIdx) => {
                          const isPicked = selectedOpt === optIdx;
                          const isCorrect = quizSubmitted && optIdx === q.correctAnswerIndex;
                          const isWrong = quizSubmitted && isPicked && optIdx !== q.correctAnswerIndex;

                          return (
                            <div
                              key={optIdx}
                              onClick={() => !quizSubmitted && handleSelectAnswer(qIdx, optIdx)}
                              className={`p-2.5 rounded-lg border text-xs cursor-pointer transition-all ${
                                isCorrect
                                  ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-bold'
                                  : isWrong
                                  ? 'bg-red-950/80 border-red-500 text-red-200'
                                  : isPicked
                                  ? 'bg-blue-950/80 border-blue-500 text-blue-100 font-semibold'
                                  : 'bg-slate-800/80 border-slate-700/60 text-slate-300 hover:bg-slate-700'
                              }`}
                            >
                              {opt}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Quiz Submit Bar */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                {quizSubmitted ? (
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-white">
                      Score: <strong className={progress?.completed ? 'text-emerald-400' : 'text-red-400'}>{progress?.score}%</strong>
                    </span>
                    <button
                      onClick={() => {
                        setQuizSubmitted(false);
                        setCurrentAnswers({});
                      }}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold"
                    >
                      Retake Quiz
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleGradeQuiz}
                    disabled={Object.keys(currentAnswers).length < activeCourse.quizQuestions.length}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-wider transition-all disabled:opacity-50 shadow-md shadow-blue-500/20"
                  >
                    Submit Quiz Answers & Grade
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Digital Certificate Viewer Modal */}
      {activeCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-gradient-to-br from-slate-900 via-[#10192e] to-slate-900 border-2 border-amber-500/50 rounded-2xl max-w-xl w-full p-8 shadow-2xl space-y-6 text-center text-slate-100 relative">
            <div className="w-16 h-16 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto border-2 border-amber-500/40">
              <Award className="w-9 h-9" />
            </div>

            <div className="space-y-1">
              <div className="text-[10px] font-mono tracking-widest uppercase text-amber-400 font-bold">
                SAFETY360 DIGITAL SAFETY ACADEMY
              </div>
              <h3 className="text-2xl font-serif font-black text-white">Certificate of Safety Competency</h3>
              <p className="text-xs text-slate-400">This credential verifies successful completion of HSE critical standard:</p>
            </div>

            <div className="py-3 px-4 bg-slate-800/60 rounded-xl border border-slate-700">
              <div className="text-lg font-bold text-cyan-300">{activeCert.courseTitle}</div>
              <div className="text-xs text-slate-400 mt-1">Conferred to: <strong className="text-white">{currentUser.name}</strong> ({currentUser.employeeId})</div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-slate-500 pt-2 border-t border-slate-800">
              <span>Cert ID: <strong className="text-amber-400">{activeCert.certId}</strong></span>
              <span>Issue Date: {new Date().toISOString().split('T')[0]}</span>
            </div>

            <button
              onClick={() => setActiveCert(null)}
              className="px-6 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold"
            >
              Close Certificate
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
