import React from 'react'
import Popup from 'reactjs-popup'
import ReactPlayer from 'react-player'
import 'animate.css';

import { data } from '../data/data'

import { SiGithub } from 'react-icons/si'
import { AiOutlineInfoCircle } from 'react-icons/ai'
import { RiVideoLine } from 'react-icons/ri'
import { Link } from 'react-router-dom';

const iconSize = 25;

const RUAll = () => {
  return (
    <div>
      <div className='portfolio-grid'>
        {
          data.map(({ id, image, icons, title, github, text, demo, links }) => {
            const demobutton = <a className="btn portfolio-btn"> <RiVideoLine size={iconSize} /> </a>;
            return (
              <article key={id} className='surface-card portfolio-item'>
                <div className="portfolio-item-image">
                  <Popup
                    trigger={<a href="#!"><img src={image} alt={title} /></a>}
                    modal
                    contentStyle={{ width: '30%', height: 'auto' }}
                    disabled={window.screen.width < 600}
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
                            <div className="popup-header"> {title} </div>
                            <div className="popup-body">
                              {<img src={image} alt={title} />}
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
                <div>
                  <h3 className='portfolio-title-group'>
                    <div>{title}</div>
                    {icons}
                  </h3>
                </div>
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
                            <div className="popup-header"> {title} </div>
                            <div className="popup-body">
                              <span>
                                {
                                  text.map((item) => {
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

                  {github != null ?
                    (
                      <a href={github} className='btn portfolio-btn' target='_blank'><SiGithub size={iconSize} /></a>
                    ) : null
                  }

                  {demo != null ? (
                    < Popup
                      trigger={demobutton}
                      modal
                    >
                      {
                        // @ts-ignore - issue with reactjs-popup library
                        close => (
                          <div className="popup-window-video animate__animated animate__zoomIn">
                            <div className="popup-content-video">
                              <div className='player-wrapper'>
                                <ReactPlayer
                                  src={demo}
                                  controls={true}
                                  width='100%'
                                  height='100%'>
                                </ReactPlayer>
                              </div>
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
                        )}
                    </Popup>
                  ) : null
                  }
                  {links != null ? (
                    links.map((link, index) => (
                      (link.value[0] === 'h' &&
                        <a
                          href={link.value} className='btn portfolio-link-btn' target='_blank'
                          key={index}
                        >
                          {link.icon}
                        </a>)
                      ||
                      (link.value[0] === '/' &&
                        <Link to={link.value} className='btn portfolio-link-btn' key={index}>
                          {link.icon}
                        </Link>
                      )
                    ))
                  ) : null
                  }
                </div>
              </article>
            )
          })
        }
      </div>
    </div>
  )
}

export default RUAll