import type { GenderFocus, GeneratedRoutine } from '../types/skincare';

const KEYS = {
  GENDER: 'skinsense_gender_pref_v1',
  SAVED_ROUTINES: 'skinsense_saved_routines_v1',
  ACTIVE_ROUTINE: 'skinsense_active_routine_v1',
  QUIZ_ANSWERS: 'skinsense_quiz_answers_v1',
};

export function loadGenderPreference(): GenderFocus {
  try {
    const raw = localStorage.getItem(KEYS.GENDER);
    if (raw === 'women' || raw === 'men') return raw;
  } catch {
    // Ignore storage read errors
  }
  return 'women';
}

export function saveGenderPreference(gender: GenderFocus): void {
  try {
    localStorage.setItem(KEYS.GENDER, gender);
  } catch {
    // Ignore storage write errors
  }
}

export function loadSavedRoutines(): GeneratedRoutine[] {
  try {
    const raw = localStorage.getItem(KEYS.SAVED_ROUTINES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveRoutinesList(routines: GeneratedRoutine[]): void {
  try {
    localStorage.setItem(KEYS.SAVED_ROUTINES, JSON.stringify(routines));
  } catch {
    // Ignore storage write errors
  }
}

export function loadActiveRoutine(): GeneratedRoutine | null {
  try {
    const raw = localStorage.getItem(KEYS.ACTIVE_ROUTINE);
    if (!raw) return null;
    return JSON.parse(raw) as GeneratedRoutine;
  } catch {
    return null;
  }
}

export function saveActiveRoutine(routine: GeneratedRoutine | null): void {
  try {
    if (!routine) {
      localStorage.removeItem(KEYS.ACTIVE_ROUTINE);
    } else {
      localStorage.setItem(KEYS.ACTIVE_ROUTINE, JSON.stringify(routine));
    }
  } catch {
    // Ignore storage write errors
  }
}

export function loadQuizAnswers(): Record<string, string> {
  try {
    const raw = localStorage.getItem(KEYS.QUIZ_ANSWERS);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveQuizAnswers(answers: Record<string, string>): void {
  try {
    localStorage.setItem(KEYS.QUIZ_ANSWERS, JSON.stringify(answers));
  } catch {
    // Ignore storage write errors
  }
}
