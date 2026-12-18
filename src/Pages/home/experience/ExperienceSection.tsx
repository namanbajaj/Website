import React from 'react';
import ScrollAnimation from 'react-animate-on-scroll';
import { experienceData } from './experienceData';
import ExperienceCard from './ExperienceCard';
import './ExperienceSection.css';

export default function ExperienceSection() {
  return (
    <section id="Experience">
      <ScrollAnimation
        animateIn="animate__animated animate__fadeInLeft"
        duration={1.5}
        animateOnce={true}
      >
        <div className="section-header">
          <h1>Work Experience</h1>
        </div>
      </ScrollAnimation>

      <div className="experience-grid">
        {experienceData.map((item, index) => (
          <ExperienceCard key={item.id} item={item} delay={(index + 1) * 100} />
        ))}
      </div>
    </section>
  );
}
