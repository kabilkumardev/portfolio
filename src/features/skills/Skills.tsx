import { useMemo, useState } from 'react';
import { SectionHeading } from '../../components/ui/SectionHeading';
import type { SkillCategoryId } from '../../types/portfolio';
import { SkillCategoryCard } from './components/SkillCategoryCard';
import { SKILL_CATEGORIES, SKILL_FILTER_TABS } from './data/skillsData';

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryId>('all');

  const visibleCategories = useMemo(() => {
    if (selectedCategory === 'all') return SKILL_CATEGORIES;
    return SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="skills" className="relative z-10 scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          code="05 // SKILL_MATRIX"
          title="SKILLS"
          subtitle="Categorized technical stack across frontend, backend, UI systems, AI-assisted workflows, and developer tooling."
          accent="magenta"
        />

        {/* Category filter bar */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {SKILL_FILTER_TABS.map((tab) => {
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(tab.id)}
                className={`font-mono-code cursor-pointer rounded-lg border px-3.5 py-2 text-xs tracking-wide transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-200 shadow-[0_0_16px_rgba(0,240,255,0.2)]'
                    : 'border-white/15 bg-white/5 text-slate-300 hover:border-cyan-400/35 hover:text-cyan-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => (
            <SkillCategoryCard key={category.id} category={category} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
