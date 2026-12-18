import React from 'react';
import ScrollAnimation from 'react-animate-on-scroll';
import { aboutCardsData, bioParagraphs, currentDevelopmentItems } from './aboutData';
import AboutInfoCard from './AboutInfoCard';
import './AboutSection.css';

export default function AboutSection() {
  return (
    <section id="about">
      <ScrollAnimation
        animateIn="animate__animated animate__fadeInLeft"
        duration={1.5}
        animateOnce={true}
      >
        <div className="section-header">
          <h1>About Me</h1>
        </div>
      </ScrollAnimation>

      <div className="about-overview">
        <ScrollAnimation
          animateIn="animate__animated animate__fadeInRight"
          duration={1}
          animateOnce={true}
        >
          <div className="about-geninfo">
            <div>
              <h5>
                {bioParagraphs.map((paragraph, index) => (
                  <div key={index}>
                    {paragraph}
                    <br />
                    <br />
                  </div>
                ))}
              </h5>
            </div>

            <div>
              <h1 className="about-working-on">Current Development:</h1>
              <ul className="about-working-on-list">
                {currentDevelopmentItems.map((item) => (
                  <li className="about-main-list-item" key={item.key}>
                    <h2>{item.mainBullet}</h2>
                    {item.subBullets && (
                      <ul className="about-working-on-list">
                        {item.subBullets.map((sub, index) => (
                          <li key={index}>
                            <h2>{sub}</h2>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollAnimation>

        <div className="about-info-cards">
          {aboutCardsData.map((card) => (
            <AboutInfoCard key={card.key} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
