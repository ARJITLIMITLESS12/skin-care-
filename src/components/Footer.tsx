import React from 'react';
import { ArrowUp, Sparkles } from 'lucide-react';
import type { GenderFocus } from '../types/skincare';

interface FooterProps {
  gender: GenderFocus;
}

const CURRENT_YEAR = new Date().getFullYear();

const FOOTER_LINKS = [
  { id: 'skin-quiz', label: 'Skin Quiz' },
  { id: 'routine-builder', label: 'Routine Builder' },
  { id: 'home-remedies', label: 'Home Remedies' },
  { id: 'ingredient-guide', label: 'Ingredient Guide' },
  { id: 'all-ages', label: 'All Ages' },
  { id: 'myths', label: 'Myths' },
];

export const Footer: React.FC<FooterProps> = ({ gender }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-white/80 backdrop-blur-sm border-t border-[#E6DDCA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#F4EEDD] border border-[#E6DDCA] flex items-center justify-center text-[#76551C]">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="font-editorial text-2xl font-semibold tracking-[0.14em] text-[#3D3024]">
                SKIN SENSE
              </span>
            </div>
            <p className="font-editorial italic text-lg text-[#76551C]">
              Your skin. Your routine. Your glow.
            </p>
            <p className="text-xs sm:text-sm text-[#82796C] leading-relaxed max-w-md">
              Thoughtful, accessible skincare education for women and men of every age. Currently displaying everyday examples tailored for{' '}
              <span className="font-semibold text-[#3D3024] capitalize">
                {gender}
              </span>
              .
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#76551C] mb-3">
              Explore Sections
            </h3>
            <ul className="grid grid-cols-2 gap-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="text-[#3D3024]/85 hover:text-[#76551C] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between gap-4">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FAF7F0] border border-[#E6DDCA] hover:border-[#76551C] text-xs font-semibold text-[#3D3024] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <p className="text-[11px] text-[#82796C] md:text-right leading-relaxed">
              Educational skincare guide only. Not medical advice or diagnosis. Patch test new formulas and consult a dermatologist for persistent skin concerns.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-[#3D3024] text-[#F4EEDD]/85 text-xs py-3.5 px-4 text-center">
        &copy; {CURRENT_YEAR} SKIN SENSE &bull; Gentle, balanced skincare education for every skin story.
      </div>
    </footer>
  );
};
