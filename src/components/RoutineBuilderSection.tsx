import React, { useEffect, useRef, useState } from 'react';
import {
  BookmarkCheck,
  BookmarkPlus,
  ChevronDown,
  ChevronUp,
  Edit3,
  Moon,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  Check,
} from 'lucide-react';
import {
  AGE_GROUP_LABELS,
  BUDGET_LABELS,
  CONCERN_LABELS,
  SKIN_TYPE_LABELS,
  generatePersonalizedRoutine,
  type RoutineBuilderInput,
} from '../data/routineEngine';
import type {
  AgeGroup,
  BudgetLevel,
  GenderFocus,
  GeneratedRoutine,
  RoutineFocus,
  RoutineStep,
  SkinConcern,
  SkinType,
} from '../types/skincare';
import {
  loadActiveRoutine,
  loadSavedRoutines,
  saveActiveRoutine,
  saveRoutinesList,
} from '../utils/storage';

interface RoutineBuilderSectionProps {
  gender: GenderFocus;
  syncedSkinType: { value: SkinType; seq: number } | null;
  syncedAgeGroup: { value: AgeGroup; seq: number } | null;
}

const DEFAULT_INPUT: RoutineBuilderInput = {
  skinType: 'combination',
  ageGroup: '26-35',
  genderPreference: 'unspecified',
  concern: 'dullness',
  budget: 'balanced',
  focus: 'both',
};

export const RoutineBuilderSection: React.FC<RoutineBuilderSectionProps> = ({
  gender,
  syncedSkinType,
  syncedAgeGroup,
}) => {
  const [formInput, setFormInput] = useState<RoutineBuilderInput>(() => ({
    ...DEFAULT_INPUT,
    genderPreference: gender,
  }));
  const [activeRoutine, setActiveRoutine] = useState<GeneratedRoutine | null>(() => {
    const existing = loadActiveRoutine();
    return existing || generatePersonalizedRoutine(DEFAULT_INPUT);
  });
  const [savedRoutines, setSavedRoutines] = useState<GeneratedRoutine[]>(() =>
    loadSavedRoutines()
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [formError, setFormError] = useState('');
  const [toastMsg, setToastMsg] = useState('');
  const [expandedSteps, setExpandedSteps] = useState<Record<string, boolean>>({
    'am-cleanser': true,
    'pm-treatment': true,
  });
  const [editingStepId, setEditingStepId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<{
    productType: string;
    howToUse: string;
    userNote: string;
  }>({ productType: '', howToUse: '', userNote: '' });

  const genderRef = useRef(gender);
  useEffect(() => {
    genderRef.current = gender;
  }, [gender]);

  // Sync external triggers from Skin Quiz or All Ages section
  useEffect(() => {
    if (!syncedSkinType) return;
    setFormInput((prev) => {
      const next: RoutineBuilderInput = {
        ...prev,
        skinType: syncedSkinType.value,
        genderPreference: genderRef.current,
      };
      const generated = generatePersonalizedRoutine(next);
      setActiveRoutine(generated);
      saveActiveRoutine(generated);
      return next;
    });
    setToastMsg(`Routine updated for ${SKIN_TYPE_LABELS[syncedSkinType.value]}.`);
  }, [syncedSkinType]);

  useEffect(() => {
    if (!syncedAgeGroup) return;
    setFormInput((prev) => {
      const next: RoutineBuilderInput = {
        ...prev,
        ageGroup: syncedAgeGroup.value,
        genderPreference: genderRef.current,
      };
      const generated = generatePersonalizedRoutine(next);
      setActiveRoutine(generated);
      saveActiveRoutine(generated);
      return next;
    });
    setToastMsg(`Routine updated for age group ${AGE_GROUP_LABELS[syncedAgeGroup.value]}.`);
  }, [syncedAgeGroup]);

  useEffect(() => {
    if (!toastMsg) return;
    const t = window.setTimeout(() => setToastMsg(''), 3500);
    return () => window.clearTimeout(t);
  }, [toastMsg]);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formInput.skinType || !formInput.ageGroup || !formInput.concern) {
      setFormError('Please complete skin type, age group, and primary concern.');
      return;
    }
    setFormError('');
    setIsGenerating(true);
    setEditingStepId(null);

    window.setTimeout(() => {
      const generated = generatePersonalizedRoutine(formInput);
      setActiveRoutine(generated);
      saveActiveRoutine(generated);
      setIsGenerating(false);
      setToastMsg('Personalized morning & evening routines ready.');
    }, 280);
  };

  const handleSaveRoutine = () => {
    if (!activeRoutine) return;
    const alreadyExists = savedRoutines.some((r) => r.id === activeRoutine.id);
    const updated = alreadyExists
      ? savedRoutines.map((r) => (r.id === activeRoutine.id ? activeRoutine : r))
      : [activeRoutine, ...savedRoutines].slice(0, 6);
    setSavedRoutines(updated);
    saveRoutinesList(updated);
    setToastMsg('Routine saved locally to your browser.');
  };

  const handleLoadSaved = (routine: GeneratedRoutine) => {
    setActiveRoutine(routine);
    setFormInput(routine.inputs);
    saveActiveRoutine(routine);
    setEditingStepId(null);
    setToastMsg(`Loaded "${routine.name}".`);
  };

  const handleDeleteSaved = (id: string) => {
    const updated = savedRoutines.filter((r) => r.id !== id);
    setSavedRoutines(updated);
    saveRoutinesList(updated);
  };

  const handleReset = () => {
    const resetInput: RoutineBuilderInput = {
      ...DEFAULT_INPUT,
      genderPreference: gender,
    };
    setFormInput(resetInput);
    const fresh = generatePersonalizedRoutine(resetInput);
    setActiveRoutine(fresh);
    saveActiveRoutine(fresh);
    setEditingStepId(null);
    setFormError('');
    setToastMsg('Routine builder reset to balanced defaults.');
  };

  const toggleStepExpand = (stepId: string) => {
    setExpandedSteps((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  const startEditingStep = (step: RoutineStep) => {
    setEditingStepId(step.id);
    setExpandedSteps((prev) => ({ ...prev, [step.id]: true }));
    setEditDraft({
      productType: step.productType,
      howToUse: step.howToUse,
      userNote: step.userNote || '',
    });
  };

  const saveStepEdit = (timeKey: 'morning' | 'evening', stepId: string) => {
    if (!activeRoutine) return;
    if (!editDraft.productType.trim()) {
      setFormError('Product step title cannot be empty.');
      return;
    }
    setFormError('');
    const updated: GeneratedRoutine = {
      ...activeRoutine,
      [timeKey]: activeRoutine[timeKey].map((step) =>
        step.id === stepId
          ? {
              ...step,
              productType: editDraft.productType.trim(),
              howToUse: editDraft.howToUse.trim() || step.howToUse,
              userNote: editDraft.userNote.trim(),
            }
          : step
      ),
    };
    setActiveRoutine(updated);
    saveActiveRoutine(updated);
    setEditingStepId(null);
    setToastMsg('Step customization saved.');
  };

  const renderStepCard = (step: RoutineStep, timeKey: 'morning' | 'evening') => {
    const isExpanded = Boolean(expandedSteps[step.id]);
    const isEditing = editingStepId === step.id;

    return (
      <div
        key={step.id}
        className="bg-white border border-[#E6DDCA] rounded-2xl p-4 sm:p-5 transition-all"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="w-7 h-7 rounded-full bg-[#F4EEDD] border border-[#E6DDCA] text-[#76551C] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
              {step.order}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] uppercase tracking-[0.15em] font-semibold text-[#76551C]">
                  {step.slot}
                </span>
                {step.skipped && (
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#F4EEDD] text-[#82796C] font-medium">
                    Optional / Skipped for age safety
                  </span>
                )}
              </div>
              <h4 className="font-editorial text-xl font-semibold text-[#3D3024] mt-0.5">
                {step.productType}
              </h4>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {step.suggestedIngredients.map((ing) => (
                  <span
                    key={ing}
                    className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#FAF7F0] border border-[#E6DDCA] text-[#3D3024]"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => startEditingStep(step)}
              aria-label={`Edit ${step.slot} step`}
              className="p-2 rounded-full text-[#82796C] hover:text-[#76551C] hover:bg-[#F4EEDD] transition-colors cursor-pointer"
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => toggleStepExpand(step.id)}
              aria-expanded={isExpanded}
              aria-label={isExpanded ? `Collapse ${step.slot} details` : `Expand ${step.slot} details`}
              className="p-2 rounded-full text-[#82796C] hover:text-[#76551C] hover:bg-[#F4EEDD] transition-colors cursor-pointer"
            >
              {isExpanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {step.userNote && !isEditing && (
          <div className="mt-3 px-3 py-2 rounded-xl bg-[#F4EEDD]/70 text-xs text-[#3D3024]">
            <strong className="text-[#76551C]">Your note:</strong> {step.userNote}
          </div>
        )}

        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-[#E6DDCA]/80 space-y-3 text-xs sm:text-sm animate-fade-slide">
            {isEditing ? (
              <div className="space-y-3 bg-[#FAF7F0] p-3.5 rounded-xl border border-[#E6DDCA]">
                <div>
                  <label className="block text-xs font-semibold text-[#3D3024] mb-1">
                    Custom Product / Step Name
                  </label>
                  <input
                    type="text"
                    value={editDraft.productType}
                    onChange={(e) =>
                      setEditDraft((d) => ({ ...d, productType: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#E6DDCA] text-sm text-[#3D3024]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3D3024] mb-1">
                    How to Use
                  </label>
                  <textarea
                    rows={2}
                    value={editDraft.howToUse}
                    onChange={(e) =>
                      setEditDraft((d) => ({ ...d, howToUse: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#E6DDCA] text-sm text-[#3D3024]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#3D3024] mb-1">
                    Personal Note (e.g., product brand you own)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Using my fragrance-free pharmacy cleanser"
                    value={editDraft.userNote}
                    onChange={(e) =>
                      setEditDraft((d) => ({ ...d, userNote: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#E6DDCA] text-sm text-[#3D3024]"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => saveStepEdit(timeKey, step.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#76551C] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Save Step</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingStepId(null)}
                    className="px-4 py-1.5 rounded-full bg-white border border-[#E6DDCA] text-xs font-semibold text-[#3D3024] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <dl className="grid gap-2.5">
                <div>
                  <dt className="font-semibold text-[#3D3024]">Purpose</dt>
                  <dd className="text-[#82796C]">{step.purpose}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#3D3024]">How to use</dt>
                  <dd className="text-[#82796C]">{step.howToUse}</dd>
                </div>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  <div className="p-2.5 rounded-xl bg-[#FAF7F0] border border-[#E6DDCA]/60">
                    <dt className="text-xs font-semibold text-[#76551C]">Frequency</dt>
                    <dd className="text-xs text-[#3D3024] mt-0.5">{step.frequency}</dd>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#FAF7F0] border border-[#E6DDCA]/60">
                    <dt className="text-xs font-semibold text-[#76551C]">
                      Beginner Alternative
                    </dt>
                    <dd className="text-xs text-[#3D3024] mt-0.5">
                      {step.beginnerAlternative}
                    </dd>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#F4EEDD]/65 border border-[#E6DDCA]">
                  <dt className="text-xs font-semibold text-[#3D3024]">
                    Important Precautions
                  </dt>
                  <dd className="text-xs text-[#82796C] mt-0.5">{step.precautions}</dd>
                </div>
              </dl>
            )}
          </div>
        )}
      </div>
    );
  };

  const showMorning =
    formInput.focus === 'both' || formInput.focus === 'morning';
  const showEvening =
    formInput.focus === 'both' || formInput.focus === 'evening';

  return (
    <section id="routine-builder" className="py-16 sm:py-24 bg-[#F4EEDD]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.22em] text-[#76551C] font-semibold">
              Personalized Routine Builder
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#3D3024] mt-2">
              Build a calm, purposeful daily ritual
            </h2>
            <p className="text-sm sm:text-base text-[#82796C] mt-3 max-w-2xl">
              Select your profile below to generate balanced morning and evening steps—with built-in safety rules that avoid aggressive active combinations and keep young skin gentle.
            </p>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="flex items-center gap-4 bg-white border border-[#E6DDCA] rounded-2xl p-3 max-w-md shadow-sm">
              <img
                src="/images/routine-ritual.jpg"
                alt="Three-step minimalist skincare bottles arranged on linen and travertine stone"
                className="w-20 h-20 rounded-xl object-cover shrink-0"
              />
              <div className="text-xs">
                <p className="font-semibold text-[#76551C] uppercase tracking-wider">
                  Rule-Based Guardrails
                </p>
                <p className="text-[#82796C] mt-1 leading-relaxed">
                  Structured around dermatology basics: cleanse gently, treat cautiously, moisturize daily, and protect with SPF.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Form Panel */}
          <form
            onSubmit={handleGenerate}
            className="lg:col-span-4 editorial-card p-6 space-y-5 lg:sticky lg:top-28"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E6DDCA]">
              <h3 className="font-editorial text-2xl font-semibold text-[#3D3024]">
                Your Skin Profile
              </h3>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#82796C] hover:text-[#76551C] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {/* Skin Type */}
            <div>
              <label
                htmlFor="rb-skin-type"
                className="block text-xs font-semibold uppercase tracking-wider text-[#3D3024] mb-1.5"
              >
                Skin Type
              </label>
              <select
                id="rb-skin-type"
                value={formInput.skinType}
                onChange={(e) =>
                  setFormInput((p) => ({ ...p, skinType: e.target.value as SkinType }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F0] border border-[#E6DDCA] text-sm text-[#3D3024]"
              >
                {(Object.keys(SKIN_TYPE_LABELS) as SkinType[]).map((key) => (
                  <option key={key} value={key}>
                    {SKIN_TYPE_LABELS[key]}
                  </option>
                ))}
              </select>
            </div>

            {/* Age Group */}
            <div>
              <label
                htmlFor="rb-age-group"
                className="block text-xs font-semibold uppercase tracking-wider text-[#3D3024] mb-1.5"
              >
                Age Group
              </label>
              <select
                id="rb-age-group"
                value={formInput.ageGroup}
                onChange={(e) =>
                  setFormInput((p) => ({ ...p, ageGroup: e.target.value as AgeGroup }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F0] border border-[#E6DDCA] text-sm text-[#3D3024]"
              >
                {(Object.keys(AGE_GROUP_LABELS) as AgeGroup[]).map((key) => (
                  <option key={key} value={key}>
                    {AGE_GROUP_LABELS[key]}
                  </option>
                ))}
              </select>
            </div>

            {/* Gender Preference (Optional) */}
            <div>
              <label
                htmlFor="rb-gender"
                className="block text-xs font-semibold uppercase tracking-wider text-[#3D3024] mb-1.5"
              >
                Context Preference <span className="text-[#82796C] font-normal">(Optional)</span>
              </label>
              <select
                id="rb-gender"
                value={formInput.genderPreference}
                onChange={(e) =>
                  setFormInput((p) => ({
                    ...p,
                    genderPreference: e.target.value as GenderFocus | 'unspecified',
                  }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F0] border border-[#E6DDCA] text-sm text-[#3D3024]"
              >
                <option value="unspecified">No preference (Universal tips)</option>
                <option value="women">Women (Makeup / SPF layering tips)</option>
                <option value="men">Men (Post-shave / facial hair tips)</option>
              </select>
            </div>

            {/* Primary Skin Concern */}
            <div>
              <label
                htmlFor="rb-concern"
                className="block text-xs font-semibold uppercase tracking-wider text-[#3D3024] mb-1.5"
              >
                Primary Skincare Concern
              </label>
              <select
                id="rb-concern"
                value={formInput.concern}
                onChange={(e) =>
                  setFormInput((p) => ({ ...p, concern: e.target.value as SkinConcern }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F0] border border-[#E6DDCA] text-sm text-[#3D3024]"
              >
                {(Object.keys(CONCERN_LABELS) as SkinConcern[]).map((key) => (
                  <option key={key} value={key}>
                    {CONCERN_LABELS[key]}
                  </option>
                ))}
              </select>
            </div>

            {/* Budget Preference */}
            <div>
              <label
                htmlFor="rb-budget"
                className="block text-xs font-semibold uppercase tracking-wider text-[#3D3024] mb-1.5"
              >
                Budget Preference
              </label>
              <select
                id="rb-budget"
                value={formInput.budget}
                onChange={(e) =>
                  setFormInput((p) => ({ ...p, budget: e.target.value as BudgetLevel }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F0] border border-[#E6DDCA] text-sm text-[#3D3024]"
              >
                {(Object.keys(BUDGET_LABELS) as BudgetLevel[]).map((key) => (
                  <option key={key} value={key}>
                    {BUDGET_LABELS[key]}
                  </option>
                ))}
              </select>
            </div>

            {/* Routine View Selector */}
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#3D3024] mb-1.5">
                Routine Focus
              </span>
              <div className="grid grid-cols-3 gap-1.5 bg-[#F4EEDD] p-1 rounded-xl border border-[#E6DDCA]">
                {(
                  [
                    { id: 'both', label: 'Both' },
                    { id: 'morning', label: 'Morning' },
                    { id: 'evening', label: 'Evening' },
                  ] as { id: RoutineFocus; label: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFormInput((p) => ({ ...p, focus: item.id }))}
                    className={`py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      formInput.focus === item.id
                        ? 'bg-[#76551C] text-white shadow-sm'
                        : 'text-[#3D3024] hover:text-[#76551C]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {formError && (
              <p role="alert" className="text-xs font-medium text-[#9A3B26]">
                {formError}
              </p>
            )}

            <button
              type="submit"
              disabled={isGenerating}
              className="w-full py-3.5 rounded-full bg-[#76551C] hover:bg-[#5C4114] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>{isGenerating ? 'Building Routine...' : 'Generate Routine'}</span>
            </button>

            {/* Saved Routines Quick Drawer */}
            {savedRoutines.length > 0 && (
              <div className="pt-4 border-t border-[#E6DDCA] space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#76551C]">
                  <BookmarkCheck className="w-3.5 h-3.5" />
                  <span>Saved Routines ({savedRoutines.length})</span>
                </div>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {savedRoutines.map((saved) => (
                    <div
                      key={saved.id}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#FAF7F0] border border-[#E6DDCA] text-xs"
                    >
                      <button
                        type="button"
                        onClick={() => handleLoadSaved(saved)}
                        className="text-left flex-1 hover:text-[#76551C] font-medium text-[#3D3024] truncate cursor-pointer"
                      >
                        {saved.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteSaved(saved.id)}
                        aria-label={`Delete saved routine ${saved.name}`}
                        className="text-[#82796C] hover:text-[#9A3B26] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </form>

          {/* Right Generated Routine Display */}
          <div className="lg:col-span-8 space-y-6">
            {toastMsg && (
              <div
                role="status"
                className="bg-white border border-[#76551C]/40 rounded-2xl px-4 py-3 text-xs sm:text-sm text-[#3D3024] flex items-center justify-between shadow-sm animate-fade-slide"
              >
                <span className="font-medium text-[#76551C]">{toastMsg}</span>
              </div>
            )}

            {isGenerating ? (
              <div className="editorial-card p-14 text-center space-y-3">
                <div className="w-10 h-10 rounded-full border-2 border-[#E6DDCA] border-t-[#76551C] animate-spin mx-auto" />
                <p className="font-editorial text-2xl text-[#3D3024]">
                  Assembling your personalized routine...
                </p>
                <p className="text-xs text-[#82796C]">
                  Checking age safety rules and active ingredient compatibility.
                </p>
              </div>
            ) : activeRoutine ? (
              <div className="space-y-6 animate-fade-slide">
                {/* Summary Header Bar */}
                <div className="editorial-card p-6 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#76551C] font-semibold">
                        <span>{SKIN_TYPE_LABELS[activeRoutine.inputs.skinType]}</span>
                        <span>&bull;</span>
                        <span>Age {AGE_GROUP_LABELS[activeRoutine.inputs.ageGroup]}</span>
                        <span>&bull;</span>
                        <span>{CONCERN_LABELS[activeRoutine.inputs.concern]}</span>
                      </div>
                      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#3D3024] mt-1">
                        Your Customized Daily Plan
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleSaveRoutine}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#76551C] hover:bg-[#5C4114] text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <BookmarkPlus className="w-3.5 h-3.5" />
                        <span>Save Routine</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF7F0] hover:bg-[#F4EEDD] border border-[#E6DDCA] text-[#3D3024] text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3 pt-2">
                    <div className="p-3.5 rounded-xl bg-[#FAF7F0] border border-[#E6DDCA] flex items-start gap-2.5 text-xs">
                      <ShieldCheck className="w-4 h-4 text-[#76551C] shrink-0 mt-0.5" />
                      <p className="text-[#3D3024] leading-relaxed">
                        {activeRoutine.safetySummary}
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#FAF7F0] border border-[#E6DDCA] text-xs text-[#82796C] leading-relaxed">
                      {activeRoutine.contextTip}
                    </div>
                  </div>
                </div>

                {/* Morning Routine */}
                {showMorning && (
                  <div className="space-y-3.5">
                    <div className="flex items-center gap-2.5 px-1">
                      <span className="w-8 h-8 rounded-full bg-white border border-[#E6DDCA] flex items-center justify-center text-[#76551C]">
                        <Sun className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-editorial text-2xl font-semibold text-[#3D3024]">
                          Morning Routine
                        </h3>
                        <p className="text-xs text-[#82796C]">
                          1. Cleanser &bull; 2. Moisturizer &bull; 3. Sunscreen
                        </p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {activeRoutine.morning.map((step) =>
                        renderStepCard(step, 'morning')
                      )}
                    </div>
                  </div>
                )}

                {/* Evening Routine */}
                {showEvening && (
                  <div className="space-y-3.5 pt-2">
                    <div className="flex items-center gap-2.5 px-1">
                      <span className="w-8 h-8 rounded-full bg-white border border-[#E6DDCA] flex items-center justify-center text-[#76551C]">
                        <Moon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-editorial text-2xl font-semibold text-[#3D3024]">
                          Evening Routine
                        </h3>
                        <p className="text-xs text-[#82796C]">
                          1. Cleanser &bull; 2. Treatment (when appropriate) &bull; 3. Moisturizer
                        </p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {activeRoutine.evening.map((step) =>
                        renderStepCard(step, 'evening')
                      )}
                    </div>
                  </div>
                )}

                <p className="text-xs text-[#82796C] px-1">
                  Click the edit icon on any step to customize product names or save personal notes. No routine guarantees specific medical outcomes—consistency, sun protection, and patience are key.
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
};
