import React, { useState } from 'react';
import ScrollAnimation from 'react-animate-on-scroll';
import { FaFilter } from 'react-icons/fa6';
import { certificationsData } from './certificationsData';
import CertificationCard from './CertificationCard';
import {
  CertificationFilter,
  CertificationFilterButtons,
  CertificationFilterPopup,
} from './CertificationFilters';
import './CertificationsSection.css';

export default function CertificationsSection() {
  const [filter, setFilter] = useState<CertificationFilter>('certifications');
  const [isPopupVisible, setIsPopupVisible] = useState(false);

  const openPopup = () => {
    setIsPopupVisible(true);
    document.body.classList.add('no-scroll');
  };

  const closePopup = () => {
    setIsPopupVisible(false);
    document.body.classList.remove('no-scroll');
  };

  const togglePopup = () => {
    if (isPopupVisible) {
      closePopup();
    } else {
      openPopup();
    }
  };

  const filteredItems = certificationsData.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'certifications') return item.type === 'certification';
    return item.type === 'coursework';
  });

  return (
    <section id="Certifications">
      <ScrollAnimation
        animateIn="animate__animated animate__fadeInLeft"
        duration={1.5}
        animateOnce={true}
      >
        <div className="section-header">
          <h1>Certifications &amp; Coursework</h1>
        </div>
      </ScrollAnimation>

      <ScrollAnimation
        animateIn="animate__animated animate__fadeInLeft"
        duration={1.5}
        animateOnce={true}
      >
        <CertificationFilterButtons
          activeFilter={filter}
          onSelect={setFilter}
          onClosePopup={closePopup}
          className="filter-buttons"
        />
      </ScrollAnimation>

      <a className="filter-toggle-btn btn" onClick={togglePopup}>
        <FaFilter />
      </a>

      {isPopupVisible && (
        <CertificationFilterPopup
          activeFilter={filter}
          onSelect={setFilter}
          onClose={closePopup}
        />
      )}

      <ScrollAnimation
        animateIn="animate__animated animate__fadeInLeft"
        duration={1.5}
        animateOnce={true}
      >
        <div className="certifications-grid">
          {filteredItems.map((cert) => (
            <CertificationCard key={cert.id} certification={cert} />
          ))}
        </div>
      </ScrollAnimation>
    </section>
  );
}
