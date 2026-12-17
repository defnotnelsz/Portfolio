import React from 'react';
import { projects } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { motion } from 'framer-motion';

export const Projects: React.FC = () => {
  const featured = projects[0];
  const rest = projects.slice(1);

  return (
    <section id="projects" className="portfolio-section section-projects py-20 md:py-28 lg:py-36 border-t border-zinc-800">
      <div className="mb-10 md:mb-12">
        <div className="font-mono text-[10px] md:text-[11px] uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-2">
          SELECTED WORKS &middot; 03 FEATURED BUILDS
        </div>
        <h2 className="section-display text-4xl md:text-6xl font-bold tracking-tight">
          <span className="section-number">01</span> PROJECTS
        </h2>
      </div>
      
      <div className="space-y-8">
        {featured && (
          <motion.div
            key={featured.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <ProjectCard project={featured} variant="featured" index={0} />
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {rest.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i + 1) * 0.1 }}
              className="h-full"
            >
              <ProjectCard project={project} variant="standard" index={i + 1} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
