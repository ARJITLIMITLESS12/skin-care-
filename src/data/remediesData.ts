import type { HomeRemedy, RemedyCategory } from '../types/skincare';

export const REMEDY_CATEGORIES: { id: RemedyCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Remedies' },
  { id: 'dry-skin', label: 'Dry Skin Care' },
  { id: 'oily-skin', label: 'Oily Skin Care' },
  { id: 'hydration', label: 'General Skin Hydration' },
  { id: 'gentle-practices', label: 'Gentle Skincare Practices' },
  { id: 'hygiene', label: 'Basic Skincare Hygiene' },
];

export const HOME_REMEDIES: HomeRemedy[] = [
  {
    id: 'colloidal-oat-compress',
    name: 'Colloidal Oatmeal Soothing Mask',
    category: 'dry-skin',
    categoryLabel: 'Dry Skin Care',
    classification: 'Traditional Home Care',
    prepTime: '5 minutes',
    ingredients: ['2 tbsp finely ground plain rolled oats (colloidal oat)', '3 tbsp lukewarm filtered water or chamomile tea'],
    preparation:
      'Grind plain, unflavored rolled oats into a silky powder in a clean blender. Mix with lukewarm water until it forms a smooth, milky paste.',
    application:
      'Smooth a thin layer over clean, damp skin. Rest for 10 minutes without letting it crack completely dry, then rinse gently with lukewarm water and pat dry.',
    possibleBenefits:
      'Oat beta-glucans and avenanthramides help comfort dry, wind-chapped, or temporarily tight skin.',
    precautions:
      'Patch test on the inner arm first—especially if you have oat or grass sensitivities. Do not scrub the paste vigorously into skin.',
    suitableFor: 'Dry, sensitive, or winter-parched skin',
  },
  {
    id: 'raw-honey-veil',
    name: 'Pure Raw Honey Comfort Veil',
    category: 'dry-skin',
    categoryLabel: 'Dry Skin Care',
    classification: 'Traditional Home Care',
    prepTime: '2 minutes',
    ingredients: ['1 tsp pure, unheated raw honey', 'A few drops of clean warm water (optional for spreadability)'],
    preparation:
      'Warm a teaspoon of pure honey between clean fingertips, optionally thinning with 2–3 drops of clean water so it spreads without tugging.',
    application:
      'Press gently onto clean, slightly damp skin. Leave on for 10 minutes, then rinse thoroughly with lukewarm water and apply your regular moisturizer.',
    possibleBenefits:
      'Honey acts as a natural humectant, attracting light surface moisture and leaving dry skin feeling temporarily softer.',
    precautions:
      'Patch test for bee or pollen allergies. Keep away from eyes and never leave on overnight. Not a substitute for medicated eczema or dermatitis treatment.',
    suitableFor: 'Dry, normal, and dull-looking skin',
  },
  {
    id: 'green-tea-toning-compress',
    name: 'Cooled Green Tea Soothing Compress',
    category: 'oily-skin',
    categoryLabel: 'Oily Skin Care',
    classification: 'Traditional Home Care',
    prepTime: '15 minutes (including cooling)',
    ingredients: ['1 plain organic green tea bag (no added mint/citrus oils)', '1/2 cup boiled, cooled filtered water'],
    preparation:
      'Steep the green tea bag in hot water for 4 minutes, then discard the bag and chill the liquid in the refrigerator until cool to the touch.',
    application:
      'Soak clean soft cotton pads or a freshly washed muslin cloth in the cooled tea and press gently onto shiny T-zone areas for 5 minutes. Pat dry and follow with lightweight moisturizer.',
    possibleBenefits:
      'Cool temperature and green tea polyphenols (EGCG) offer a refreshing, calm feeling for shiny or flushed skin.',
    precautions:
      'Use fresh liquid each time and discard leftovers after 24 hours to prevent bacterial growth. Avoid flavored teas containing essential oils.',
    suitableFor: 'Oily, combination, and heat-flushed skin',
  },
  {
    id: 'kaolin-water-mask',
    name: 'Mild White Kaolin Clay Paste',
    category: 'oily-skin',
    categoryLabel: 'Oily Skin Care',
    classification: 'Traditional Home Care',
    prepTime: '3 minutes',
    ingredients: ['1 tbsp cosmetic-grade white kaolin clay', '1–1.5 tbsp plain rosewater or filtered water'],
    preparation:
      'Stir cosmetic-grade white kaolin clay (the gentlest clay) with plain water in a clean ceramic bowl using a non-metal spoon until creamy.',
    application:
      'Apply only to oil-prone areas such as the nose, forehead, and chin for 6–8 minutes—rinse BEFORE it dries chalky or cracks. Moisturize immediately after.',
    possibleBenefits:
      'Gently absorbs excess surface oil for a temporarily cleaner, matte feel without harsh stinging.',
    precautions:
      'Limit to once weekly. Letting clay dry completely draws water out of the skin barrier. Never mix with vinegar or lemon juice.',
    suitableFor: 'Oily and combination T-zones',
  },
  {
    id: 'pure-aloe-hydration-gel',
    name: 'Pure Aloe Vera Cooling Hydration Layer',
    category: 'hydration',
    categoryLabel: 'General Skin Hydration',
    classification: 'Traditional Home Care',
    prepTime: '5 minutes',
    ingredients: ['Fresh inner aloe vera leaf gel (thoroughly rinsed of yellow latex) or 99% alcohol-free cosmetic aloe gel'],
    preparation:
      'If using a fresh leaf, slice open and soak the clear inner gel in clean water for 10 minutes to rinse off all yellowish sap (aloin), which can irritate.',
    application:
      'Smooth a thin layer onto damp skin after cleansing or sun exposure, then seal with a light moisturizer so water does not evaporate.',
    possibleBenefits:
      'Provides light water-binding hydration and cooling relief after sun, wind, or shaving.',
    precautions:
      'Always patch test—some people react to fresh aloe latex. Pure water-based aloe can feel tight if not followed by a moisturizer.',
    suitableFor: 'All skin types, especially post-sun or post-shave',
  },
  {
    id: 'rosewater-glycerin-mist',
    name: 'Diluted Rosewater & Vegetable Glycerin Damp-Press',
    category: 'hydration',
    categoryLabel: 'General Skin Hydration',
    classification: 'Traditional Home Care',
    prepTime: '2 minutes',
    ingredients: ['2 tbsp pure steam-distilled rosewater (alcohol-free)', '2–3 drops USP vegetable glycerin'],
    preparation:
      'Combine distilled, fragrance-oil-free rosewater with just 2–3 drops of glycerin in a clean palm right before use (avoid storing homemade water mixes long-term).',
    application:
      'Press gently into freshly washed skin with clean hands, then immediately follow with your moisturizer to lock in hydration.',
    possibleBenefits:
      'Glycerin is a proven humectant that helps keep upper skin layers supple when sealed under cream.',
    precautions:
      'Do not store unpreserved water mixtures for days on a counter. Patch test if sensitive to rose botanicals.',
    suitableFor: 'Dry, normal, and dehydrated combination skin',
  },
  {
    id: 'sixty-second-damp-rule',
    name: 'The 60-Second Damp Moisture Seal',
    category: 'gentle-practices',
    categoryLabel: 'Gentle Skincare Practices',
    classification: 'Supportive Hygiene Practice',
    prepTime: '1 minute',
    ingredients: ['Lukewarm water', 'Soft clean towel', 'Your regular fragrance-free moisturizer'],
    preparation:
      'No preparation needed—simply keep your daily moisturizer within arm’s reach of your sink or shower.',
    application:
      'After washing with lukewarm water, gently blot—never rub—your face with a clean towel so skin remains slightly dewy, and apply moisturizer within 60 seconds.',
    possibleBenefits:
      'Reduces transepidermal water loss immediately after cleansing and improves comfort without adding any extra products.',
    precautions:
      'If using prescription topicals or evening retinoids/acids, wait until skin dries completely before applying those actives.',
    suitableFor: 'All ages and all skin types',
  },
  {
    id: 'lukewarm-fingertip-wash',
    name: 'Lukewarm Fingertip Cleansing Habit',
    category: 'gentle-practices',
    categoryLabel: 'Gentle Skincare Practices',
    classification: 'Supportive Hygiene Practice',
    prepTime: '1 minute',
    ingredients: ['Lukewarm water (neither steaming hot nor ice-cold)', 'Gentle cleanser'],
    preparation:
      'Test water temperature on your inner wrist so it feels neutral and comfortable.',
    application:
      'Wash using only clean fingertips in gentle circular motions for 30–45 seconds, avoiding abrasive brushes, loofahs, or rough washcloths.',
    possibleBenefits:
      'Protects natural surface lipids and minimizes mechanical irritation and post-wash redness.',
    precautions:
      'Hot shower spray directed straight at the face can worsen dryness and flushing over time.',
    suitableFor: 'Sensitive, dry, acne-prone, and aging skin',
  },
  {
    id: 'pillowcase-phone-hygiene',
    name: 'Pillowcase, Towel & Phone Hygiene Reset',
    category: 'hygiene',
    categoryLabel: 'Basic Skincare Hygiene',
    classification: 'Supportive Hygiene Practice',
    prepTime: 'Weekly habit',
    ingredients: ['Fresh breathable cotton or silk pillowcases', 'Dedicated face towel', 'Alcohol screen wipe for phone'],
    preparation:
      'Set aside clean pillowcases washed in fragrance-free detergent and keep a dedicated face towel separate from hand towels.',
    application:
      'Swap pillowcases every 3–4 days, pat your face dry with a fresh corner of your face towel, wash hands before applying skincare, and wipe your phone screen daily.',
    possibleBenefits:
      'Reduces transfer of sweat, hair products, and everyday grime onto cheek and jawline skin.',
    precautions:
      'Fabric softeners and heavily scented dryer sheets leave residues on pillowcases that can irritate sensitive cheeks.',
    suitableFor: 'Everyone, especially blemish-prone and sensitive skin',
  },
];
