import React from 'react';
import {
  ArrowRight,
  Compass,
  Droplets,
  FlaskConical,
  Leaf,
  Sparkles,
} from 'lucide-react';
import { GENDER_CONTEXT } from '../data/genderContext';
import type { GenderFocus } from '../types/skincare';

interface HeroSectionProps {
  gender: GenderFocus;
}

const INTRO_PILLARS = [
  {
    id: 'skin-quiz',
    number: '01',
    title: 'Discover your skin type.',
    description:
      'Answer 7 clear, everyday questions with transparent scoring to understand your skin’s natural balance.',
    cta: 'Take the Skin Quiz',
    icon: Compass,
  },
  {
    id: 'routine-builder',
    number: '02',
    title: 'Build your daily routine.',
    description:
      'Generate safe morning and evening steps tailored to your skin type, age, concern, and budget.',
    cta: 'Open Routine Builder',
    icon: Droplets,
  },
  {
    id: 'ingredient-guide',
    number: '03',
    title: 'Understand ingredients.',
    description:
      'Search plain-English profiles for proven actives, gentle hydrators, usage rules, and smart pairings.',
    cta: 'Browse Ingredients',
    icon: FlaskConical,
  },
  {
    id: 'home-remedies',
    number: '04',
    title: 'Learn natural skincare practices.',
    description:
      'Explore gentle kitchen comforts and daily hygiene habits—clearly separated from clinical treatments.',
    cta: 'Explore Remedies',
    icon: Leaf,
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ gender }) => {
  const context = GENDER_CONTEXT[gender];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="top" className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24">
      {/* Subtle Minimal Botanical Line Illustration Accent */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-20 w-[420px] h-[420px] text-[#76551C]/[0.06]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="1" />
        <path
          d="M100 18C122 52 138 82 138 112C138 145 121 168 100 182C79 168 62 145 62 112C62 82 78 52 100 18Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path d="M100 22V180" stroke="currentColor" strokeWidth="0.9" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E6DDCA] text-xs font-semibold tracking-wide text-[#76551C]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{context.heroBadge}</span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.65rem] font-semibold text-[#3D3024] leading-[1.08] tracking-tight">
              Your skin. Your routine.{' '}
              <span className="italic font-normal text-[#76551C]">Your glow.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#82796C] max-w-xl leading-relaxed">
              Easy, personalized skincare routines for women and men of every age.
            </p>

            {/* Personalized non-stereotyping note */}
            <div className="bg-white/80 border border-[#E6DDCA] rounded-2xl p-4 max-w-xl">
              <p className="text-xs sm:text-sm text-[#3D3024] leading-relaxed">
                <span className="font-semibold text-[#76551C]">
                  Tailored perspective:{' '}
                </span>
                {context.heroExample}
              </p>
              <p className="text-[11px] text-[#82796C] mt-1.5">
                {context.sharedTruthNote}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => scrollTo('skin-quiz')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#76551C] hover:bg-[#5C4114] text-white font-semibold text-sm tracking-wide shadow-sm transition-all cursor-pointer"
              >
                <span>Find My Skin Type</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('pillars')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-[#FAF7F0] text-[#3D3024] border border-[#E6DDCA] hover:border-[#76551C] font-semibold text-sm tracking-wide transition-all cursor-pointer"
              >
                <span>Explore Skincare</span>
              </button>
            </div>

            {/* Quiet Trust Metrics */}
            <div className="pt-3 flex flex-wrap gap-x-8 gap-y-3 text-xs text-[#82796C] border-t border-[#E6DDCA]/80 max-w-xl">
              <div>
                <span className="block font-editorial text-xl font-semibold text-[#3D3024]">
                  5 Skin Types
                </span>
                <span>Transparent quiz scoring</span>
              </div>
              <div>
                <span className="block font-editorial text-xl font-semibold text-[#3D3024]">
                  11 Ingredients
                </span>
                <span>Balanced active library</span>
              </div>
              <div>
                <span className="block font-editorial text-xl font-semibold text-[#3D3024]">
                  7 Age Stages
                </span>
                <span>From under 13 to 60+</span>
              </div>
            </div>
          </div>

          {/* Right Luxury Skincare Visual */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[2rem] bg-white p-3 sm:p-4 border border-[#E6DDCA] shadow-[0_24px_60px_-24px_rgba(61,48,36,0.18)]">
              <div className="relative overflow-hidden rounded-[1.5rem] bg-[#F4EEDD] aspect-[4/3] sm:aspect-[5/4]">
                <img
                  src="/images/hero-skincare.jpg"
                  alt="Minimalist frosted glass dropper bottle and matte ceramic cream jar on warm beige travertine stone under natural sunlight"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#3D3024]/20 via-transparent to-transparent"
                />
              </div>

              {/* Editorial Floating Card */}
              <div className="mt-3 sm:mt-0 sm:absolute sm:bottom-8 sm:left-8 sm:right-8 bg-[#FAF7F0]/95 backdrop-blur-md border border-[#E6DDCA] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#76551C] font-semibold">
                    Daily Ritual Philosophy
                  </p>
                  <p className="font-editorial text-lg text-[#3D3024] font-medium">
                    Cleanse gently. Hydrate steadily. Protect every morning.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => scrollTo('routine-builder')}
                  className="shrink-0 text-xs font-semibold text-[#76551C] hover:text-[#5C4114] inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Build Routine</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Below-the-hero 4 Pillars Introduction */}
        <div id="pillars" className="mt-16 sm:mt-20 pt-10 border-t border-[#E6DDCA]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#76551C] font-semibold">
                Start Here
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#3D3024] mt-1">
                Four pillars of calm, informed skincare
              </h2>
            </div>
            <p className="text-sm text-[#82796C] max-w-md">
              Everything you need to understand your skin without hype, harsh layering, or guesswork.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INTRO_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => scrollTo(pillar.id)}
                  className="editorial-card editorial-card-hover p-6 text-left flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="w-10 h-10 rounded-full bg-[#F4EEDD] border border-[#E6DDCA] flex items-center justify-center text-[#76551C] group-hover:bg-[#76551C] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="font-editorial text-2xl text-[#82796C]/60 font-medium">
                        {pillar.number}
                      </span>
                    </div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#3D3024] mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#82796C] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E6DDCA]/70 flex items-center justify-between text-xs font-semibold text-[#76551C]">
                    <span>{pillar.cta}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
