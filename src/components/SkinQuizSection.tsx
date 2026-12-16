import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  BarChart3,
} from 'lucide-react';
import {
  QUIZ_QUESTIONS,
  SKIN_TYPE_PROFILES,
  calculateQuizResult,
} from '../data/quizData';
import type { GenderFocus, SkinType } from '../types/skincare';
import { loadQuizAnswers, saveQuizAnswers } from '../utils/storage';

interface SkinQuizSectionProps {
  gender: GenderFocus;
  onApplySkinTypeToBuilder: (skinType: SkinType) => void;
}

const SKIN_TYPE_SHORT_LABELS: Record<SkinType, string> = {
  normal: 'Normal',
  oily: 'Oily',
  dry: 'Dry',
  combination: 'Combination',
  sensitive: 'Sensitive',
};

export const SkinQuizSection: React.FC<SkinQuizSectionProps> = ({
  gender,
  onApplySkinTypeToBuilder,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>(() =>
    loadQuizAnswers()
  );
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isCalculating, setIsCalculating] = useState<boolean>(false);
  const [showResult, setShowResult] = useState<boolean>(() => {
    const saved = loadQuizAnswers();
    return QUIZ_QUESTIONS.every((q) => Boolean(saved[q.id]));
  });
  const [validationError, setValidationError] = useState<string>('');

  const totalQuestions = QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const selectedOptionId = answers[currentQuestion.id] || '';
  const answeredCount = QUIZ_QUESTIONS.filter((q) => Boolean(answers[q.id])).length;
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  const handleSelectOption = (optionId: string) => {
    const updated = { ...answers, [currentQuestion.id]: optionId };
    setAnswers(updated);
    saveQuizAnswers(updated);
    setValidationError('');
  };

  const handlePrevious = () => {
    setValidationError('');
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (!selectedOptionId) {
      setValidationError('Please select one option that best matches your skin before continuing.');
      return;
    }
    setValidationError('');

    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
      return;
    }

    // Complete quiz with brief transparent calculation state
    setIsCalculating(true);
    window.setTimeout(() => {
      setIsCalculating(false);
      setShowResult(true);
    }, 320);
  };

  const handleRetake = () => {
    setAnswers({});
    saveQuizAnswers({});
    setCurrentIndex(0);
    setShowResult(false);
    setValidationError('');
  };

  const result = showResult ? calculateQuizResult(answers) : null;
  const profile = result ? SKIN_TYPE_PROFILES[result.primaryType] : null;

  return (
    <section id="skin-quiz" className="py-16 sm:py-24 bg-white/65 backdrop-blur-[2px] border-y border-[#E6DDCA]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs uppercase tracking-[0.22em] text-[#76551C] font-semibold">
            Interactive Skin Analysis
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#3D3024] mt-2">
            Find your likely skin type
          </h2>
          <p className="text-sm sm:text-base text-[#82796C] mt-3">
            Seven quick observations with a transparent point-by-point score breakdown. Informational guidance only—never a medical diagnosis.
          </p>
        </div>

        {/* Quiz Container */}
        <div className="bg-[#FAF7F0] border border-[#E6DDCA] rounded-3xl p-5 sm:p-8 lg:p-10 shadow-[0_12px_40px_-16px_rgba(61,48,36,0.12)]">
          {isCalculating ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-12 h-12 rounded-full border-2 border-[#E6DDCA] border-t-[#76551C] animate-spin mx-auto" />
              <p className="font-editorial text-2xl text-[#3D3024]">
                Calculating your transparent score breakdown...
              </p>
              <p className="text-sm text-[#82796C]">
                Tallying weighted observations across Normal, Oily, Dry, Combination, and Sensitive patterns.
              </p>
            </div>
          ) : showResult && result && profile ? (
            <div className="space-y-8 animate-fade-slide">
              {/* Result Banner */}
              <div className="bg-white border border-[#E6DDCA] rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F4EEDD] text-[#76551C] text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Likely Skin Type Match</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleRetake}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#82796C] hover:text-[#76551C] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Retake Quiz</span>
                  </button>
                </div>

                <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#3D3024]">
                  {profile.name}
                </h3>
                <p className="text-sm font-medium text-[#76551C] mt-1">
                  {profile.tagline}
                </p>
                <p className="text-sm sm:text-base text-[#3D3024]/90 mt-4 leading-relaxed">
                  {profile.explanation}
                </p>

                {/* Gender-context editorial note */}
                <div className="mt-5 p-4 rounded-xl bg-[#F4EEDD]/70 border border-[#E6DDCA] text-xs sm:text-sm text-[#3D3024]">
                  <span className="font-semibold text-[#76551C] capitalize">
                    Practical {gender} context:{' '}
                  </span>
                  {gender === 'women' ? profile.womenNote : profile.menNote}
                </div>
              </div>

              {/* Transparent Score Breakdown & Practical Tips */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white border border-[#E6DDCA] rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <BarChart3 className="w-4 h-4 text-[#76551C]" aria-hidden="true" />
                    <h4 className="font-editorial text-2xl font-semibold text-[#3D3024]">
                      Transparent Score Breakdown
                    </h4>
                  </div>
                  <p className="text-xs text-[#82796C] mb-5">
                    Each answer adds 0–3 points to relevant skin patterns. Here is your exact tally across all {answeredCount} questions:
                  </p>
                  <div className="space-y-3.5">
                    {(Object.keys(result.scores) as SkinType[])
                      .sort((a, b) => result.scores[b] - result.scores[a])
                      .map((typeKey) => {
                        const score = result.scores[typeKey];
                        const pct = result.percentages[typeKey];
                        const isTop = typeKey === result.primaryType;
                        return (
                          <div key={typeKey} className="space-y-1">
                            <div className="flex items-center justify-between text-xs">
                              <span
                                className={`font-semibold ${
                                  isTop ? 'text-[#76551C]' : 'text-[#3D3024]'
                                }`}
                              >
                                {SKIN_TYPE_SHORT_LABELS[typeKey]}
                                {isTop ? ' (Primary Match)' : ''}
                              </span>
                              <span className="text-[#82796C]">
                                {score} pts ({pct}%)
                              </span>
                            </div>
                            <div className="h-2.5 w-full rounded-full bg-[#F4EEDD] overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-500 ${
                                  isTop ? 'bg-[#76551C]' : 'bg-[#C9B99B]'
                                }`}
                                style={{ width: `${Math.max(pct, 4)}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>

                <div className="bg-white border border-[#E6DDCA] rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <h4 className="font-editorial text-2xl font-semibold text-[#3D3024] mb-4">
                      Practical Skincare Tips
                    </h4>
                    <ul className="space-y-3">
                      {profile.practicalTips.map((tip, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-[#3D3024]/90"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#76551C] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E6DDCA] flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onApplySkinTypeToBuilder(result.primaryType)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#76551C] hover:bg-[#5C4114] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <span>Build Routine for {SKIN_TYPE_SHORT_LABELS[result.primaryType]}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Non-medical disclaimer */}
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-[#E6DDCA] text-xs text-[#82796C]">
                <ShieldAlert
                  className="w-4 h-4 text-[#76551C] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p>
                  <strong className="text-[#3D3024]">Educational Notice:</strong>{' '}
                  This questionnaire estimates general skin tendencies based on self-reported habits and is not a medical diagnosis. Skin behavior can shift with climate, stress, medications, and age. Consult a qualified dermatologist for persistent acne, eczema, rosacea, or unexplained rashes.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-6 animate-fade-slide">
              {/* Progress Bar & Question Counter */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#76551C] uppercase tracking-[0.15em]">
                    Question {currentIndex + 1} of {totalQuestions}
                  </span>
                  <span className="text-[#82796C]">{progressPercent}% complete</span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={progressPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Skin quiz progress"
                  className="h-2 w-full rounded-full bg-[#E6DDCA] overflow-hidden"
                >
                  <div
                    className="h-full bg-[#76551C] rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Question Prompt */}
              <div className="pt-2">
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#3D3024]">
                  {currentQuestion.prompt}
                </h3>
                <p className="text-sm text-[#82796C] mt-1.5">
                  {currentQuestion.subtitle}
                </p>
              </div>

              {/* Options */}
              <div className="space-y-3" role="radiogroup" aria-label={currentQuestion.prompt}>
                {currentQuestion.options.map((option) => {
                  const isSelected = selectedOptionId === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => handleSelectOption(option.id)}
                      className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all flex items-start justify-between gap-4 cursor-pointer ${
                        isSelected
                          ? 'bg-white border-[#76551C] ring-2 ring-[#76551C]/15 shadow-sm'
                          : 'bg-white/85 border-[#E6DDCA] hover:border-[#76551C]/60 hover:bg-white'
                      }`}
                    >
                      <div>
                        <span className="block text-sm sm:text-base font-medium text-[#3D3024]">
                          {option.label}
                        </span>
                        {option.helper && (
                          <span className="block text-xs text-[#82796C] mt-1">
                            {option.helper}
                          </span>
                        )}
                      </div>
                      <span
                        aria-hidden="true"
                        className={`w-5 h-5 rounded-full border shrink-0 mt-0.5 flex items-center justify-center transition-colors ${
                          isSelected
                            ? 'border-[#76551C] bg-[#76551C]'
                            : 'border-[#C9B99B] bg-transparent'
                        }`}
                      >
                        {isSelected && (
                          <span className="w-2 h-2 rounded-full bg-white" />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              {validationError && (
                <p role="alert" className="text-xs font-medium text-[#9A3B26]">
                  {validationError}
                </p>
              )}

              {/* Navigation Buttons */}
              <div className="pt-4 border-t border-[#E6DDCA] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handlePrevious}
                  disabled={currentIndex === 0}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E6DDCA] bg-white text-sm font-semibold text-[#3D3024] disabled:opacity-40 disabled:cursor-not-allowed hover:border-[#76551C] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#76551C] hover:bg-[#5C4114] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>
                    {currentIndex === totalQuestions - 1
                      ? 'See My Results'
                      : 'Next Question'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
