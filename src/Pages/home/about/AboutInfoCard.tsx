import React, { ReactElement } from 'react';
import ScrollAnimation from 'react-animate-on-scroll';
import { AboutCardModel } from './aboutData';

function renderHtmlItem(item: string): ReactElement {
  return <div dangerouslySetInnerHTML={{ __html: item }} />;
}

interface AboutInfoCardProps {
  card: AboutCardModel;
}

export default function AboutInfoCard({ card }: AboutInfoCardProps) {
  const showBulletPrefix = window.screen.width <= 1024 && card.info.length !== 1;

  return (
    <ScrollAnimation
      animateIn="animate__animated animate__fadeInLeft"
      duration={1}
      animateOnce={true}
    >
      <div className="surface-card about-card">
        <h2>{card.title}</h2>
        <div className="about-card-content">
          <h3 className="about-card-logo">{card.logo}</h3>
          <h5 className="text-light about-card-text">
            {card.info.map((item, index) => (
              <div className="about-line-item" key={index}>
                {showBulletPrefix && (typeof item === 'string' ? '- ' : '*')}
                {typeof item === 'string' && item.includes('<') && item.includes('</')
                  ? renderHtmlItem(item)
                  : item}
              </div>
            ))}
          </h5>
        </div>
      </div>
    </ScrollAnimation>
  );
}
