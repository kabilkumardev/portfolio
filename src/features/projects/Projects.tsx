import { SectionHeading } from '../../components/ui/SectionHeading';
import { ProjectCard } from './components/ProjectCard';
import { PROJECTS_DATA } from './data/projectsData';

export function Projects() {
  return (
    <section id="projects" className="relative z-10 scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          code="04 // PROJECT_ARCHIVE"
          title="PROJECTS"
          subtitle="Production platforms spanning real-time network telemetry, fintech workflows, learning systems, and modular CMS architectures."
          accent="cyan"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS_DATA.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
