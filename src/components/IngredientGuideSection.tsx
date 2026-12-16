import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FlaskConical,
  Search,
  X,
} from 'lucide-react';
import { INGREDIENTS_DATA, INGREDIENT_CATEGORIES } from '../data/ingredientsData';
import type { IngredientCategory, IngredientItem } from '../types/skincare';

export const IngredientGuideSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    IngredientCategory | 'All'
  >('All');
  const [activeIngredient, setActiveIngredient] =
    useState<IngredientItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIngredient(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredIngredients = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INGREDIENTS_DATA.filter((item) => {
      const catMatch =
        selectedCategory === 'All' || item.category === selectedCategory;
      const queryMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.beginnerSummary.toLowerCase().includes(q) ||
        item.whatItDoes.toLowerCase().includes(q) ||
        item.commonUses.some((u) => u.toLowerCase().includes(q));
      return catMatch && queryMatch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <section id="ingredient-guide" className="py-16 sm:py-24 bg-[#F4EEDD]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#76551C] font-semibold">
              Ingredient Encyclopedia
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#3D3024] mt-2">
              Understand what goes on your skin
            </h2>
            <p className="text-sm sm:text-base text-[#82796C] mt-3">
              Clear, balanced breakdowns of 11 core skincare ingredients—including beginner summaries, usage pacing, and combinations to handle with care.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full lg:w-80">
            <Search
              className="w-4 h-4 text-[#82796C] absolute left-4 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Retinol, Ceramides, SPF..."
              aria-label="Search skincare ingredients"
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-[#E6DDCA] text-sm text-[#3D3024] placeholder:text-[#82796C] shadow-sm"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          className="flex flex-wrap gap-2 mb-8"
          role="tablist"
          aria-label="Ingredient categories"
        >
          {INGREDIENT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#76551C] text-white shadow-sm'
                    : 'bg-white text-[#3D3024] border border-[#E6DDCA] hover:border-[#76551C]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Results or Empty State */}
        {filteredIngredients.length === 0 ? (
          <div className="editorial-card p-12 text-center space-y-3">
            <FlaskConical
              className="w-8 h-8 text-[#76551C] mx-auto"
              aria-hidden="true"
            />
            <h3 className="font-editorial text-2xl font-semibold text-[#3D3024]">
              No ingredients matched "{searchQuery}"
            </h3>
            <p className="text-sm text-[#82796C]">
              Try searching by concern (hydration, pores, tone) or reset the category filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="px-5 py-2.5 rounded-full bg-[#76551C] text-white text-xs font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredIngredients.map((item) => (
              <article
                key={item.id}
                className="editorial-card editorial-card-hover p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#76551C]">
                      {item.category}
                    </span>
                    <span
                      className={`text-[11px] px-2.5 py-0.5 rounded-full font-medium border ${
                        item.gentleLevel === 'Very Gentle'
                          ? 'bg-[#FAF7F0] border-[#E6DDCA] text-[#3D3024]'
                          : item.gentleLevel === 'Moderate'
                          ? 'bg-[#F4EEDD] border-[#D7C8AC] text-[#76551C]'
                          : 'bg-[#3D3024] border-[#3D3024] text-[#F4EEDD]'
                      }`}
                    >
                      {item.gentleLevel}
                    </span>
                  </div>

                  <h3 className="font-editorial text-2xl sm:text-[1.65rem] font-semibold text-[#3D3024]">
                    {item.name}
                  </h3>

                  <p className="text-sm text-[#3D3024]/90 mt-2 leading-relaxed">
                    {item.beginnerSummary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.commonUses.slice(0, 3).map((use) => (
                      <span
                        key={use}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-[#FAF7F0] border border-[#E6DDCA] text-[#82796C]"
                      >
                        {use}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E6DDCA]/70 flex items-center justify-between">
                  <span className="text-[11px] text-[#82796C]">
                    Best for: {item.suitableSkinTypes[0]}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveIngredient(item)}
                    className="text-xs font-semibold text-[#76551C] hover:text-[#5C4114] underline underline-offset-4 cursor-pointer"
                  >
                    Read Full Profile
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Ingredient Detail Modal */}
      {activeIngredient && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ingredient-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3D3024]/45 backdrop-blur-xs"
          onClick={() => setActiveIngredient(null)}
        >
          <div
            className="bg-white border border-[#E6DDCA] rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 shadow-2xl animate-fade-slide"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E6DDCA]">
              <div>
                <span className="text-xs uppercase tracking-[0.18em] text-[#76551C] font-semibold">
                  {activeIngredient.category} &bull; {activeIngredient.gentleLevel}
                </span>
                <h3
                  id="ingredient-modal-title"
                  className="font-editorial text-3xl sm:text-4xl font-semibold text-[#3D3024] mt-1"
                >
                  {activeIngredient.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveIngredient(null)}
                aria-label="Close ingredient details"
                className="p-2 rounded-full bg-[#FAF7F0] border border-[#E6DDCA] text-[#3D3024] hover:border-[#76551C] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm">
              <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E6DDCA]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#76551C] mb-1">
                  In Simple Words
                </p>
                <p className="text-[#3D3024] leading-relaxed">
                  {activeIngredient.beginnerSummary}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-[#3D3024] mb-1">What It Does</h4>
                <p className="text-[#82796C] leading-relaxed">
                  {activeIngredient.whatItDoes}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-[#3D3024] mb-2">
                    Common Skincare Uses
                  </h4>
                  <ul className="space-y-1.5">
                    {activeIngredient.commonUses.map((u) => (
                      <li key={u} className="flex items-center gap-2 text-xs text-[#82796C]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#76551C] shrink-0" />
                        <span>{u}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-[#3D3024] mb-2">
                    Suitable Skin Types
                  </h4>
                  <ul className="space-y-1.5">
                    {activeIngredient.suitableSkinTypes.map((s) => (
                      <li key={s} className="flex items-center gap-2 text-xs text-[#82796C]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#76551C] shrink-0" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-[#3D3024] mb-1">How to Use It</h4>
                <p className="text-[#82796C] leading-relaxed">
                  {activeIngredient.howToUse}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E6DDCA]">
                  <h4 className="font-semibold text-[#3D3024] text-xs uppercase tracking-wider mb-1">
                    Potential Side Effects
                  </h4>
                  <p className="text-xs text-[#82796C] leading-relaxed">
                    {activeIngredient.potentialSideEffects}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F4EEDD] border border-[#E6DDCA]">
                  <h4 className="font-semibold text-[#76551C] text-xs uppercase tracking-wider flex items-center gap-1.5 mb-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Use Caution With</span>
                  </h4>
                  <p className="text-xs text-[#3D3024] leading-relaxed">
                    {activeIngredient.cautionWith}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
