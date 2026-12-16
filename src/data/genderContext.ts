import type { GenderFocus } from '../types/skincare';

export interface GenderEditorialContext {
  id: GenderFocus;
  label: string;
  sharedTruthNote: string;
  heroBadge: string;
  heroExample: string;
  cleansingTip: string;
  sunscreenTip: string;
  quizContextLabel: string;
}

export const GENDER_CONTEXT: Record<GenderFocus, GenderEditorialContext> = {
  women: {
    id: 'women',
    label: 'Women',
    sharedTruthNote:
      'Skin biology and skin type are not determined by gender. Selecting Women tailors everyday examples—such as removing tinted SPF or makeup gently and adjusting around monthly sensitivity shifts.',
    heroBadge: 'Tailored Examples: Women',
    heroExample:
      'For example: double-cleansing lightly if you wear long-wear sunscreen or makeup, without stripping your moisture barrier.',
    cleansingTip:
      'If wearing water-resistant sunscreen or makeup, massage a gentle oil or micellar first step before your mild cleanser.',
    sunscreenTip:
      'Look for sheer, non-pilling mineral or hybrid fluids that sit comfortably under daytime moisturizer or makeup.',
    quizContextLabel: 'Personalized examples for Women',
  },
  men: {
    id: 'men',
    label: 'Men',
    sharedTruthNote:
      'Skin biology and skin type are not determined by gender. Selecting Men tailors everyday examples—such as soothing post-shave irritation, working around facial hair, and lightweight non-greasy finishes.',
    heroBadge: 'Tailored Examples: Men',
    heroExample:
      'For example: calming razor friction with fragrance-free hydration and choosing breathable sunscreens that blend cleanly over stubble.',
    cleansingTip:
      'Cleanse gently before shaving to soften hair and lift oil; avoid harsh alcohol-heavy aftershaves that sting the barrier.',
    sunscreenTip:
      'Choose fast-absorbing gel-lotions or clear fluids that spread easily across facial hair and stubble without leaving a white cast.',
    quizContextLabel: 'Personalized examples for Men',
  },
};
