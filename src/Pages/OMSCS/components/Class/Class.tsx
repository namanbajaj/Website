import React, { ReactElement, useState } from "react";

import "../../../../Shared/styles/portfolio.css";
import Popup from "reactjs-popup";
import { AiOutlineInfoCircle } from "react-icons/ai";

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

interface TechModel {
  tech: string,
  icon: ReactElement
}

interface ProjectModel {
  title: string,
  image: string,
  text: string[]
}

interface ClassModel {
  className: string,
  url: string,
  techs: TechModel[],
  projects: ProjectModel[]
};

const iconSize = 25;

const swiper_breakpoints = {
  1600: {
    slidesPerView: 4.5
  },
  1024: {
    slidesPerView: 3.5
  },
  600: {
    slidesPerView: 2.5
  }
};

export default function Class(props: ClassModel) {
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const maskClass = `carousel-wrapper 
    ${isBeginning ? 'is-start' : ''} 
    ${isEnd ? 'is-end' : ''}`;

  return (
    <section className="omscs-class">
      <>
        <div className="section-header omscs-class-header"><h1>{props.className}</h1></div>
        <div className="omscs-class-link">
          <a className="btn" href={props.url} target="_blank">Class Link</a>
        </div>
        <br />
        <br />
        <div className="section-header omscs-sub-header"><h3>Languages, Techs, & Tools</h3></div>
        <div className="omscs-languages">
          {
            props.techs.map((item) => {
              return (
                <div className="omscs-tech-item">
                  <div className="omscs-tech-icon">
                    {item.icon}
                  </div>
                  <div>
                    {item.tech}
                  </div>
                </div>
              )
            })
          }
        </div>
        <br />
        <div className="section-header omscs-sub-header"><h3>Projects/Classwork</h3></div>
        <div className={"omscs-portfolio-container " + maskClass}>
          <Swiper
            spaceBetween={50}
            slidesPerView={1.5}
            breakpoints={swiper_breakpoints}
            onReachBeginning={() => setIsBeginning(true)}
            onReachEnd={() => setIsEnd(true)}
            onFromEdge={() => {
              setIsBeginning(false);
              setIsEnd(false);
            }}
          >
            {props.projects.map((item) => {
              return (
                <SwiperSlide>
                  <article className='omscs-portfolio-item'>
                    <div className="omscs-portfolio-image">
                      <img src={item.image} alt={item.title} />
                    </div>
                    <div className="omscs-portfolio-body">
                      <h3 className='portfolio-title-group'>
                        <div>{item.title}</div>
                      </h3>

                      <div className="portfolio-item-cta">
                        <Popup
                          trigger={<a className="btn portfolio-btn"> <AiOutlineInfoCircle size={iconSize} /> </a>}
                          modal
                        >
                          {
                            // @ts-ignore - issue with reactjs-popup library
                            close => (
                              <div>
                                <div className='popup-backdrop' onClick={
                                  () => {
                                    close()
                                  }
                                }></div>
                                <div className="popup-window animate__animated animate__zoomIn">
                                  <div className="popup-header"> {item.title} </div>
                                  <div className="popup-body">
                                    <span>
                                      {
                                        item.text.map((item) => {
                                          return (
                                            <div>
                                              {"- " + item}
                                            </div>
                                          )
                                        })
                                      }
                                    </span>
                                  </div>
                                  <div className="popup-actions">
                                    <a
                                      className="btn"
                                      onClick={() => {
                                        close();
                                      }}
                                    >
                                      Close
                                    </a>
                                  </div>
                                </div>
                              </div>
                            )}
                        </Popup>
                      </div>

                    </div>
                  </article>
                </SwiperSlide>)
            })}
          </Swiper>
        </div>
        <br /><br />
      </>
    </section>
  );
}