import { useEffect, useState } from 'react';
import { AmbientBackground } from './components/AmbientBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SkinQuizSection } from './components/SkinQuizSection';
import { RoutineBuilderSection } from './components/RoutineBuilderSection';
import { HomeRemediesSection } from './components/HomeRemediesSection';
import { IngredientGuideSection } from './components/IngredientGuideSection';
import { AllAgesSection } from './components/AllAgesSection';
import { MythsSection } from './components/MythsSection';
import { Footer } from './components/Footer';
import type { AgeGroup, GenderFocus, SkinType } from './types/skincare';
import { loadGenderPreference, saveGenderPreference } from './utils/storage';

const SECTION_IDS = [
  'skin-quiz',
  'routine-builder',
  'home-remedies',
  'ingredient-guide',
  'all-ages',
  'myths',
];

export function App() {
  const [gender, setGender] = useState<GenderFocus>(() => loadGenderPreference());
  const [activeSection, setActiveSection] = useState<string>('');
  const [syncedSkinType, setSyncedSkinType] = useState<{
    value: SkinType;
    seq: number;
  } | null>(null);
  const [syncedAgeGroup, setSyncedAgeGroup] = useState<{
    value: AgeGroup;
    seq: number;
  } | null>(null);

  const handleGenderChange = (nextGender: GenderFocus) => {
    setGender(nextGender);
    saveGenderPreference(nextGender);
  };

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    ) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleApplySkinTypeToBuilder = (skinType: SkinType) => {
    setSyncedSkinType((prev) => ({ value: skinType, seq: (prev?.seq ?? 0) + 1 }));
    const el = document.getElementById('routine-builder');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleApplyAgeToBuilder = (ageGroup: AgeGroup) => {
    setSyncedAgeGroup((prev) => ({ value: ageGroup, seq: (prev?.seq ?? 0) + 1 }));
    const el = document.getElementById('routine-builder');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative min-h-screen flex flex-col text-[#3D3024]">
      <AmbientBackground />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#76551C] focus:text-white focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar
          gender={gender}
          onGenderChange={handleGenderChange}
          activeSection={activeSection}
        />

        <main id="main-content" className="flex-1">
          <HeroSection gender={gender} />

          <SkinQuizSection
            gender={gender}
            onApplySkinTypeToBuilder={handleApplySkinTypeToBuilder}
          />

          <RoutineBuilderSection
            gender={gender}
            syncedSkinType={syncedSkinType}
            syncedAgeGroup={syncedAgeGroup}
          />

          <HomeRemediesSection />

          <IngredientGuideSection />

          <AllAgesSection
            gender={gender}
            onApplyAgeToBuilder={handleApplyAgeToBuilder}
          />

          <MythsSection />
        </main>

        <Footer gender={gender} />
      </div>
    </div>
  );
}

export default App;
