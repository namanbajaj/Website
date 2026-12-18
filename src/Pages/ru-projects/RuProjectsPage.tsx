import React from 'react';
import PageLayout from 'components/PageLayout';
import ProjectGrid from 'components/ProjectGrid';
import { ruProjectsData } from './ruProjectsData';

export default function RuProjectsPage() {
  return (
    <PageLayout>
      <section id="portfolio">
        <div className="section-header">
          <h1>Projects I did at Rutgers as part of classwork</h1>
        </div>
        <ProjectGrid projects={ruProjectsData} />
      </section>
    </PageLayout>
  );
}
