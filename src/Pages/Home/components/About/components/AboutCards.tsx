import React, { ReactElement } from 'react'

import { cards_data } from '../data/CardsData'
import { cd_data } from '../data/CurrentDevData'
import { gi_data } from '../data/GenInfoData'

import ScrollAnimation from 'react-animate-on-scroll'

function parseTagAndReturnHTML(item: string): ReactElement {
  return <div dangerouslySetInnerHTML={{ __html: item }}></div>
}

export default function AboutCards() {
  return (
    <div className='about-overview'>
      <ScrollAnimation animateIn="animate__animated animate__fadeInRight" duration={1} animateOnce={true}>
        <div className='about-geninfo'>
          <div>
            <h5>
              {gi_data.map((data, index) =>
              (
                <div key={index}>
                  {data}
                  <br /> <br />
                </div>
              )
              )}
            </h5>
          </div>

          <div>
            <h1 className='about-working-on'>
              Current Development:
            </h1>
            <ul className='about-working-on-list'>
              {cd_data.map((data) => {
                return (
                  <li className='about-main-list-item' key={data.key}>
                    <h2>{data.main_bullet}</h2>
                    <ul className='about-working-on-list'>
                      {data.sub_bullets && data.sub_bullets.map((item, index) => (
                        <li key={index}>
                          <h2>
                            {item}
                          </h2>
                        </li>
                      ))}
                    </ul>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </ScrollAnimation >

      <div className='about-info-cards'>
        {cards_data.map((card) => {
          return (
            <ScrollAnimation animateIn="animate__animated animate__fadeInLeft" duration={1} animateOnce={true}>
              <div className='surface-card about-card' key={card.key}>
                <h2>{card.title}</h2>
                <div className='about-card-content'>
                  <h3 className='about-card-logo'>
                    {card.logo}
                  </h3>

                  <h5 className='text-light about-card-text'>
                    {card.info.map((item, index) => (
                      <div className='about-line-item' key={index}>
                        {window.screen.width <= 1024 && card.info.length !== 1 && ((typeof (item) === "string" && '- ') || ('*'))}{
                          typeof (item) === "string" && item.includes('<') && item.includes('</') ? parseTagAndReturnHTML(item) : item
                        }
                      </div>
                    )
                    )}
                  </h5>
                </div>
              </div>
            </ScrollAnimation>
          )
        })}
      </div>
    </div>
  )
}
