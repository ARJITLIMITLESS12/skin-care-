import type { QuizQuestion, SkinType, SkinTypeProfile } from '../types/skincare';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'after-wash',
    prompt: 'How does your skin feel 20 minutes after washing your face with a gentle cleanser?',
    subtitle: 'Think of how your bare skin feels before applying any moisturizer or serum.',
    options: [
      {
        id: 'wash-balanced',
        label: 'Comfortable, soft, and balanced',
        helper: 'Neither tight nor greasy anywhere.',
        weights: { normal: 3, oily: 0, dry: 0, combination: 1, sensitive: 0 },
      },
      {
        id: 'wash-tight',
        label: 'Tight, parched, or slightly flaky',
        helper: 'Feels eager for moisturizer immediately.',
        weights: { normal: 0, oily: 0, dry: 3, combination: 0, sensitive: 1 },
      },
      {
        id: 'wash-slick',
        label: 'Already shiny or slick across most areas',
        helper: 'Oil returns quickly after patting dry.',
        weights: { normal: 0, oily: 3, dry: 0, combination: 1, sensitive: 0 },
      },
      {
        id: 'wash-mixed',
        label: 'Tight on the cheeks, comfortable or shiny on the T-zone',
        helper: 'Forehead, nose, and chin feel different from cheeks.',
        weights: { normal: 0, oily: 1, dry: 1, combination: 3, sensitive: 0 },
      },
      {
        id: 'wash-sting',
        label: 'Flushed, warm, or mildly irritated',
        helper: 'Even mild water temperature changes can make skin blush.',
        weights: { normal: 0, oily: 0, dry: 1, combination: 0, sensitive: 3 },
      },
    ],
  },
  {
    id: 'few-hours',
    prompt: 'How does your skin look a few hours into a typical day?',
    subtitle: 'Observe your skin around midday without blotting or powdering.',
    options: [
      {
        id: 'hours-even',
        label: 'Evenly hydrated with a natural, understated sheen',
        weights: { normal: 3, oily: 0, dry: 0, combination: 1, sensitive: 0 },
      },
      {
        id: 'hours-shiny',
        label: 'Noticeably shiny on forehead, nose, chin, and cheeks',
        weights: { normal: 0, oily: 3, dry: 0, combination: 1, sensitive: 0 },
      },
      {
        id: 'hours-tzone',
        label: 'Shiny along the T-zone while cheeks remain matte or dry',
        weights: { normal: 0, oily: 1, dry: 0, combination: 3, sensitive: 0 },
      },
      {
        id: 'hours-dull',
        label: 'Dull, rough, or showing fine dry patches',
        weights: { normal: 0, oily: 0, dry: 3, combination: 0, sensitive: 1 },
      },
      {
        id: 'hours-red',
        label: 'Blotchy, warm, or easily flushed by sun or wind',
        weights: { normal: 0, oily: 0, dry: 1, combination: 0, sensitive: 3 },
      },
    ],
  },
  {
    id: 'excess-oil',
    prompt: 'Do you experience excess oil during the day?',
    subtitle: 'Notice whether oil builds up on blotting tissue or eyeglasses.',
    options: [
      {
        id: 'oil-rare',
        label: 'Rarely — my skin feels mostly neutral',
        weights: { normal: 3, oily: 0, dry: 1, combination: 0, sensitive: 1 },
      },
      {
        id: 'oil-frequent',
        label: 'Yes, frequently across my whole face',
        weights: { normal: 0, oily: 3, dry: 0, combination: 1, sensitive: 0 },
      },
      {
        id: 'oil-tzone',
        label: 'Only on my nose, forehead, or chin',
        weights: { normal: 0, oily: 1, dry: 0, combination: 3, sensitive: 0 },
      },
      {
        id: 'oil-never',
        label: 'Almost never — my skin lacks natural oil',
        weights: { normal: 0, oily: 0, dry: 3, combination: 0, sensitive: 1 },
      },
    ],
  },
  {
    id: 'dryness-tightness',
    prompt: 'Do you experience dryness, tightness, or flaking?',
    subtitle: 'Especially in air-conditioned rooms, cool weather, or after showering.',
    options: [
      {
        id: 'dry-frequent',
        label: 'Frequently across cheeks, around the mouth, or forehead',
        weights: { normal: 0, oily: 0, dry: 3, combination: 0, sensitive: 1 },
      },
      {
        id: 'dry-cheeks',
        label: 'Mainly on my cheeks or outer jawline',
        weights: { normal: 0, oily: 0, dry: 1, combination: 3, sensitive: 0 },
      },
      {
        id: 'dry-seasonal',
        label: 'Only occasionally in very dry or windy weather',
        weights: { normal: 3, oily: 0, dry: 1, combination: 1, sensitive: 0 },
      },
      {
        id: 'dry-reactive',
        label: 'Dryness accompanied by stinging or redness',
        weights: { normal: 0, oily: 0, dry: 2, combination: 0, sensitive: 3 },
      },
      {
        id: 'dry-none',
        label: 'Almost never — my skin stays well-lubricated',
        weights: { normal: 1, oily: 3, dry: 0, combination: 0, sensitive: 0 },
      },
    ],
  },
  {
    id: 'breakouts',
    prompt: 'How often do you experience clogged pores or breakouts?',
    subtitle: 'Includes whiteheads, blackheads, or occasional blemishes.',
    options: [
      {
        id: 'breakout-rare',
        label: 'Rarely — maybe one small spot under stress',
        weights: { normal: 3, oily: 0, dry: 2, combination: 0, sensitive: 0 },
      },
      {
        id: 'breakout-often',
        label: 'Often, especially across shiny areas',
        weights: { normal: 0, oily: 3, dry: 0, combination: 1, sensitive: 0 },
      },
      {
        id: 'breakout-tzone',
        label: 'Mostly around my chin, nose, or forehead',
        weights: { normal: 0, oily: 1, dry: 0, combination: 3, sensitive: 0 },
      },
      {
        id: 'breakout-bumps',
        label: 'Occasional tiny bumps or redness after trying new products',
        weights: { normal: 0, oily: 0, dry: 1, combination: 0, sensitive: 3 },
      },
    ],
  },
  {
    id: 'product-reaction',
    prompt: 'How does your skin react when you try a new skincare product?',
    subtitle: 'Think of moisturizers, sunscreens, or scented cleansers.',
    options: [
      {
        id: 'react-calm',
        label: 'Usually tolerates new gentle products well',
        weights: { normal: 3, oily: 1, dry: 1, combination: 1, sensitive: 0 },
      },
      {
        id: 'react-congestion',
        label: 'Heavy creams make my skin feel greasy or congested',
        weights: { normal: 0, oily: 3, dry: 0, combination: 2, sensitive: 0 },
      },
      {
        id: 'react-absorbs',
        label: 'Light lotions soak in right away and still leave me needing more',
        weights: { normal: 0, oily: 0, dry: 3, combination: 1, sensitive: 0 },
      },
      {
        id: 'react-sting',
        label: 'Often tingles, burns, turns red, or itches—especially with fragrance',
        weights: { normal: 0, oily: 0, dry: 1, combination: 0, sensitive: 3 },
      },
    ],
  },
  {
    id: 'pores',
    prompt: 'How visible are your pores in natural daylight?',
    subtitle: 'Look closely at your nose, inner cheeks, and forehead.',
    options: [
      {
        id: 'pores-fine',
        label: 'Small and barely noticeable overall',
        weights: { normal: 2, oily: 0, dry: 3, combination: 0, sensitive: 1 },
      },
      {
        id: 'pores-even',
        label: 'Small to medium, relatively uniform',
        weights: { normal: 3, oily: 0, dry: 0, combination: 1, sensitive: 1 },
      },
      {
        id: 'pores-tzone',
        label: 'More visible on the nose and forehead, finer on the cheeks',
        weights: { normal: 0, oily: 1, dry: 0, combination: 3, sensitive: 0 },
      },
      {
        id: 'pores-enlarged',
        label: 'Visibly enlarged across nose, cheeks, and forehead',
        weights: { normal: 0, oily: 3, dry: 0, combination: 1, sensitive: 0 },
      },
    ],
  },
];

export const SKIN_TYPE_PROFILES: Record<SkinType, SkinTypeProfile> = {
  normal: {
    id: 'normal',
    name: 'Normal (Balanced) Skin',
    tagline: 'Steady oil-to-water balance with minimal sensitivity.',
    explanation:
      'Your answers point toward well-balanced skin that produces just enough sebum to protect the moisture barrier without feeling greasy or overly tight. Keeping a simple, consistent routine preserves this equilibrium.',
    hallmarks: [
      'Comfortable feel after cleansing',
      'Even texture and minimal mid-day shine',
      'Rarely reacts unpredictably to gentle formulas',
    ],
    practicalTips: [
      'Stick to a gentle pH-balanced cleanser once or twice daily rather than over-washing.',
      'Use a lightweight lotion or cream moisturizer to maintain barrier resilience.',
      'Apply broad-spectrum SPF 30+ every morning to prevent premature dullness and uneven tone.',
    ],
    womenNote:
      'If you wear makeup or tinted SPF, remove it gently in the evening so pores stay clear without stripping your natural balance.',
    menNote:
      'Cleanse gently before shaving and apply a soothing, fragrance-free moisturizer afterward to keep your balanced barrier calm.',
  },
  oily: {
    id: 'oily',
    name: 'Oily Skin',
    tagline: 'Active sebaceous glands with visible shine and pore congestion risk.',
    explanation:
      'Your responses show higher sebum production throughout the day. Oily skin still needs hydration—stripping it with harsh soaps often triggers rebound irritation and barrier stress.',
    hallmarks: [
      'Noticeable midday shine across T-zone and cheeks',
      'More visible pores and occasional congestion',
      'Heavy, occlusive creams can feel suffocating',
    ],
    practicalTips: [
      'Choose a gentle foaming or gel cleanser instead of harsh, squeaky-clean soaps.',
      'Moisturize daily using oil-free gel-creams or humectants like hyaluronic acid and niacinamide.',
      'Pick lightweight, non-comedogenic fluid sunscreens with a soft matte or natural finish.',
    ],
    womenNote:
      'Use non-comedogenic, breathable sunscreens and blot excess midday shine with clean tissue rather than layering heavy powder.',
    menNote:
      'A lightweight gel moisturizer calms post-shave skin without adding grease, and clear fluid sunscreens blend cleanly around facial hair.',
  },
  dry: {
    id: 'dry',
    name: 'Dry Skin',
    tagline: 'Reduced natural lipids with a tendency toward tightness or flaking.',
    explanation:
      'Your skin produces less natural sebum, making it more vulnerable to moisture loss in dry air or after cleansing. Replenishing ceramides, humectants, and soothing emollients restores suppleness.',
    hallmarks: [
      'Tightness soon after washing with water',
      'Rough patches, dullness, or fine flaking',
      'Skin drinks up light lotions quickly',
    ],
    practicalTips: [
      'Use a creamy, non-foaming cleanser and lukewarm (never hot) water.',
      'Apply moisturizer to slightly damp skin within 60 seconds of patting dry.',
      'Look for barrier lipids such as ceramides, squalane, glycerin, and panthenol.',
    ],
    womenNote:
      'Avoid drying matte primers or alcohol-heavy setting sprays; opt for hydrating cream sunscreens that double as a smooth daytime base.',
    menNote:
      'Shaving over dry skin increases razor burn—soften facial hair with warm water and use a nourishing, fragrance-free cream cleanser and balm.',
  },
  combination: {
    id: 'combination',
    name: 'Combination Skin',
    tagline: 'Oilier T-zone paired with normal-to-dry cheeks.',
    explanation:
      'Your responses indicate classic dual-zone behavior: sebaceous activity concentrates along your forehead, nose, and chin, while your cheeks stay matte or slightly tight.',
    hallmarks: [
      'Midday shine localized to the T-zone',
      'Cheeks feel comfortable or mildly dry after washing',
      'Occasional blemishes clustered around nose and chin',
    ],
    practicalTips: [
      'Use a gentle balanced gel-lotion cleanser that clears excess T-zone oil without parching cheeks.',
      'Layer a lightweight hydrating serum overall and add a touch more cream only to drier cheek areas.',
      'Spot-treat T-zone congestion carefully rather than applying strong actives everywhere.',
    ],
    womenNote:
      'Zone-target your products: keep rich creams on dry cheeks and stick to lighter fluids across your T-zone under SPF.',
    menNote:
      'If your forehead is shiny while your beard or jawline feels dry, use a lightweight lotion overall and press an extra drop of moisturizer into drier areas.',
  },
  sensitive: {
    id: 'sensitive',
    name: 'Sensitive Skin',
    tagline: 'Heightened barrier reactivity to friction, weather, or active ingredients.',
    explanation:
      'Your answers suggest a lower irritation threshold—redness, stinging, or warmth can appear quickly with fragrance, weather swings, or strong actives. Calm, minimal routines yield the best results.',
    hallmarks: [
      'Easily flushed, warm, or tingly after new products',
      'Discomfort from fragrance, essential oils, or scrubs',
      'Needs steady barrier support before any actives',
    ],
    practicalTips: [
      'Keep your routine minimal (3 core steps) and choose fragrance-free, alcohol-free formulas.',
      'Always patch test new products behind the ear or on the inner forearm for 48 hours.',
      'Prioritize soothing ingredients like panthenol, ceramides, colloidal oat, and mineral zinc oxide SPF.',
    ],
    womenNote:
      'Skip scented wipes and physical scrubs when removing sunscreen; use a gentle fragrance-free balm or milky cleanser with soft hands.',
    menNote:
      'Shave in the direction of hair growth with a sharp, clean razor and soothing fragrance-free gel, followed by panthenol-rich calming hydration.',
  },
};

export interface QuizCalculationResult {
  primaryType: SkinType;
  scores: Record<SkinType, number>;
  maxPossibleByType: Record<SkinType, number>;
  percentages: Record<SkinType, number>;
}

export function calculateQuizResult(
  answers: Record<string, string>
): QuizCalculationResult {
  const scores: Record<SkinType, number> = {
    normal: 0,
    oily: 0,
    dry: 0,
    combination: 0,
    sensitive: 0,
  };

  const maxPossibleByType: Record<SkinType, number> = {
    normal: 0,
    oily: 0,
    dry: 0,
    combination: 0,
    sensitive: 0,
  };

  for (const question of QUIZ_QUESTIONS) {
    const selectedOptionId = answers[question.id];
    const selected = question.options.find((opt) => opt.id === selectedOptionId);

    const types: SkinType[] = ['normal', 'oily', 'dry', 'combination', 'sensitive'];
    for (const t of types) {
      const maxWeightForQ = Math.max(...question.options.map((o) => o.weights[t]));
      maxPossibleByType[t] += maxWeightForQ;
      if (selected) {
        scores[t] += selected.weights[t];
      }
    }
  }

  const totalScore = Object.values(scores).reduce((acc, val) => acc + val, 0) || 1;
  const percentages: Record<SkinType, number> = {
    normal: Math.round((scores.normal / totalScore) * 100),
    oily: Math.round((scores.oily / totalScore) * 100),
    dry: Math.round((scores.dry / totalScore) * 100),
    combination: Math.round((scores.combination / totalScore) * 100),
    sensitive: Math.round((scores.sensitive / totalScore) * 100),
  };

  const ordered = (Object.keys(scores) as SkinType[]).sort(
    (a, b) => scores[b] - scores[a]
  );

  return {
    primaryType: ordered[0],
    scores,
    maxPossibleByType,
    percentages,
  };
}
