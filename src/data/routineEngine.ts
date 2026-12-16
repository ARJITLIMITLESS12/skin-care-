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

export interface RoutineBuilderInput {
  skinType: SkinType;
  ageGroup: AgeGroup;
  genderPreference: GenderFocus | 'unspecified';
  concern: SkinConcern;
  budget: BudgetLevel;
  focus: RoutineFocus;
}

export const SKIN_TYPE_LABELS: Record<SkinType, string> = {
  normal: 'Normal Skin',
  oily: 'Oily Skin',
  dry: 'Dry Skin',
  combination: 'Combination Skin',
  sensitive: 'Sensitive Skin',
};

export const AGE_GROUP_LABELS: Record<AgeGroup, string> = {
  'under-13': 'Under 13',
  '13-17': '13–17',
  '18-25': '18–25',
  '26-35': '26–35',
  '36-45': '36–45',
  '46-60': '46–60',
  '60+': '60+',
};

export const CONCERN_LABELS: Record<SkinConcern, string> = {
  acne: 'Acne and breakouts',
  pigmentation: 'Pigmentation',
  dryness: 'Dryness',
  'excess-oil': 'Excess oil',
  'uneven-tone': 'Uneven skin tone',
  dullness: 'Dullness',
  sensitivity: 'Skin sensitivity',
};

export const BUDGET_LABELS: Record<BudgetLevel, string> = {
  essential: 'Essential (Accessible Pharmacy)',
  balanced: 'Balanced (Mid-Range)',
  premium: 'Premium (Refined Clinical)',
};

function getCleanserConfig(skinType: SkinType, ageGroup: AgeGroup, budget: BudgetLevel) {
  const isYouth = ageGroup === 'under-13' || ageGroup === '13-17';
  const budgetNote =
    budget === 'essential'
      ? 'Simple fragrance-free drugstore gel or cream wash'
      : budget === 'balanced'
      ? 'Amino-acid or glycerin-rich gentle pH-balanced cleanser'
      : 'Cushioning milky-gel or barrier-lipid clinical cleanser';

  if (skinType === 'dry' || skinType === 'sensitive' || ageGroup === '60+') {
    return {
      productType: `Creamy Non-Foaming Cleanser (${budgetNote})`,
      suggestedIngredients: ['Glycerin', 'Ceramides', 'Panthenol'],
      precautions: 'Use lukewarm water only; avoid hot water, washcloth scrubbing, or tight squeaky finishes.',
      beginnerAlternative: 'Plain lukewarm water rinse in the morning, saving cleanser solely for evening.',
    };
  }
  if (skinType === 'oily') {
    return {
      productType: `Gentle Balancing Gel Cleanser (${budgetNote})`,
      suggestedIngredients: isYouth ? ['Glycerin', 'Panthenol'] : ['Niacinamide', 'Zinc PCA', 'Glycerin'],
      precautions: 'Avoid harsh sulfates or washing more than twice daily, which can aggravate oil rebound.',
      beginnerAlternative: 'A mild fragrance-free foaming baby or sensitive-skin wash.',
    };
  }
  return {
    productType: `pH-Balanced Hydrating Gel-Lotion Cleanser (${budgetNote})`,
    suggestedIngredients: ['Glycerin', 'Panthenol', 'Hyaluronic Acid'],
    precautions: 'Massage gently with fingertips for 30–45 seconds; do not scrub aggressively.',
    beginnerAlternative: 'Any gentle, sulfate-free, fragrance-free daily facial wash.',
  };
}

function getMoisturizerConfig(
  skinType: SkinType,
  ageGroup: AgeGroup,
  concern: SkinConcern,
  timeOfDay: 'AM' | 'PM'
) {
  const needsRicherBarrier =
    skinType === 'dry' ||
    skinType === 'sensitive' ||
    concern === 'dryness' ||
    concern === 'sensitivity' ||
    ageGroup === '46-60' ||
    ageGroup === '60+';

  if (needsRicherBarrier) {
    return {
      productType:
        timeOfDay === 'AM'
          ? 'Ceramide Barrier Lotion'
          : 'Nourishing Ceramide & Panthenol Repair Cream',
      suggestedIngredients: ['Ceramides', 'Panthenol', 'Squalane'],
      precautions: 'Apply onto slightly damp skin to seal in water; patch test if skin is currently reactive.',
      beginnerAlternative: 'A plain, fragrance-free pharmacy barrier cream or colloidal oat lotion.',
    };
  }

  if (skinType === 'oily' || concern === 'excess-oil') {
    return {
      productType:
        timeOfDay === 'AM'
          ? 'Oil-Free Lightweight Gel Moisturizer'
          : 'Soothing Hydration Gel-Cream',
      suggestedIngredients: ['Hyaluronic Acid', 'Niacinamide', 'Panthenol'],
      precautions: 'Skip thick waxes or heavy oils if prone to clogged pores; a pea-to-nickel amount is plenty.',
      beginnerAlternative: 'Simple hyaluronic acid hydrating gel or lightweight oil-free lotion.',
    };
  }

  return {
    productType:
      timeOfDay === 'AM'
        ? 'Lightweight Daily Barrier Lotion'
        : 'Balanced Restorative Cream',
    suggestedIngredients: ['Hyaluronic Acid', 'Ceramides', 'Glycerin'],
    precautions:
      skinType === 'combination'
        ? 'Apply evenly, using slightly less on a shiny T-zone and an extra dab on drier cheeks.'
        : 'Wait 1–2 minutes after cleansing or treatment before applying.',
    beginnerAlternative: 'Classic non-comedogenic, fragrance-free moisturizing lotion.',
  };
}

function getSunscreenConfig(skinType: SkinType, ageGroup: AgeGroup, gender: GenderFocus | 'unspecified') {
  const isSensitiveOrYoung = skinType === 'sensitive' || ageGroup === 'under-13';
  const mineralNote = isSensitiveOrYoung
    ? 'Broad-Spectrum Mineral Sunscreen (SPF 30–50)'
    : skinType === 'oily'
    ? 'Weightless Matte/Fluid Broad-Spectrum Sunscreen (SPF 30–50)'
    : 'Hydrating Broad-Spectrum Sunscreen (SPF 30–50)';

  const genderHint =
    gender === 'men'
      ? ' Fluid textures blend cleanly over stubble and facial hair without clumping.'
      : gender === 'women'
      ? ' Allow 2–3 minutes to set before applying tinted products or makeup.'
      : '';

  return {
    productType: mineralNote,
    suggestedIngredients: isSensitiveOrYoung ? ['Zinc Oxide', 'Panthenol'] : ['Zinc Oxide', 'Niacinamide', 'Hyaluronic Acid'],
    precautions: `Apply as the final morning step every day—even when cloudy or indoors near windows. Never rely on SPF inside makeup alone.${genderHint}`,
    beginnerAlternative: 'Any broad-spectrum SPF 30+ labeled "fragrance-free" and "non-comedogenic" that feels comfortable enough to wear daily.',
  };
}

function getEveningTreatmentConfig(
  skinType: SkinType,
  ageGroup: AgeGroup,
  concern: SkinConcern
): Omit<RoutineStep, 'id' | 'order' | 'slot'> {
  // Strict age safety: Under 13 uses zero cosmetic actives
  if (ageGroup === 'under-13') {
    return {
      productType: 'Optional Hydrating Mist or Skip Treatment Step',
      suggestedIngredients: ['Panthenol', 'Thermal / Plain Hydration'],
      purpose: 'Young skin renews naturally on its own and does not need exfoliating acids, retinoids, or brightening actives.',
      howToUse: 'Skip active serums altogether. Go straight from gentle cleanser to soothing moisturizer.',
      frequency: 'Not needed at this age',
      precautions: 'Avoid anti-aging serums, vitamin C acids, salicylic washes, or retinol unless prescribed by a pediatrician or dermatologist.',
      beginnerAlternative: 'A simple fragrance-free hydrating balm only on dry wind-chapped spots.',
      skipped: true,
    };
  }

  // Teen safety (13–17): gentle single-focus, no aggressive retinoids/acids unless basic acne support
  if (ageGroup === '13-17') {
    if (concern === 'acne' || concern === 'excess-oil') {
      return {
        productType: 'Gentle Low-Strength BHA or Niacinamide Serum (Optional)',
        suggestedIngredients: skinType === 'sensitive' ? ['Niacinamide (2–4%)', 'Panthenol'] : ['Salicylic Acid (0.5–1%)', 'Niacinamide'],
        purpose: 'Helps gently keep pores clear and calm excess shine without over-drying teenage skin.',
        howToUse: 'Apply a thin layer to clean, dry skin (only on breakout-prone areas if needed) before moisturizer.',
        frequency: '2–3 evenings per week to start',
        precautions: 'Do not layer multiple acne washes, scrubs, or spot creams together—over-drying worsens irritation. See a doctor for persistent cystic acne.',
        beginnerAlternative: 'Plain low-percentage niacinamide (2–4%) serum or simple hydrocolloid pimple patches.',
      };
    }
    return {
      productType: 'Simple Hydrating & Calming Serum (Optional)',
      suggestedIngredients: ['Hyaluronic Acid', 'Panthenol'],
      purpose: 'Supports hydration and keeps teenage skin balanced without introducing unnecessary strong cosmetic actives.',
      howToUse: 'Pat 2–3 drops onto damp skin after cleansing, then follow immediately with moisturizer.',
      frequency: '3–5 evenings per week or as needed',
      precautions: 'Teen skin rarely needs retinoids or strong alpha-hydroxy acids. Keep routines calm and consistent.',
      beginnerAlternative: 'Skip serum entirely and rely on cleanser, moisturizer, and morning SPF.',
    };
  }

  // Sensitive skin or sensitivity concern: prioritize calming barrier support
  if (skinType === 'sensitive' || concern === 'sensitivity') {
    return {
      productType: 'Barrier-Calming Azelaic or Panthenol Serum',
      suggestedIngredients: ['Panthenol', 'Azelaic Acid (Gentle)', 'Ceramides'],
      purpose: 'Reduces visible redness and supports a compromised skin barrier without stinging.',
      howToUse: 'Apply a pea-sized layer onto completely dry skin after cleansing, followed by barrier cream.',
      frequency: '2–3 evenings per week initially, increasing only if completely comfortable',
      precautions: 'Avoid combining with glycolic acid, salicylic acid, or retinol. Patch test for 48 hours first.',
      beginnerAlternative: 'A pure panthenol + centella or hyaluronic acid calming serum.',
    };
  }

  switch (concern) {
    case 'acne':
      return {
        productType: 'Targeted Salicylic Acid (BHA) or Azelaic Acid Serum',
        suggestedIngredients: ['Salicylic Acid (1–2%)', 'Azelaic Acid', 'Niacinamide'],
        purpose: 'Gently dissolves pore-clogging oil buildup and calms blemish-prone areas.',
        howToUse: 'Apply a thin layer onto clean, dry skin, focusing on congestion-prone zones, then moisturize.',
        frequency: '2–3 non-consecutive evenings per week',
        precautions: 'Never pair salicylic acid with retinol or glycolic acid on the same evening. Avoid broken or irritated skin.',
        beginnerAlternative: 'Gentle 4–5% niacinamide serum to regulate oil appearance with lower irritation risk.',
      };
    case 'excess-oil':
      return {
        productType: 'Balancing Niacinamide Serum',
        suggestedIngredients: ['Niacinamide (4–5%)', 'Zinc PCA', 'Hyaluronic Acid'],
        purpose: 'Helps balance surface oiliness and refine the look of congested pores while strengthening the barrier.',
        howToUse: 'Smooth 2–3 drops across damp skin after cleansing before applying gel moisturizer.',
        frequency: '4–5 evenings per week',
        precautions: 'Very high concentrations (10%+) can sometimes irritate; 4–5% is well-studied and gentle.',
        beginnerAlternative: 'A lightweight niacinamide-enriched gel moisturizer (combining treatment + hydration).',
      };
    case 'pigmentation':
    case 'uneven-tone':
      return {
        productType:
          ageGroup === '18-25'
            ? 'Gentle Azelaic Acid or Niacinamide Tone Serum'
            : 'Brightening Azelaic Acid or Mild Lactic Acid Serum',
        suggestedIngredients: ['Azelaic Acid', 'Niacinamide', 'Lactic Acid (5%)'],
        purpose: 'Gradually helps fade the appearance of post-blemish marks and uneven tone while keeping the barrier intact.',
        howToUse: 'Apply a pea-sized amount to dry skin in the evening, then seal with moisturizer.',
        frequency: '3 evenings per week (avoid daily exfoliation)',
        precautions: 'Pigmentation cannot improve without strict daily morning SPF 30+. Do not combine multiple brightening acids together.',
        beginnerAlternative: 'Niacinamide 4–5% serum, which is gentle for nearly all skin tones and types.',
      };
    case 'dullness':
      return {
        productType:
          skinType === 'dry'
            ? 'Gentle Lactic Acid (5%) Resurfacing Serum'
            : 'Mild Exfoliating AHA or Gentle Retinol Serum',
        suggestedIngredients:
          skinType === 'dry'
            ? ['Lactic Acid', 'Hyaluronic Acid']
            : ['Lactic Acid', 'Glycolic Acid (Low %)', 'Niacinamide'],
        purpose: 'Softly lifts dull surface buildup so skin reflects light more evenly and absorbs hydration better.',
        howToUse: 'Apply to clean, dry skin once fully patted dry; follow with moisturizer.',
        frequency: '1–2 evenings per week',
        precautions: 'Over-exfoliating causes tightness and redness. Always wear sunscreen the next morning.',
        beginnerAlternative: 'A hydrating hyaluronic acid + panthenol serum for immediate dewy radiance without exfoliation.',
      };
    case 'dryness':
    default:
      if (ageGroup === '36-45' || ageGroup === '46-60' || ageGroup === '60+') {
        return {
          productType:
            concern === 'dryness'
              ? 'Hydrating Hyaluronic & Panthenol Recovery Serum'
              : 'Gentle Encapsulated Retinol (Optional Renewal Step)',
          suggestedIngredients:
            concern === 'dryness'
              ? ['Hyaluronic Acid', 'Panthenol', 'Ceramides']
              : ['Retinol (0.1–0.3%)', 'Ceramides', 'Panthenol'],
          purpose:
            concern === 'dryness'
              ? 'Draws water into dehydrated upper skin layers before sealing with a rich moisturizer.'
              : 'Supports gradual overnight skin renewal and smoother-looking texture over months of gentle use.',
          howToUse:
            concern === 'dryness'
              ? 'Press 3 drops onto damp skin immediately after cleansing, then layer moisturizer over top.'
              : 'Use a pea-sized amount on dry skin, buffered between moisturizer layers ("sandwich method") if new to retinoids.',
          frequency: concern === 'dryness' ? 'Nightly' : 'Start 1–2 evenings per week; never combine with exfoliating acids',
          precautions:
            concern === 'dryness'
              ? 'Avoid applying hyaluronic acid onto bone-dry skin in arid climates without locking it in with cream.'
              : 'Avoid during pregnancy or breastfeeding; skip on nights skin feels irritated; strict daily SPF is mandatory.',
          beginnerAlternative: 'Hydrating hyaluronic acid + peptide or panthenol serum with zero irritation risk.',
        };
      }
      return {
        productType: 'Replenishing Hyaluronic Acid + Panthenol Serum',
        suggestedIngredients: ['Hyaluronic Acid', 'Panthenol', 'Glycerin'],
        purpose: 'Boosts overnight skin hydration and cushions the moisture barrier.',
        howToUse: 'Apply 2–3 drops to slightly damp skin after cleansing, then seal with moisturizer.',
        frequency: 'Every evening or whenever skin feels dehydrated',
        precautions: 'Always follow humectant serums with a moisturizer so water does not evaporate.',
        beginnerAlternative: 'Simply apply your regular moisturizer onto damp skin after cleansing.',
      };
  }
}

export function generatePersonalizedRoutine(input: RoutineBuilderInput): GeneratedRoutine {
  const { skinType, ageGroup, genderPreference, concern, budget, focus } = input;

  const cleanser = getCleanserConfig(skinType, ageGroup, budget);
  const amMoisturizer = getMoisturizerConfig(skinType, ageGroup, concern, 'AM');
  const pmMoisturizer = getMoisturizerConfig(skinType, ageGroup, concern, 'PM');
  const sunscreen = getSunscreenConfig(skinType, ageGroup, genderPreference);
  const pmTreatment = getEveningTreatmentConfig(skinType, ageGroup, concern);

  const morning: RoutineStep[] = [
    {
      id: 'am-cleanser',
      order: 1,
      slot: 'Cleanser',
      productType: cleanser.productType,
      suggestedIngredients: cleanser.suggestedIngredients,
      purpose: 'Removes overnight sweat and excess surface oil while keeping your natural barrier intact.',
      howToUse: 'Gently massage onto damp skin for 30 seconds with lukewarm water and pat dry with a clean towel.',
      frequency: 'Daily (or splash with lukewarm water if skin feels very dry)',
      precautions: cleanser.precautions,
      beginnerAlternative: cleanser.beginnerAlternative,
    },
    {
      id: 'am-moisturizer',
      order: 2,
      slot: 'Moisturizer',
      productType: amMoisturizer.productType,
      suggestedIngredients: amMoisturizer.suggestedIngredients,
      purpose: 'Hydrates and cushions skin so it stays comfortable throughout the day.',
      howToUse: 'Smooth a nickel-sized amount over face and neck while skin is slightly damp.',
      frequency: 'Daily every morning',
      precautions: amMoisturizer.precautions,
      beginnerAlternative: amMoisturizer.beginnerAlternative,
    },
    {
      id: 'am-sunscreen',
      order: 3,
      slot: 'Sunscreen',
      productType: sunscreen.productType,
      suggestedIngredients: sunscreen.suggestedIngredients,
      purpose: 'Protects against UVA/UVB rays, premature photoaging, and darkening of uneven spots.',
      howToUse: 'Apply two finger-lengths evenly across face, ears, and neck 15 minutes before sun exposure.',
      frequency: 'Every morning; reapply every 2 hours when outdoors',
      precautions: sunscreen.precautions,
      beginnerAlternative: sunscreen.beginnerAlternative,
    },
  ];

  const evening: RoutineStep[] = [
    {
      id: 'pm-cleanser',
      order: 1,
      slot: 'Cleanser',
      productType: cleanser.productType,
      suggestedIngredients: cleanser.suggestedIngredients,
      purpose: 'Thoroughly removes sunscreen, daily dust, sweat, and surface oil without stripping.',
      howToUse:
        genderPreference === 'women'
          ? 'If wearing heavy sunscreen or makeup, massage a gentle micellar or oil first step, then wash for 45 seconds.'
          : 'Massage gently across face, hairline, and jawline/stubble for 45 seconds with lukewarm water.',
      frequency: 'Every evening',
      precautions: cleanser.precautions,
      beginnerAlternative: cleanser.beginnerAlternative,
    },
    {
      id: 'pm-treatment',
      order: 2,
      slot: 'Treatment',
      ...pmTreatment,
    },
    {
      id: 'pm-moisturizer',
      order: 3,
      slot: 'Moisturizer',
      productType: pmMoisturizer.productType,
      suggestedIngredients: pmMoisturizer.suggestedIngredients,
      purpose: 'Locks in moisture overnight to support natural barrier recovery while you sleep.',
      howToUse: 'Apply evenly across face and neck as your final evening step.',
      frequency: 'Every evening',
      precautions: pmMoisturizer.precautions,
      beginnerAlternative: pmMoisturizer.beginnerAlternative,
    },
  ];

  const safetySummary =
    ageGroup === 'under-13'
      ? 'Child-safe barrier routine: omits cosmetic actives (no acids or retinoids) and focuses solely on gentle cleansing, moisture, and sun protection.'
      : ageGroup === '13-17'
      ? 'Teen-appropriate balance: keeps steps minimal and avoids aggressive layering of acids or retinoids.'
      : 'Single-active guardrail applied: avoids pairing strong exfoliating acids with retinoids on the same night to protect your skin barrier.';

  const contextTip =
    genderPreference === 'women'
      ? 'Context note (Women): Give morning sunscreen 2 minutes to settle before makeup, and cleanse thoroughly—yet gently—before sleep.'
      : genderPreference === 'men'
      ? 'Context note (Men): Cleanse with lukewarm water before shaving, apply moisturizer to soothe razor friction, and opt for sheer SPF over facial hair.'
      : 'Routine tips focus strictly on your skin type, age stage, and primary concern—introduce only one new product every 1–2 weeks.';

  return {
    id: `routine-${Date.now()}`,
    name: `${SKIN_TYPE_LABELS[skinType]} • ${CONCERN_LABELS[concern]}`,
    createdAt: new Date().toISOString(),
    inputs: {
      skinType,
      ageGroup,
      genderPreference,
      concern,
      budget,
      focus,
    },
    safetySummary,
    contextTip,
    morning,
    evening,
  };
}
