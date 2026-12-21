import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { Filter } from 'lucide-react';
import type { Project } from '@/types/project';
import { projects } from '@/data/projects';
import { ProjectCard } from '@components/ui/ProjectCard';
import { Button } from '@components/ui/Button';
import { Modal } from '@components/ui/Modal';

export function PortfolioGrid() {
  const { t } = useTranslation();
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projectsToShow = projects.filter((p) => (p.archived !== true));

  const pinnedProjects = projectsToShow.filter((p) => (p.pinned && p.archived !== true));
  const otherProjects = projectsToShow.filter((p) => (!p.pinned && p.archived !== true));

  const displayedProjects = showAll ? projectsToShow : pinnedProjects;

  return (
    <section id="portfolio" className="py-24 bg-(--bg)">
      <div className="container mx-auto px-4">
        <div className="section-shell px-6 py-10 md:px-10 md:py-12">
        {/* Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="section-heading mb-4">
              {t('sections.titles.games')}
            </h2>
            <p className="section-copy">
              {t('sections.portfolio.description')}
            </p>
          </div>
          
          <Button
            variant={showAll ? 'outline' : 'primary'}
            onClick={() => setShowAll(!showAll)}
            className="md:self-end"
          >
            <Filter className="mr-2 h-4 w-4" />
            {showAll ? t('sections.portfolio.show-pinned') : t('sections.portfolio.show-all')}
          </Button>
        </div>

        {/* Grid */}
        <LayoutGroup>
          <motion.div 
            layout
            className="portfolio-grid"
          >
            <AnimatePresence mode="popLayout">
              {displayedProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProjectCard
                    project={project}
                    onClick={(p) => setSelectedProject(p)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        {!showAll && otherProjects.length > 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-12 text-center"
          >
            <Button variant="ghost" onClick={() => setShowAll(true)}>
              {t('sections.portfolio.explore-all-games')}
            </Button>
          </motion.div>
        )}
        </div>
      </div>

      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
    </section>
  );
}
