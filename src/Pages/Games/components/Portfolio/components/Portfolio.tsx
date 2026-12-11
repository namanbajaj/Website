import React from 'react'
import { Link } from 'react-router-dom';

import '../../../../../Shared/styles/portfolio.css'

import { data } from '../data/data';
import { SiGithub } from 'react-icons/si'
import { AiOutlineInfoCircle } from 'react-icons/ai'
import Popup from 'reactjs-popup'

const iconSize = 25;

const Portfolio = () => {
  return (
    <div>
      <div className='section-header'>
        <h1>Games</h1>
      </div>

      <div className='portfolio-grid'>
        {
          data.map(({ id, image, icons, title, github, text, links }) => {
            return (
              <article key={id} className='surface-card portfolio-item'>
                <div className="portfolio-item-image">
                  <Popup
                    trigger={<a href="#!"><img src={image} alt={title} /></a>}
                    modal
                    contentStyle={{ width: '30%', height: 'auto' }}
                  >
                    {
                      // @ts-ignore - issue with reactjs-popup library
                      close => (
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
                      )}
                  </Popup>

                  {github != null ?
                    (
                      <a href={github} className='btn portfolio-btn' target='_blank'><SiGithub size={iconSize} /></a>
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

export default Portfolio