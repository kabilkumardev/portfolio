import { SectionHeading } from '../../components/ui/SectionHeading';
import { AchievementCard } from './components/AchievementCard';
import { ACHIEVEMENTS_DATA } from './data/achievementsData';

export function Achievements() {
  return (
    <section id="achievements" className="relative z-10 scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          code="06 // ACHIEVEMENTS_LOG"
          title="ACHIEVEMENTS"
          subtitle="Measurable engineering impact across automation, UI architecture, performance optimization, API integration, and mentorship."
          accent="cyan"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS_DATA.map((item, idx) => (
            <AchievementCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
