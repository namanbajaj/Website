import React from 'react';
import 'animate.css';
import PageLayout from 'components/PageLayout';
import ProjectGrid from 'components/ProjectGrid';
import GameLanguages from './GameLanguages';
import { gameProjectsData } from './gameProjectsData';
import './GamesPage.css';

export default function GamesPage() {
  return (
    <PageLayout>
      <section id="games">
        <GameLanguages />
        <div className="games-gap" />
        <div>
          <div className="section-header">
            <h1>Games</h1>
          </div>
          <ProjectGrid projects={gameProjectsData} disableImageModalOnMobile={false} />
        </div>
      </section>
    </PageLayout>
  );
}
