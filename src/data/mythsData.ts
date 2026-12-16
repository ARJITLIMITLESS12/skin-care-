import type { SkincareMyth } from '../types/skincare';

export const SKINCARE_MYTHS: SkincareMyth[] = [
  {
    id: 'oily-moisturizer',
    category: 'Hydration',
    myth: 'Oily skin does not need moisturizer.',
    verdict: 'Myth',
    fact: 'Even oily skin loses water and needs lightweight hydration to stay balanced.',
    scientificExplanation:
      'Oil (sebum) and water (hydration) are different things. Oily skin can still become dehydrated—especially from foaming cleansers or acne products. When the skin barrier lacks water, it becomes irritated and may feel even greasier.',
    practicalTakeaway:
      'Swap heavy creams for an oil-free gel-cream or water-light lotion with hyaluronic acid or glycerin.',
  },
  {
    id: 'sunscreen-summer',
    category: 'Sun Protection',
    myth: 'Sunscreen is only necessary on sunny summer days.',
    verdict: 'Myth',
    fact: 'UVA rays penetrate clouds and window glass year-round, every single season.',
    scientificExplanation:
      'While UVB rays (which cause sunburn) peak in summer, longer-wavelength UVA rays remain fairly steady throughout winter and overcast days. UVA rays drive premature collagen breakdown and darken uneven pigmentation.',
    practicalTakeaway:
      'Make broad-spectrum SPF 30+ part of every morning routine—rain, shine, or indoors near bright windows.',
  },
  {
    id: 'expensive-better',
    category: 'Products',
    myth: 'Expensive luxury products always work better than affordable ones.',
    verdict: 'Myth',
    fact: 'Formulation, proven active concentrations, and consistency matter far more than price tags.',
    scientificExplanation:
      'Classic, well-researched ingredients like glycerin, petrolatum, ceramides, niacinamide, zinc oxide, and salicylic acid are inexpensive to formulate effectively. High prices often reflect fragrance, luxury jars, and marketing rather than superior skin outcomes.',
    practicalTakeaway:
      'Read the ingredient list and choose gentle, fragrance-free formulas you can afford to use consistently.',
  },
  {
    id: 'natural-always-safe',
    category: 'Ingredients',
    myth: 'Natural or kitchen ingredients are always safer than lab-made skincare.',
    verdict: 'Myth',
    fact: 'Natural substances can irritate or burn skin just as easily as synthetic ones.',
    scientificExplanation:
      'Raw lemon juice is highly acidic (pH ~2) and can cause chemical irritation and sun-triggered blistering (phytophotodermatitis). Baking soda (pH ~9) disrupts the skin’s natural acidic mantle (~pH 4.5–5.5), while essential oils are leading causes of contact dermatitis.',
    practicalTakeaway:
      'Judge every ingredient—natural or lab-formulated—by its skin safety, pH balance, and patch-test tolerance.',
  },
  {
    id: 'wash-more-acne',
    category: 'Cleansing',
    myth: 'Washing your face 4–5 times a day prevents acne.',
    verdict: 'Myth',
    fact: 'Over-washing strips your protective barrier and often worsens redness and breakouts.',
    scientificExplanation:
      'Acne is driven by excess sebum, follicular keratin buildup, Cutibacterium acnes bacteria, and inflammation—not surface dirt. Stripping the skin barrier repeatedly triggers irritation, dryness, and micro-inflammation.',
    practicalTakeaway:
      'Cleanse gently twice daily (morning and night), plus a quick rinse after heavy sweating.',
  },
  {
    id: 'pores-open-close',
    category: 'Pore Care',
    myth: 'Steam opens your pores and cold water permanently closes them.',
    verdict: 'Myth',
    fact: 'Pores do not have muscles—they cannot open or shut like doors.',
    scientificExplanation:
      'Warm water or gentle steam temporarily softens hardened sebum inside a pore, making cleansing easier, while cool water temporarily reduces surface puffiness. Pore size is largely genetic, though clearing congestion keeps pores looking smaller.',
    practicalTakeaway:
      'Use lukewarm water to cleanse gently and ingredients like salicylic acid or niacinamide to keep pores clear.',
  },
  {
    id: 'retinol-everyone',
    category: 'Actives',
    myth: 'Everyone should start using strong retinol right away.',
    verdict: 'Nuanced Myth',
    fact: 'Retinol is helpful for specific adult goals, not necessary—or safe—for everyone.',
    scientificExplanation:
      'Children, young teens, pregnant or breastfeeding individuals, and people with actively compromised barriers or severe rosacea should skip over-the-counter retinol. Even healthy adults do best starting slowly at low strengths rather than chasing high percentages.',
    practicalTakeaway:
      'Prioritize gentle cleansing, moisturizer, and SPF first; only add retinol if appropriate for your age, life stage, and sensitivity.',
  },
];
