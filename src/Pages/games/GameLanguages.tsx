import React from 'react';
import { gameLanguagesData } from './gameLanguagesData';

export default function GameLanguages() {
  return (
    <section id="Languages">
      <div className="section-header">
        <h1>Languages and Technologies</h1>
      </div>
      <div className="games-languages">
        <div className="surface-card games-tech-grid">
          {gameLanguagesData.map(({ id, icon, technology }) => (
            <div key={id} className="games-tech-item">
              <h3 className="games-tech-label">{icon}</h3>
              <h3 className="games-tech-label">{technology}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
