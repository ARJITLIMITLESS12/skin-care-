import React, { useState } from 'react';
import { Menu, X, Sparkles, Info } from 'lucide-react';
import type { GenderFocus } from '../types/skincare';

interface NavbarProps {
  gender: GenderFocus;
  onGenderChange: (gender: GenderFocus) => void;
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'skin-quiz', label: 'Skin Quiz' },
  { id: 'routine-builder', label: 'Routine Builder' },
  { id: 'home-remedies', label: 'Home Remedies' },
  { id: 'ingredient-guide', label: 'Ingredient Guide' },
  { id: 'all-ages', label: 'All Ages' },
  { id: 'myths', label: 'Myths' },
];

export const Navbar: React.FC<NavbarProps> = ({
  gender,
  onGenderChange,
  activeSection,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showGenderNote, setShowGenderNote] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Thin Top Announcement Bar */}
      <div className="bg-[#3D3024] text-[#F4EEDD] text-[11px] sm:text-xs tracking-[0.22em] uppercase py-2 px-4 text-center font-medium">
        Your skin &bull; Your routine &bull; Your glow
      </div>

      {/* Main Navigation */}
      <nav
        aria-label="Primary navigation"
        className="bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#E6DDCA]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setMobileOpen(false);
            }}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <span className="w-9 h-9 rounded-full bg-[#F4EEDD] border border-[#E6DDCA] flex items-center justify-center text-[#76551C] group-hover:border-[#76551C] transition-colors">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="flex flex-col">
              <span className="font-editorial text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#3D3024] leading-none">
                SKIN SENSE
              </span>
              <span className="text-[10px] tracking-[0.16em] uppercase text-[#82796C] mt-0.5 hidden sm:block">
                Editorial Skin Studio
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`relative py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#76551C]'
                      : 'text-[#3D3024]/85 hover:text-[#76551C]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#76551C] rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Desktop Gender Selection + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <div className="hidden sm:flex items-center gap-1.5 relative">
              <div
                role="group"
                aria-label="Personalize everyday examples by preference"
                className="inline-flex items-center bg-[#F4EEDD] border border-[#E6DDCA] rounded-full p-1"
              >
                {(['women', 'men'] as GenderFocus[]).map((option) => {
                  const selected = gender === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => onGenderChange(option)}
                      aria-pressed={selected}
                      className={`px-3.5 py-1 rounded-full text-xs font-semibold capitalize transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#76551C] text-white shadow-sm'
                          : 'text-[#3D3024] hover:text-[#76551C]'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setShowGenderNote((prev) => !prev)}
                aria-label="How gender selection personalizes examples"
                aria-expanded={showGenderNote}
                className="p-1.5 rounded-full text-[#82796C] hover:text-[#76551C] hover:bg-[#F4EEDD] transition-colors cursor-pointer"
              >
                <Info className="w-4 h-4" />
              </button>

              {showGenderNote && (
                <div className="absolute right-0 top-12 w-72 bg-white border border-[#E6DDCA] rounded-2xl p-4 shadow-xl text-xs text-[#3D3024] z-50">
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <span className="font-semibold text-[#76551C]">
                      Personalizes Examples Only
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowGenderNote(false)}
                      aria-label="Close note"
                      className="text-[#82796C] hover:text-[#3D3024] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-[#82796C] leading-relaxed">
                    Skin type is never determined by gender. Switching between{' '}
                    <strong className="text-[#3D3024]">Women</strong> and{' '}
                    <strong className="text-[#3D3024]">Men</strong> tailors
                    everyday context such as makeup removal or post-shave care.
                  </p>
                </div>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 rounded-xl border border-[#E6DDCA] bg-white text-[#3D3024] hover:border-[#76551C] hover:text-[#76551C] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#FAF7F0] border-t border-[#E6DDCA] px-4 py-5 space-y-4 animate-fade-slide">
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className={`px-3.5 py-2.5 rounded-xl text-sm font-medium border transition-colors ${
                      isActive
                        ? 'bg-[#76551C] text-white border-[#76551C]'
                        : 'bg-white text-[#3D3024] border-[#E6DDCA] hover:border-[#76551C]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>

            <div className="pt-2 border-t border-[#E6DDCA] flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#82796C]">
                  Example Context
                </span>
                <div className="inline-flex items-center bg-[#F4EEDD] border border-[#E6DDCA] rounded-full p-1">
                  {(['women', 'men'] as GenderFocus[]).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => onGenderChange(option)}
                      aria-pressed={gender === option}
                      className={`px-3.5 py-1 rounded-full text-xs font-semibold capitalize transition-all cursor-pointer ${
                        gender === option
                          ? 'bg-[#76551C] text-white'
                          : 'text-[#3D3024]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-xs text-[#82796C]">
                Tailors practical examples (such as makeup removal or post-shave hydration) without assuming gender determines skin type.
              </p>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
