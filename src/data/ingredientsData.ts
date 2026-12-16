import type { IngredientCategory, IngredientItem } from '../types/skincare';

export const INGREDIENT_CATEGORIES: (IngredientCategory | 'All')[] = [
  'All',
  'Hydrators & Barrier',
  'Exfoliants (AHA / BHA)',
  'Brightening & Tone',
  'Renewal & Retinoids',
  'Soothing & UV Defense',
];

export const INGREDIENTS_DATA: IngredientItem[] = [
  {
    id: 'hyaluronic-acid',
    name: 'Hyaluronic Acid',
    category: 'Hydrators & Barrier',
    gentleLevel: 'Very Gentle',
    beginnerSummary: 'A water-binding sponge molecule that plumps and hydrates surface skin.',
    whatItDoes:
      'Functions as a humectant capable of drawing and holding moisture in the upper layers of the skin, softening the look of dehydration lines.',
    commonUses: ['Dehydrated skin', 'Post-cleansing hydration', 'Layering under creams'],
    suitableSkinTypes: ['All skin types', 'Oily (lightweight hydration)', 'Dry & Sensitive'],
    howToUse:
      'Apply 2–3 drops of serum to slightly damp skin morning or evening, then immediately follow with a moisturizer to lock water in.',
    potentialSideEffects:
      'Rarely irritating; if applied to bone-dry skin in very dry air without a moisturizer on top, it can feel slightly tight.',
    cautionWith: 'No strict chemical conflicts—simply pair with an occlusive/emollient moisturizer.',
  },
  {
    id: 'niacinamide',
    name: 'Niacinamide',
    category: 'Brightening & Tone',
    gentleLevel: 'Very Gentle',
    beginnerSummary: 'Vitamin B3 all-rounder that helps balance oil, calm redness, and support the barrier.',
    whatItDoes:
      'Supports natural ceramide synthesis, helps regulate excess sebum appearance, visibly refines pore look, and evens blotchy tone.',
    commonUses: ['Excess shine', 'Enlarged-looking pores', 'Barrier support', 'Uneven tone'],
    suitableSkinTypes: ['Oily', 'Combination', 'Normal', 'Sensitive (at 2–5%)'],
    howToUse:
      'Use morning and/or evening in a serum or moisturizer. Look for 2%–5% concentrations for maximum comfort and proven efficacy.',
    potentialSideEffects:
      'High-strength formulas (10%+) can occasionally cause flushing or tiny bumps in sensitive users.',
    cautionWith: 'Usually plays well with almost every ingredient; avoid stacking multiple 10% niacinamide products at once.',
  },
  {
    id: 'vitamin-c',
    name: 'Vitamin C',
    category: 'Brightening & Tone',
    gentleLevel: 'Moderate',
    beginnerSummary: 'Daytime antioxidant that brightens dullness and complements sunscreen.',
    whatItDoes:
      'Neutralizes environmental free radicals from UV exposure and pollution, supports collagen maintenance, and gradually fades dull uneven spots.',
    commonUses: ['Dullness', 'Dark spots / post-blemish marks', 'Morning antioxidant defense'],
    suitableSkinTypes: ['Normal', 'Dry', 'Combination', 'Sensitive (gentle derivatives like SAP/THD)'],
    howToUse:
      'Apply 3–4 drops in the morning onto clean dry skin before moisturizer and sunscreen. Store away from heat and light.',
    potentialSideEffects:
      'Pure L-ascorbic acid (10–20%) has a low pH and may tingle or sting sensitive or freshly shaved skin.',
    cautionWith:
      'Avoid layering directly with strong AHAs/BHAs or benzoyl peroxide in the exact same step to minimize irritation.',
  },
  {
    id: 'retinol',
    name: 'Retinol',
    category: 'Renewal & Retinoids',
    gentleLevel: 'Potent Active',
    beginnerSummary: 'Vitamin A derivative that encourages steady overnight skin renewal.',
    whatItDoes:
      'Accelerates surface cell turnover and supports dermal collagen over months of consistent use, smoothing fine lines, uneven texture, and congestion.',
    commonUses: ['Fine lines & photoaging', 'Uneven texture', 'Adult acne support'],
    suitableSkinTypes: ['Normal', 'Oily', 'Combination', 'Mature (start slowly on Dry)'],
    howToUse:
      'Use ONLY in the evening: a pea-sized drop on dry skin 1–2 nights per week initially, sandwiched with moisturizer if needed. Always wear SPF 30+ daily.',
    potentialSideEffects:
      'Dryness, peeling, temporary redness, and sun sensitivity during the first 4–8 weeks ("retinization").',
    cautionWith:
      'Do not combine on the same night with glycolic, lactic, or salicylic acid. Avoid during pregnancy/breastfeeding and skip for children/young teens.',
  },
  {
    id: 'salicylic-acid',
    name: 'Salicylic Acid',
    category: 'Exfoliants (AHA / BHA)',
    gentleLevel: 'Moderate',
    beginnerSummary: 'Oil-soluble beta-hydroxy acid (BHA) that clears inside clogged pores.',
    whatItDoes:
      'Because it dissolves in oil, salicylic acid penetrates into sebum-filled pores to loosen dead skin buildup, blackheads, and congestion.',
    commonUses: ['Blackheads & whiteheads', 'Oily T-zone', 'Occasional breakouts'],
    suitableSkinTypes: ['Oily', 'Combination', 'Acne-prone'],
    howToUse:
      'Use a 0.5%–2% leave-on toner/serum 2–3 evenings per week, or a gentle wash-off cleanser for shorter contact.',
    potentialSideEffects:
      'Dryness, flaking, or stinging if overused daily or layered with other strong exfoliants.',
    cautionWith:
      'Do not stack with AHAs, retinoids, or abrasive scrubs on the same night. Avoid if allergic to aspirin/salicylates.',
  },
  {
    id: 'glycolic-acid',
    name: 'Glycolic Acid',
    category: 'Exfoliants (AHA / BHA)',
    gentleLevel: 'Potent Active',
    beginnerSummary: 'Smallest-molecule AHA that exfoliates dull surface cells.',
    whatItDoes:
      'Loosens the bonds holding dull, dead surface cells together, helping brighten uneven tone and smooth rough texture.',
    commonUses: ['Surface dullness', 'Sun-induced uneven tone', 'Rough texture'],
    suitableSkinTypes: ['Normal', 'Oily', 'Combination (use low % cautiously on Dry)'],
    howToUse:
      'Apply in the evening 1–2 times weekly at 5%–8% strength on dry skin before moisturizer. Never skip morning sunscreen.',
    potentialSideEffects:
      'Can cause stinging, redness, and increased UV sensitivity—especially on reactive or deeper skin tones if over-exfoliated.',
    cautionWith:
      'Keep separate from retinol and salicylic acid routines; avoid completely on irritated barriers or post-shave skin.',
  },
  {
    id: 'lactic-acid',
    name: 'Lactic Acid',
    category: 'Exfoliants (AHA / BHA)',
    gentleLevel: 'Moderate',
    beginnerSummary: 'A gentler, moisture-friendly alpha-hydroxy acid for smoother glow.',
    whatItDoes:
      'Gently exfoliates surface dead skin cells while acting as a mild humectant, making it softer on dry skin than glycolic acid.',
    commonUses: ['Dry, flaky texture', 'Mild dullness', 'First-time AHA users'],
    suitableSkinTypes: ['Dry', 'Normal', 'Combination', 'Careful low-% use on Sensitive'],
    howToUse:
      'Use 5% lactic acid 1–2 evenings per week on dry skin, followed by a ceramide moisturizer.',
    potentialSideEffects:
      'Mild tingling or UV sensitivity if overused.',
    cautionWith:
      'Avoid layering on the same night as retinol, glycolic acid, or salicylic acid; always pair with daily SPF.',
  },
  {
    id: 'ceramides',
    name: 'Ceramides',
    category: 'Hydrators & Barrier',
    gentleLevel: 'Very Gentle',
    beginnerSummary: 'Essential skin-identical lipids that act as the "mortar" sealing your barrier.',
    whatItDoes:
      'Replenishes the natural lipids found between skin cells, preventing moisture loss and shielding against environmental irritants.',
    commonUses: ['Dry or flaky skin', 'Compromised barrier', 'Soothing after actives or shaving'],
    suitableSkinTypes: ['All skin types, especially Dry, Sensitive, and Mature'],
    howToUse:
      'Look for ceramides (Ceramide NP, AP, EOP) in daily moisturizers used morning and night.',
    potentialSideEffects:
      'Virtually none—naturally compatible with human skin biology.',
    cautionWith:
      'Safe to pair with every active ingredient; in fact, ceramides help buffer stronger actives.',
  },
  {
    id: 'azelaic-acid',
    name: 'Azelaic Acid',
    category: 'Brightening & Tone',
    gentleLevel: 'Moderate',
    beginnerSummary: 'Calming multi-tasker for uneven tone, visible redness, and blemishes.',
    whatItDoes:
      'Gently normalizes surface cell buildup, calms visible redness, and helps fade post-acne dark marks without bleaching normal skin.',
    commonUses: ['Redness-prone skin', 'Post-blemish dark marks', 'Gentle acne support'],
    suitableSkinTypes: ['Sensitive', 'Combination', 'Oily', 'Normal'],
    howToUse:
      'Apply a thin pea-sized layer (up to 10% OTC) once daily or every other evening after water-based serums and before cream.',
    potentialSideEffects:
      'Temporary mild itching or tingling during the first few applications, usually subsiding as skin adjusts.',
    cautionWith:
      'Introduce separately from strong AHAs/BHAs or retinoids until you know your tolerance.',
  },
  {
    id: 'panthenol',
    name: 'Panthenol',
    category: 'Soothing & UV Defense',
    gentleLevel: 'Very Gentle',
    beginnerSummary: 'Provitamin B5 comforter that draws moisture and calms irritated skin.',
    whatItDoes:
      'Converts to vitamin B5 inside the skin to attract water, reduce tightness, and calm visible redness after friction, wind, or shaving.',
    commonUses: ['Sensitive or reactive skin', 'Post-shave soothing', 'Dry patches'],
    suitableSkinTypes: ['All skin types, especially Sensitive and Dry'],
    howToUse:
      'Use daily morning and night in cleansers, calming serums, or barrier creams.',
    potentialSideEffects:
      'Extremely well-tolerated across all ages, including children and reactive adults.',
    cautionWith:
      'No known ingredient conflicts—ideal alongside actives to keep skin calm.',
  },
  {
    id: 'zinc-oxide',
    name: 'Zinc Oxide',
    category: 'Soothing & UV Defense',
    gentleLevel: 'Very Gentle',
    beginnerSummary: 'Mineral broad-spectrum UV filter that shields and calms even sensitive skin.',
    whatItDoes:
      'Forms a protective mineral shield on the skin surface that reflects and scatters UVA and UVB rays while offering gentle calming properties.',
    commonUses: ['Daily broad-spectrum sunscreens', 'Sensitive or child-safe SPF', 'Post-procedure protection'],
    suitableSkinTypes: ['All skin types, especially Sensitive, Rosacea-prone, and Children'],
    howToUse:
      'Apply generously as the final morning step (two finger-lengths for face and neck) 15 minutes before heading outdoors.',
    potentialSideEffects:
      'May leave a slight white cast on medium-to-deep skin tones unless micronized or sheer-tinted.',
    cautionWith:
      'Never mix sunscreen directly into moisturizer in your hand before applying—layer moisturizer first, wait 2 minutes, then apply SPF.',
  },
];
