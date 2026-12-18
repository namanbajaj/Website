import React from 'react';
import 'animate.css';
import 'styles/portfolio.css';
import ProjectCard from './ProjectCard';
import { ProjectModel } from 'types/project';

interface ProjectGridProps {
  projects: ProjectModel[];
  disableImageModalOnMobile?: boolean;
}

export default function ProjectGrid({
  projects,
  disableImageModalOnMobile = true,
}: ProjectGridProps) {
  return (
    <div className="portfolio-grid">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          disableImageModalOnMobile={disableImageModalOnMobile}
        />
      ))}
    </div>
  );
}
