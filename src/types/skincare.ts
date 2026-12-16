export type GenderFocus = 'women' | 'men';

export type SkinType =
  | 'normal'
  | 'oily'
  | 'dry'
  | 'combination'
  | 'sensitive';

export type AgeGroup =
  | 'under-13'
  | '13-17'
  | '18-25'
  | '26-35'
  | '36-45'
  | '46-60'
  | '60+';

export type SkinConcern =
  | 'acne'
  | 'pigmentation'
  | 'dryness'
  | 'excess-oil'
  | 'uneven-tone'
  | 'dullness'
  | 'sensitivity';

export type BudgetLevel = 'essential' | 'balanced' | 'premium';

export type RoutineFocus = 'both' | 'morning' | 'evening';

export interface QuizOption {
  id: string;
  label: string;
  helper?: string;
  weights: Record<SkinType, number>;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  subtitle: string;
  options: QuizOption[];
}

export interface SkinTypeProfile {
  id: SkinType;
  name: string;
  tagline: string;
  explanation: string;
  hallmarks: string[];
  practicalTips: string[];
  womenNote: string;
  menNote: string;
}

export interface RoutineStep {
  id: string;
  order: number;
  slot: 'Cleanser' | 'Treatment' | 'Moisturizer' | 'Sunscreen';
  productType: string;
  suggestedIngredients: string[];
  purpose: string;
  howToUse: string;
  frequency: string;
  precautions: string;
  beginnerAlternative: string;
  userNote?: string;
  skipped?: boolean;
}

export interface GeneratedRoutine {
  id: string;
  name: string;
  createdAt: string;
  inputs: {
    skinType: SkinType;
    ageGroup: AgeGroup;
    genderPreference: GenderFocus | 'unspecified';
    concern: SkinConcern;
    budget: BudgetLevel;
    focus: RoutineFocus;
  };
  safetySummary: string;
  contextTip: string;
  morning: RoutineStep[];
  evening: RoutineStep[];
}

export type RemedyCategory =
  | 'dry-skin'
  | 'oily-skin'
  | 'hydration'
  | 'gentle-practices'
  | 'hygiene';

export interface HomeRemedy {
  id: string;
  name: string;
  category: RemedyCategory;
  categoryLabel: string;
  classification: 'Traditional Home Care' | 'Supportive Hygiene Practice';
  prepTime: string;
  ingredients: string[];
  preparation: string;
  application: string;
  possibleBenefits: string;
  precautions: string;
  suitableFor: string;
}

export type IngredientCategory =
  | 'Hydrators & Barrier'
  | 'Exfoliants (AHA / BHA)'
  | 'Brightening & Tone'
  | 'Renewal & Retinoids'
  | 'Soothing & UV Defense';

export interface IngredientItem {
  id: string;
  name: string;
  category: IngredientCategory;
  gentleLevel: 'Very Gentle' | 'Moderate' | 'Potent Active';
  beginnerSummary: string;
  whatItDoes: string;
  commonUses: string[];
  suitableSkinTypes: string[];
  howToUse: string;
  potentialSideEffects: string;
  cautionWith: string;
}

export interface AgeStageGuide {
  id: AgeGroup;
  label: string;
  headline: string;
  summary: string;
  priorities: string[];
  morningFocus: string;
  eveningFocus: string;
  keepItSimpleRule: string;
  avoidNotes: string;
  womenExample: string;
  menExample: string;
}

export interface SkincareMyth {
  id: string;
  category: string;
  myth: string;
  verdict: 'Myth' | 'Nuanced Myth';
  fact: string;
  scientificExplanation: string;
  practicalTakeaway: string;
}
