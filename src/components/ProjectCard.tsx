import React from 'react';
import { Link } from 'react-router-dom';
import Popup from 'reactjs-popup';
import ReactPlayer from 'react-player';
import { SiGithub } from 'react-icons/si';
import { AiOutlineInfoCircle } from 'react-icons/ai';
import { RiVideoLine } from 'react-icons/ri';
import PopupModal from './PopupModal';
import { ProjectModel } from 'types/project';

const ICON_SIZE = 25;

interface ProjectCardProps {
  project: ProjectModel;
  disableImageModalOnMobile?: boolean;
}

export default function ProjectCard({
  project,
  disableImageModalOnMobile = true,
}: ProjectCardProps) {
  const { image, icons, title, github, text, demo, links } = project;

  return (
    <article className="surface-card portfolio-item">
      <div className="portfolio-item-image">
        <PopupModal
          trigger={
            <a href="#!">
              <img src={image} alt={title} />
            </a>
          }
          title={title}
          contentStyle={{ width: '30%', height: 'auto' }}
          disabled={disableImageModalOnMobile && window.screen.width < 600}
        >
          <img src={image} alt={title} />
        </PopupModal>
      </div>

      <div>
        <h3 className="portfolio-title-group">
          <div>{title}</div>
          {icons}
        </h3>
      </div>

      <div className="portfolio-item-cta">
        <PopupModal
          trigger={
            <a className="btn portfolio-btn">
              <AiOutlineInfoCircle size={ICON_SIZE} />
            </a>
          }
          title={title}
        >
          <span>
            {text.map((item, index) => (
              <div key={index}>{'- ' + item}</div>
            ))}
          </span>
        </PopupModal>

        {github && (
          <a
            href={github}
            className="btn portfolio-btn"
            target="_blank"
            rel="noreferrer"
          >
            <SiGithub size={ICON_SIZE} />
          </a>
        )}

        {demo && (
          <Popup
            trigger={
              <a className="btn portfolio-btn">
                <RiVideoLine size={ICON_SIZE} />
              </a>
            }
            modal
          >
            {
              // @ts-ignore - issue with reactjs-popup library types
              (close: () => void) => (
                <div className="popup-window-video animate__animated animate__zoomIn">
                  <div className="popup-content-video">
                    <div className="player-wrapper">
                      <ReactPlayer
                        src={demo}
                        controls={true}
                        width="100%"
                        height="100%"
                      />
                    </div>
                  </div>
                  <div className="popup-actions">
                    <a className="btn" onClick={close}>
                      Close
                    </a>
                  </div>
                </div>
              )
            }
          </Popup>
        )}

        {links?.map((link, index) => {
          if (link.value.startsWith('h')) {
            return (
              <a
                href={link.value}
                className="btn portfolio-link-btn"
                target="_blank"
                rel="noreferrer"
                key={index}
              >
                {link.icon}
              </a>
            );
          }
          if (link.value.startsWith('/')) {
            return (
              <Link
                to={link.value}
                className="btn portfolio-link-btn"
                key={index}
              >
                {link.icon}
              </Link>
            );
          }
          return null;
        })}
      </div>
    </article>
  );
}
