import React from 'react';
import PageLayout from 'components/PageLayout';
import ProjectGrid from 'components/ProjectGrid';
import { projectsData } from './projectsData';

export default function ProjectsPage() {
  return (
    <PageLayout>
      <section id="portfolio">
        <div className="section-header">
          <h1>Personal Projects</h1>
        </div>
        <ProjectGrid projects={projectsData} />
      </section>
    </PageLayout>
  );
}
