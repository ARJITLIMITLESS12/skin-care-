import type { AgeStageGuide } from '../types/skincare';

export const AGE_STAGE_GUIDES: AgeStageGuide[] = [
  {
    id: 'under-13',
    label: 'Under 13',
    headline: 'Playful, Gentle Protection — Zero Cosmetic Actives',
    summary:
      'Young skin already has rapid cell turnover and abundant natural collagen. The goal is strictly comfort, cleanliness after outdoor play, and lifelong sun protection habits.',
    priorities: [
      'Gentle lukewarm water or mild fragrance-free cleanser after sports/sweat',
      'Plain moisturizer only if skin feels dry or wind-chapped',
      'Daily mineral sunscreen (Zinc Oxide SPF 30+) before outdoor activities',
    ],
    morningFocus: 'Quick rinse with water + broad-spectrum mineral sunscreen before school or outdoor play.',
    eveningFocus: 'Gentle wash to remove sunscreen and dirt, followed by simple lotion if cheeks feel dry.',
    keepItSimpleRule: '2 to 3 gentle steps maximum.',
    avoidNotes:
      'Avoid anti-aging creams, retinol, exfoliating acids (AHA/BHA), vitamin C serums, or multi-step social-media routines.',
    womenExample:
      'For young girls curious about skincare: stick to fun, gentle lip balm and mineral sunscreen rather than adult serums.',
    menExample:
      'For young boys active outdoors: wash off sweat gently after sports and reapply mineral SPF on nose, ears, and neck.',
  },
  {
    id: '13-17',
    label: '13–17',
    headline: 'Calm Balance Through Teen Skin Shifts',
    summary:
      'Hormonal changes often wake up oil glands and trigger occasional breakouts. Over-scrubbing or layering harsh drying treatments hurts the barrier—consistency beats intensity.',
    priorities: [
      'Consistent gentle morning and evening cleansing (never harsh scrubbing)',
      'Oil-free or balanced non-comedogenic moisturizer—even for oily skin',
      'Daily lightweight SPF 30+ to stop post-blemish marks from darkening',
    ],
    morningFocus: 'Mild cleanser + lightweight moisturizer + non-greasy broad-spectrum sunscreen.',
    eveningFocus:
      'Gentle cleanser + optional single gentle blemish-care step (such as low-% niacinamide or mild salicylic wash 2–3x/week) + moisturizer.',
    keepItSimpleRule: '3 core steps (+1 gentle optional target only if needed).',
    avoidNotes:
      'Skip anti-aging retinoids, harsh walnut/sugar scrubs, toothpaste on spots, or stacking multiple drying acne products.',
    womenExample:
      'If wearing tinted balm or concealer, remove it gently every night with micellar water and a mild cleanser.',
    menExample:
      'If beginning to shave, use plenty of warm water and soothing gel—never alcohol-heavy cologne splashes on fresh skin.',
  },
  {
    id: '18-25',
    label: '18–25',
    headline: 'Habit-Building, Prevention & Barrier Resilience',
    summary:
      'Late teens and early twenties benefit most from mastering daily sun protection and introducing at most one targeted serum if dealing with leftover blemishes, excess shine, or dehydration.',
    priorities: [
      'Lock in daily SPF 30–50 as an effortless morning reflex',
      'Support hydration with hyaluronic acid or glycerin during late study/work nights',
      'Targeted, gentle care for breakouts or post-blemish spots (e.g., niacinamide or salicylic acid)',
    ],
    morningFocus: 'Gentle cleanser + hydrating lotion + optional antioxidant (Vitamin C) + SPF 30–50.',
    eveningFocus: 'Thorough cleanse + single targeted serum (hydration or gentle BHA/niacinamide) + barrier moisturizer.',
    keepItSimpleRule: '3–4 purposeful steps; introduce one new product at a time.',
    avoidNotes:
      'Resist copying complex 10-step trends—layering multiple acids at once is the #1 cause of sensitized twenties skin.',
    womenExample:
      'Double-cleanse gently on days you wear long-wear sunscreen or makeup, and track if hormonal shifts make your skin temporarily drier.',
    menExample:
      'Treat neck and jawline carefully around shaving—niacinamide and panthenol help keep razor bumps and ingrown irritation calmer.',
  },
  {
    id: '26-35',
    label: '26–35',
    headline: 'Early Preventive Support & Even Tone',
    summary:
      'Natural cell turnover and surface lipid production begin to slow gradually. Antioxidants in the morning and gentle overnight renewal help maintain bright, steady resilience.',
    priorities: [
      'Morning antioxidant protection (Vitamin C or Niacinamide) paired with daily SPF',
      'Optional introduction of gentle retinol or mild lactic acid 1–2 nights a week',
      'Consistent ceramide hydration to keep fine dehydration lines smooth',
    ],
    morningFocus: 'Gentle cleanser + Vitamin C or Niacinamide serum + moisturizer + broad-spectrum SPF 30–50.',
    eveningFocus: 'Cleanse + alternate gentle renewal nights (e.g., low-% retinol or azelaic acid) with plain hydration nights + cream.',
    keepItSimpleRule: '4 consistent steps with recovery nights built in.',
    avoidNotes:
      'Avoid using exfoliating acids and retinol on the same evening. Pause retinoids during pregnancy or breastfeeding.',
    womenExample:
      'Pair morning Vitamin C with SPF under makeup for brightness without pilling; keep barrier recovery nights simple.',
    menExample:
      'Sun protection now pays off most in your 30s and 40s—choose a matte fluid SPF that vanishes cleanly over beard stubble.',
  },
  {
    id: '36-45',
    label: '36–45',
    headline: 'Barrier Nourishment & Steady Renewal',
    summary:
      'Skin may feel slightly drier than in your twenties, and past sun exposure can show up as uneven patches or fine expression lines. Cushioning moisture and gentle renewal work hand in hand.',
    priorities: [
      'Switch from stripping foaming washes to creamy or hydrating gel cleansers',
      'Prioritize ceramides, panthenol, and humectants to counteract gradual moisture loss',
      'Gentle retinoid or azelaic/lactic support balanced with ample barrier recovery',
    ],
    morningFocus: 'Hydrating wash + antioxidant serum + ceramide lotion + generous SPF 30–50 (including neck & hands).',
    eveningFocus: 'Gentle cleanse + hydrating or gentle renewal serum + nourishing ceramide night cream.',
    keepItSimpleRule: 'Nourish first, treat gently second.',
    avoidNotes:
      'Over-exfoliating mature-leaning skin often highlights dryness rather than smoothing it.',
    womenExample:
      'Extend every hydrating serum and sunscreen down your neck and chest, which show dryness early.',
    menExample:
      'If your skin feels tighter post-shave than it used to, upgrade from gel-only hydration to a ceramide-rich lotion.',
  },
  {
    id: '46-60',
    label: '46–60',
    headline: 'Deep Lipid Replenishment & Comfort',
    summary:
      'Natural oil production declines significantly in midlife—especially around hormonal transitions—making lipid-rich hydration, soothing panthenol, and gentle daily SPF essential.',
    priorities: [
      'Replenish lost lipids using ceramides, squalane, and rich emollient creams',
      'Swap harsh cleansers for non-foaming milky or cream washes',
      'Keep actives gentle and cushioned to avoid thinning or sensitizing the barrier',
    ],
    morningFocus: 'Water rinse or creamy cleanser + hyaluronic/panthenol serum + rich barrier cream + hydrating SPF.',
    eveningFocus: 'Milky cleanser + gentle peptide/hydrating serum (or buffered mild retinol if tolerated) + rich night cream.',
    keepItSimpleRule: 'Comfort and moisture retention take center stage.',
    avoidNotes:
      'Skip drying clay masks, alcohol toners, and frequent glycolic peels.',
    womenExample:
      'Hormonal shifts can trigger sudden dryness alongside occasional sensitivity—fragrance-free ceramide creams bring fast relief.',
    menExample:
      'Keep facial hair and skin underneath soft by massaging a few drops of hydrating lotion or squalane into clean, damp beard areas.',
  },
  {
    id: '60+',
    label: '60+',
    headline: 'Ultra-Gentle Barrier Care & Sun Safeguarding',
    summary:
      'Mature skin is naturally thinner, more delicate, and slower to recover from irritation. Gentle cleansing, rich emollients, and daily sun protection protect comfort and health.',
    priorities: [
      'Ultra-mild, non-foaming cream cleansers and lukewarm water only',
      'Rich, fragrance-free barrier creams featuring ceramides, glycerin, and panthenol',
      'Daily mineral or gentle broad-spectrum SPF and regular skin checkups with a dermatologist',
    ],
    morningFocus: 'Lukewarm rinse + soothing panthenol/hyaluronic layer + rich cream + gentle mineral Zinc Oxide SPF.',
    eveningFocus: 'Cream cleanser + nourishing emollient cream (focus on comfort, neck, and back of hands).',
    keepItSimpleRule: 'Gentle, protective, and fragrance-free.',
    avoidNotes:
      'Avoid abrasive scrubs, strong exfoliating acids, and hot water, which can easily bruise or dry fragile skin.',
    womenExample:
      'Creamy mineral sunscreens soothe dryness while protecting delicate cheeks and the backs of hands.',
    menExample:
      'Use an electric trimmer or ultra-gentle razor glide with cushioning cream to avoid nicks on thinner skin, followed by daily SPF.',
  },
];
