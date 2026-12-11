import React, { useState } from 'react'
import '../css/certifications.css'
import ScrollAnimation from 'react-animate-on-scroll';

import { data } from '../data/data'
import { FaFilter } from 'react-icons/fa6';

const Certifications = () => {
  const [filter, setFilter] = useState('certifications');
  const [isPopupVisible, setIsPopupVisible] = useState(false);

  const handleFilterChange = (newFilter: string) => {
    setFilter(newFilter);
  };

  const handlePopupVisible = () => {
    setIsPopupVisible((prevState) => {
      const newState = !prevState;
      if (newState) {
        document.body.classList.add('no-scroll');
      } else {
        document.body.classList.remove('no-scroll');
      }

      return newState;
    });
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLInputElement>) => {
    if ((e.target as HTMLElement).classList.contains('popup-backdrop')) {
      setIsPopupVisible(false);
      document.body.classList.remove('no-scroll');
    }
  };

  const filteredProjects = data.filter((project) => {
    if (filter === 'all') return true;
    if (filter === 'certifications') return project.type === 'certification';
    if (filter === 'coursework') return project.type === 'coursework';
  });

  const FilterButtonsObject = ({ className }: { className: string }) => {
    return (
      <div className={className}>
        <button onClick={() => handleFilterChange('all')} className={filter === 'all' ? 'btn' : 'btn btn-inactive'}>
          All
        </button>
        <button onClick={() => handleFilterChange('certifications')} className={filter === 'certifications' ? 'btn' : 'btn btn-inactive'}>
          Certifications
        </button>
        <button onClick={() => handleFilterChange('coursework')} className={filter === 'coursework' ? 'btn' : 'btn btn-inactive'}>
          Coursework
        </button>
        <button className='btn filter-close-btn' onClick={() => {
          setIsPopupVisible(false);
          document.body.classList.remove('no-scroll');
        }}>
          X
        </button>
        <div className='filter-divider' style={{ visibility: 'hidden' }}></div>
      </div>
    )
  }

  const FilterPopup = () => {
    return (
      <div className='popup-backdrop' onClick={handleOverlayClick}>
        <div className='filter-popup'>
          <FilterButtonsObject className='filter-popup-buttons' />
        </div>
      </div>
    )
  }

  return (
    <section id='Certifications'>
      <ScrollAnimation animateIn="animate__animated animate__fadeInLeft" duration={1.5} animateOnce={true}>
        <div className="section-header">
          <h1>
            Certifications & Coursework
          </h1>
        </div>
      </ScrollAnimation>

      <ScrollAnimation animateIn="animate__animated animate__fadeInLeft" duration={1.5} animateOnce={true}>
        <FilterButtonsObject className='filter-buttons' />
      </ScrollAnimation>

      <a className='filter-toggle-btn btn' onClick={() => handlePopupVisible()}><FaFilter /></a>
      {isPopupVisible && (
        <FilterPopup />
      )}

      <ScrollAnimation animateIn="animate__animated animate__fadeInLeft" duration={1.5} animateOnce={true}>
        <div className="certifications-grid">
          {
            filteredProjects.map(({ id, title, company, date, link }) => {
              return (
                <div className="surface-card certification-item" key={id}>
                  <h2 className='card-title'>{title}</h2>
                  <h3 className='card-icon'>{company}</h3>
                  <div className='certification-footer'>
                    <h5 className='certification-date'>{date}</h5>
                    <a className='btn certification-btn' href={link} target="_blank" rel="noreferrer">View Certificate</a>
                  </div>
                </div>
              )
            })
          }
        </div>
      </ScrollAnimation>
    </section >
  )
}

export default Certifications