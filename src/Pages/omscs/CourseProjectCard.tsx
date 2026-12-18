import React from 'react';
import { AiOutlineInfoCircle } from 'react-icons/ai';
import PopupModal from 'components/PopupModal';
import { CourseProjectModel } from 'types/omscs';

const ICON_SIZE = 25;

interface CourseProjectCardProps {
  project: CourseProjectModel;
}

export default function CourseProjectCard({ project }: CourseProjectCardProps) {
  return (
    <article className="omscs-portfolio-item">
      <div className="omscs-portfolio-image">
        <img src={project.image} alt={project.title} />
      </div>
      <div className="omscs-portfolio-body">
        <h3 className="portfolio-title-group">
          <div>{project.title}</div>
        </h3>

        <div className="portfolio-item-cta">
          <PopupModal
            trigger={
              <a className="btn portfolio-btn">
                <AiOutlineInfoCircle size={ICON_SIZE} />
              </a>
            }
            title={project.title}
          >
            <span>
              {project.text.map((line, index) => (
                <div key={index}>{'- ' + line}</div>
              ))}
            </span>
          </PopupModal>
        </div>
      </div>
    </article>
  );
}
