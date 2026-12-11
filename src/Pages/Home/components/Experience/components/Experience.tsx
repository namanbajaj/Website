import React, { useState } from 'react'

import '../css/experience.css'

import Popup from 'reactjs-popup'
import ScrollAnimation from 'react-animate-on-scroll';

import Icons from '../../../../../Shared/Icons/Icons';

import { data } from '../data/data'
import { FaArrowAltCircleDown } from 'react-icons/fa';
import { ExperienceCardItem } from '../model/ExperienceModels';

const iconSize = 150;

function CloseButton({ close }) {
  return (<div>
    <a
      className="btn"
      onClick={() => close()}
    >
      Close
    </a>
  </div>
  )
}

function getExperienceItem(item: ExperienceCardItem, duration: Number, setCount: React.Dispatch<React.SetStateAction<number>>, count: number, interval: NodeJS.Timeout) {
  return (
    <ScrollAnimation animateIn="animate__animated animate__fadeIn" duration={1} delay={duration} animateOnce={true}>
      <article className="surface-card experience-item" key={item.id}>
        <h2 className='card-title'>{item.title}</h2>
        <h3 className='card-icon'>
          <Icons name={item.icon} size={iconSize} />
        </h3>
        <div className='experience-footer'>
          <div className='experience-info'>
            <h3>{item.subtitle}</h3>
            <p>{item.date}</p>
          </div>
          {(item.description != null) && (
            <Popup
              trigger={<a className="btn experience-btn"> Responsibilities </a>}
              modal
              onOpen={() => {
                document.body.classList.add('no-scroll');
                setCount(0);
                document.getElementById('experience-prev-btn')?.classList.add('btn-disabled');

                document.getElementById('experience-scroll-arrow').style.display = 'block';
                interval = setInterval(() => {
                  const el = document.getElementById('experience-popup-content');
                  if (el && el.scrollHeight > el.clientHeight) {
                    const delta = 5;
                    if (Math.abs((el.scrollTop + el.clientHeight) - el.scrollHeight) < delta) {
                      document.getElementById('experience-scroll-arrow').style.display = 'none';
                    }
                    else {
                      document.getElementById('experience-scroll-arrow').style.display = 'block';
                    }
                  }
                  else if (el) {
                    document.getElementById('experience-scroll-arrow').style.display = 'none';
                  }
                }, 100);
              }}
              onClose={() => {
                document.body.classList.remove('no-scroll');
                clearInterval(interval);
              }}
            >
              {
                // @ts-ignore - issue with reactjs-popup library
                ((close) => (
                  <div>
                    <div className='popup-backdrop' onClick={() => close()} />
                    <div className="popup-window animate__animated animate__zoomIn">
                      <div className="popup-header"> {item.title} </div>

                      {
                        <div className="popup-body" id="experience-popup-content">
                          {
                            item.do_multi_page ?
                              item.description.props.children.toReversed()[count] :
                              item.description
                          }
                          <div id='experience-scroll-arrow'>
                            <FaArrowAltCircleDown size={25} />
                          </div>
                        </div>
                      }

                      {
                        item.do_multi_page ? <div className='popup-actions experience-popup-nav'>
                          <a className='btn' id='experience-prev-btn' onClick={() => {
                            document.getElementById('experience-next-btn')?.classList.remove('btn-disabled');
                            if (count - 1 === 0) {
                              document.getElementById('experience-prev-btn')?.classList.add('btn-disabled');
                            }
                            if (count !== 0) {
                              setCount(count - 1)
                            }
                          }}>
                            Newer
                          </a>

                          <CloseButton close={close} />

                          <a className='btn' id='experience-next-btn' onClick={() => {
                            document.getElementById('experience-prev-btn')?.classList.remove('btn-disabled');
                            if (count + 1 === item.description.props.children.length - 1) {
                              document.getElementById('experience-next-btn')?.classList.add('btn-disabled');
                            }
                            if (count !== item.description.props.children.length - 1) {
                              setCount(count + 1)
                            }
                          }}>Older</a>
                        </div> :
                          <div className="popup-actions">
                            <CloseButton close={close} />
                          </div>
                      }
                    </div>
                  </div>
                ))
              }
            </Popup>
          )}
        </div>
      </article>
    </ScrollAnimation>
  )
}

export default function Experience() {
  var duration = 0;
  const [count, setCount] = useState(0);

  var interval: NodeJS.Timeout = null;

  return (
    <section id='Experience'>
      <ScrollAnimation animateIn="animate__animated animate__fadeInLeft" duration={1.5} animateOnce={true}>
        <div className="section-header">
          <h1>
            Work Experience
          </h1>
        </div>
      </ScrollAnimation>

      <div className="experience-grid">
        {data.map((item) => {
          duration += 100
          return getExperienceItem(item, duration, setCount, count, interval);
        })}
      </div>
    </section>
  )
}
