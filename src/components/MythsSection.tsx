import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Lightbulb,
} from 'lucide-react';
import { SKINCARE_MYTHS } from '../data/mythsData';

export const MythsSection: React.FC = () => {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({
    'oily-moisturizer': true,
    'sunscreen-summer': true,
  });

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allExpanded = SKINCARE_MYTHS.every((m) => revealedIds[m.id]);

  const toggleAll = () => {
    if (allExpanded) {
      setRevealedIds({});
    } else {
      const next: Record<string, boolean> = {};
      SKINCARE_MYTHS.forEach((m) => {
        next[m.id] = true;
      });
      setRevealedIds(next);
    }
  };

  return (
    <section id="myths" className="py-16 sm:py-24 bg-[#F4EEDD]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#76551C] font-semibold">
              Evidence Over Viral Myths
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#3D3024] mt-2">
              Skincare myths vs. facts
            </h2>
            <p className="text-sm sm:text-base text-[#82796C] mt-3">
              Tap any card below to reveal the science-grounded truth and a practical daily takeaway.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-white border border-[#E6DDCA] hover:border-[#76551C] text-xs font-semibold text-[#3D3024] transition-colors cursor-pointer"
          >
            {allExpanded ? 'Collapse All Cards' : 'Reveal All Facts'}
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {SKINCARE_MYTHS.map((item) => {
            const isOpen = Boolean(revealedIds[item.id]);
            return (
              <article
                key={item.id}
                className="editorial-card p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#82796C]">
                      {item.category}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F4EEDD] border border-[#E6DDCA] text-[11px] font-semibold text-[#76551C]">
                      <HelpCircle className="w-3 h-3" aria-hidden="true" />
                      <span>{item.verdict}</span>
                    </span>
                  </div>

                  <h3 className="font-editorial text-2xl font-semibold text-[#3D3024] leading-snug">
                    &ldquo;{item.myth}&rdquo;
                  </h3>

                  {isOpen && (
                    <div className="mt-4 pt-4 border-t border-[#E6DDCA] space-y-3.5 animate-fade-slide">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 text-[#76551C] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-[#76551C]">
                            Fact
                          </span>
                          <p className="text-sm font-medium text-[#3D3024] mt-0.5">
                            {item.fact}
                          </p>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-[#FAF7F0] border border-[#E6DDCA] text-xs sm:text-sm text-[#82796C] leading-relaxed">
                        <span className="font-semibold text-[#3D3024] block mb-1">
                          Scientific Explanation
                        </span>
                        {item.scientificExplanation}
                      </div>

                      <div className="flex items-start gap-2 text-xs sm:text-sm text-[#3D3024]">
                        <Lightbulb
                          className="w-4 h-4 text-[#76551C] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p>
                          <strong className="text-[#76551C]">Practical takeaway:</strong>{' '}
                          {item.practicalTakeaway}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => toggleReveal(item.id)}
                  aria-expanded={isOpen}
                  className="mt-5 pt-3 border-t border-[#E6DDCA]/70 w-full flex items-center justify-between text-xs font-semibold text-[#76551C] hover:text-[#5C4114] cursor-pointer"
                >
                  <span>
                    {isOpen ? 'Hide explanation' : 'Reveal fact & explanation'}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
