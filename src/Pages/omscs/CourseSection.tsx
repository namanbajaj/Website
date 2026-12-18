import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'styles/portfolio.css';
import { CourseModel } from 'types/omscs';
import CourseProjectCard from './CourseProjectCard';

const SWIPER_BREAKPOINTS = {
  1600: { slidesPerView: 4.5 },
  1024: { slidesPerView: 3.5 },
  600: { slidesPerView: 2.5 },
};

interface CourseSectionProps {
  course: CourseModel;
}

export default function CourseSection({ course }: CourseSectionProps) {
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const maskClass = `carousel-wrapper ${isBeginning ? 'is-start' : ''} ${isEnd ? 'is-end' : ''}`;

  return (
    <section className="omscs-class">
      <div className="section-header omscs-class-header">
        <h1>{course.className}</h1>
      </div>
      <div className="section-header omscs-sub-header">
        <h3>Languages, Techs, &amp; Tools</h3>
      </div>
      <div className="omscs-languages">
        {course.techs.map((item) => (
          <div className="omscs-tech-item" key={item.tech}>
            <div className="omscs-tech-icon">{item.icon}</div>
            <div>{item.tech}</div>
          </div>
        ))}
      </div>
      <br />
      <div className="section-header omscs-sub-header">
        <h3>Projects/Classwork</h3>
      </div>
      <div className={'omscs-portfolio-container ' + maskClass}>
        <Swiper
          spaceBetween={50}
          slidesPerView={1.5}
          breakpoints={SWIPER_BREAKPOINTS}
          onReachBeginning={() => setIsBeginning(true)}
          onReachEnd={() => setIsEnd(true)}
          onFromEdge={() => {
            setIsBeginning(false);
            setIsEnd(false);
          }}
        >
          {course.projects.map((project) => (
            <SwiperSlide key={project.title}>
              <CourseProjectCard project={project} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <br />
      <br />
    </section>
  );
}
