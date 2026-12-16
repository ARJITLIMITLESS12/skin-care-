import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Clock,
  Leaf,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { HOME_REMEDIES, REMEDY_CATEGORIES } from '../data/remediesData';
import type { RemedyCategory } from '../types/skincare';

export const HomeRemediesSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<RemedyCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>('colloidal-oat-compress');

  const filteredRemedies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HOME_REMEDIES.filter((remedy) => {
      const matchesCat =
        selectedCategory === 'all' || remedy.category === selectedCategory;
      const matchesQuery =
        !q ||
        remedy.name.toLowerCase().includes(q) ||
        remedy.ingredients.some((i) => i.toLowerCase().includes(q)) ||
        remedy.possibleBenefits.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="home-remedies" className="py-16 sm:py-24 bg-white/65 backdrop-blur-[2px] border-y border-[#E6DDCA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header + Botanical Visual */}
        <div className="grid lg:grid-cols-12 gap-8 items-center mb-10 sm:mb-12">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs uppercase tracking-[0.22em] text-[#76551C] font-semibold">
              Home Remedies & Gentle Care
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#3D3024]">
              Thoughtful, barrier-safe natural comforts
            </h2>
            <p className="text-sm sm:text-base text-[#82796C] leading-relaxed max-w-2xl">
              Explore gentle kitchen comforts and everyday hygiene habits selected to soothe surface dryness or shine—never harsh DIY acids or abrasive scrubs.
            </p>

            {/* Traditional vs Clinical Distinction */}
            <div className="grid sm:grid-cols-2 gap-3.5 pt-2">
              <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E6DDCA]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#76551C] uppercase tracking-wider mb-1">
                  <Leaf className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Traditional vs. Clinical Care</span>
                </div>
                <p className="text-xs text-[#3D3024]/90 leading-relaxed">
                  Home remedies provide temporary surface comfort and hydration. They are{' '}
                  <strong>not substitutes</strong> for scientifically formulated sunscreens, barrier creams, or medical dermatology treatments.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E6DDCA]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#76551C] uppercase tracking-wider mb-1">
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Patch Test & Allergy Safety</span>
                </div>
                <p className="text-xs text-[#3D3024]/90 leading-relaxed">
                  Always patch test on your inner forearm for 24–48 hours first. We strictly exclude lemon juice, baking soda, toothpaste, and harsh physical scrubs.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#E6DDCA] bg-[#F4EEDD] p-3 shadow-sm">
              <div className="rounded-2xl overflow-hidden aspect-[4/3]">
                <img
                  src="/images/remedies-botanical.jpg"
                  alt="Ceramic bowl of colloidal oatmeal, fresh aloe vera leaf, dried chamomile, and cream linen on warm stone"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Category Filters & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Home remedy categories">
            {REMEDY_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#76551C] text-white shadow-sm'
                      : 'bg-[#FAF7F0] text-[#3D3024] border border-[#E6DDCA] hover:border-[#76551C]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 text-[#82796C] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search oats, aloe, hygiene..."
              aria-label="Search home remedies"
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#FAF7F0] border border-[#E6DDCA] text-sm text-[#3D3024] placeholder:text-[#82796C]"
            />
          </div>
        </div>

        {/* Remedy Cards Grid */}
        {filteredRemedies.length === 0 ? (
          <div className="rounded-3xl bg-[#FAF7F0] border border-[#E6DDCA] p-12 text-center space-y-3">
            <p className="font-editorial text-2xl text-[#3D3024]">
              No matching remedies found
            </p>
            <p className="text-sm text-[#82796C]">
              Try clearing your search or switching back to all remedy categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-5 py-2 rounded-full bg-[#76551C] text-white text-xs font-semibold cursor-pointer"
            >
              Show All Remedies
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredRemedies.map((remedy) => {
              const isExpanded = expandedId === remedy.id;
              return (
                <article
                  key={remedy.id}
                  className="bg-[#FAF7F0] border border-[#E6DDCA] rounded-2xl p-6 flex flex-col justify-between transition-all hover:border-[#D7C8AC]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white border border-[#E6DDCA] text-[#76551C]">
                        {remedy.categoryLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-[#82796C]">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        {remedy.prepTime}
                      </span>
                    </div>

                    <h3 className="font-editorial text-2xl font-semibold text-[#3D3024]">
                      {remedy.name}
                    </h3>
                    <p className="text-[11px] text-[#82796C] font-medium mt-1">
                      {remedy.classification} &bull; {remedy.suitableFor}
                    </p>

                    <div className="mt-4">
                      <p className="text-xs font-semibold text-[#3D3024] mb-1.5">
                        Ingredients / Essentials
                      </p>
                      <ul className="space-y-1">
                        {remedy.ingredients.map((item, idx) => (
                          <li key={idx} className="text-xs text-[#82796C] flex items-start gap-1.5">
                            <span className="text-[#76551C] mt-0.5">&bull;</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-[#E6DDCA] space-y-3 text-xs animate-fade-slide">
                        <div>
                          <h4 className="font-semibold text-[#3D3024]">Preparation</h4>
                          <p className="text-[#82796C] mt-0.5 leading-relaxed">
                            {remedy.preparation}
                          </p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-[#3D3024]">Application Instructions</h4>
                          <p className="text-[#82796C] mt-0.5 leading-relaxed">
                            {remedy.application}
                          </p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-[#3D3024]">Possible Benefits</h4>
                          <p className="text-[#82796C] mt-0.5 leading-relaxed">
                            {remedy.possibleBenefits}
                          </p>
                        </div>
                        <div className="p-3 rounded-xl bg-white border border-[#E6DDCA]">
                          <h4 className="font-semibold text-[#76551C] flex items-center gap-1.5">
                            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Safety Precautions</span>
                          </h4>
                          <p className="text-[#82796C] mt-1 leading-relaxed">
                            {remedy.precautions}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : remedy.id)}
                    aria-expanded={isExpanded}
                    className="mt-5 pt-3 border-t border-[#E6DDCA]/70 w-full flex items-center justify-between text-xs font-semibold text-[#76551C] hover:text-[#5C4114] cursor-pointer"
                  >
                    <span>
                      {isExpanded
                        ? 'Hide preparation & precautions'
                        : 'View preparation & safety'}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
