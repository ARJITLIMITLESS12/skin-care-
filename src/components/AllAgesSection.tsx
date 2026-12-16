import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Moon,
  ShieldAlert,
  Sun,
} from 'lucide-react';
import { AGE_STAGE_GUIDES } from '../data/agesData';
import type { AgeGroup, GenderFocus } from '../types/skincare';

interface AllAgesSectionProps {
  gender: GenderFocus;
  onApplyAgeToBuilder: (age: AgeGroup) => void;
}

export const AllAgesSection: React.FC<AllAgesSectionProps> = ({
  gender,
  onApplyAgeToBuilder,
}) => {
  const [selectedAge, setSelectedAge] = useState<AgeGroup>('26-35');
  const stage =
    AGE_STAGE_GUIDES.find((g) => g.id === selectedAge) || AGE_STAGE_GUIDES[0];

  return (
    <section id="all-ages" className="py-16 sm:py-24 bg-white/65 backdrop-blur-[2px] border-y border-[#E6DDCA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs uppercase tracking-[0.22em] text-[#76551C] font-semibold">
            Skincare For Every Chapter
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#3D3024] mt-2">
            Gentle guidance across all ages
          </h2>
          <p className="text-sm sm:text-base text-[#82796C] mt-3">
            Skin priorities shift naturally over a lifetime—from carefree sun habits in childhood to deep lipid nourishment later in life.
          </p>
        </div>

        {/* 7 Age Tabs */}
        <div
          role="tablist"
          aria-label="Age groups"
          className="flex flex-wrap justify-center gap-2 sm:gap-2.5 mb-8"
        >
          {AGE_STAGE_GUIDES.map((item) => {
            const active = item.id === selectedAge;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedAge(item.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#76551C] text-white shadow-sm'
                    : 'bg-[#FAF7F0] text-[#3D3024] border border-[#E6DDCA] hover:border-[#76551C]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Stage Detail Card */}
        <div
          key={stage.id}
          className="bg-[#FAF7F0] border border-[#E6DDCA] rounded-3xl p-6 sm:p-10 shadow-sm animate-fade-slide"
        >
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3.5 py-1 rounded-full bg-white border border-[#E6DDCA] text-xs font-semibold text-[#76551C]">
                  Age Stage: {stage.label}
                </span>
                <span className="text-xs text-[#82796C] font-medium">
                  Rule of thumb: {stage.keepItSimpleRule}
                </span>
              </div>

              <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#3D3024]">
                {stage.headline}
              </h3>

              <p className="text-sm sm:text-base text-[#3D3024]/90 leading-relaxed">
                {stage.summary}
              </p>

              <div className="space-y-2.5 pt-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#76551C]">
                  Core Priorities
                </p>
                <ul className="space-y-2.5">
                  {stage.priorities.map((p, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#3D3024]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#76551C] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Gender example context */}
              <div className="p-4 rounded-2xl bg-white border border-[#E6DDCA] text-xs sm:text-sm text-[#3D3024]">
                <span className="font-semibold text-[#76551C] capitalize">
                  {gender} everyday note:{' '}
                </span>
                {gender === 'women' ? stage.womenExample : stage.menExample}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-white border border-[#E6DDCA]">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#76551C] mb-1.5">
                    <Sun className="w-4 h-4" aria-hidden="true" />
                    <span>Morning Focus</span>
                  </div>
                  <p className="text-sm text-[#3D3024]/90 leading-relaxed">
                    {stage.morningFocus}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#E6DDCA]">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#76551C] mb-1.5">
                    <Moon className="w-4 h-4" aria-hidden="true" />
                    <span>Evening Focus</span>
                  </div>
                  <p className="text-sm text-[#3D3024]/90 leading-relaxed">
                    {stage.eveningFocus}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#F4EEDD] border border-[#E6DDCA]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#3D3024] mb-1">
                    <ShieldAlert className="w-4 h-4 text-[#76551C]" aria-hidden="true" />
                    <span>What to Keep Simple or Avoid</span>
                  </div>
                  <p className="text-xs text-[#82796C] leading-relaxed">
                    {stage.avoidNotes}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onApplyAgeToBuilder(stage.id)}
                className="w-full py-3.5 px-6 rounded-full bg-[#76551C] hover:bg-[#5C4114] text-white text-xs sm:text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Build a {stage.label} Routine</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
