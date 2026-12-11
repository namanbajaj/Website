import React from 'react';
import { useEffect, useState } from 'react'

import '../css/languages.css'

import { languages } from '../data/languages';
import { frontend } from '../data/frontend'
import { backend } from '../data/backend';
import { database } from '../data/database';
import { tools } from '../data/tools';
import { editors } from '../data/editors';
import { design } from '../data/design';

import { IoInformationCircleOutline } from 'react-icons/io5';
import { cloneDeep } from 'lodash';
import { useLongPress } from 'use-long-press';
import Footer from '../../../Shared/Footer/Footer';
import Header from '../../../Shared/Header/Header';


export default function Languages() {
  const [categories, setCategories] = useState([
    {
      id: 1,
      name: 'Programming Languages',
      key: 'languages',
      data: languages
    },
    {
      id: 2,
      name: 'Frontend Development',
      key: 'frontend',
      data: frontend
    },
    {
      id: 3,
      name: 'Backend Development',
      key: 'backend',
      data: backend
    },
    {
      id: 4,
      name: 'Database Technologies',
      key: 'database',
      data: database
    },
    {
      id: 5,
      name: 'Tools & Platforms',
      key: 'tools',
      data: tools
    },
    {
      id: 6,
      name: 'Editors/IDEs',
      key: 'editors',
      data: editors
    },
    {
      id: 7,
      name: 'Design & Creative',
      key: 'design',
      data: design
    },
  ])

  const [booleanState, setBooleanState] = useState({
    languages: false,
    frontend: false,
    backend: false,
    database: false,
    tools: false,
    design: false,
    editors: false
  });

  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  const setCardFlipped = (key: string, flipped: boolean) => {
    setFlippedCards((prev) => ({
      ...prev,
      [key]: flipped,
    }));
  };

  const toggleBoolean = (key: string) => {
    setBooleanState((prevState) => ({
      ...prevState,
      [key]: !prevState[key],
    }));
  };

  useEffect(() => {
    const lastNoteFetchTime = parseInt(localStorage.getItem("lastNoteFetchTime"))
    const lastNoteFetch = localStorage.getItem("lastNoteFetch")
    if (
      lastNoteFetchTime === null ||
      ((Date.now() - lastNoteFetchTime) / 86400000) >= 1 ||
      lastNoteFetch === null
    ) {
      var url = 'https://api.namanbajaj.com/fetchJSON?filename=languages_info.json'

      fetch(url)
        .then(response => response.json())
        .then(data => {
          if ('Error' in data) {
            console.log("Error with fetch: " + data["Error"])
          }
          else {
            localStorage.setItem("lastNoteFetchTime", Date.now().toString())
            localStorage.setItem("lastNoteFetch", JSON.stringify(data))

            const newCategories = cloneDeep(categories)

            newCategories.forEach(category => {
              category.data.forEach(tech => {
                if (tech.technology in data) {
                  tech.info = data[tech.technology]
                }
              });
            })

            setCategories(newCategories)
          }
        })
        .catch(err => console.log(err))
    }

    else {
      const data = JSON.parse(lastNoteFetch)

      const newCategories = cloneDeep(categories)

      newCategories.forEach(category => {
        category.data.forEach(tech => {
          if (tech.technology in data) {
            tech.info = data[tech.technology]
          }
        });
      })

      setCategories(newCategories)
    }
  }, []);


  const [notes, setNotes] = useState({
    languages: { name: '', notes: [''] },
    frontend: { name: '', notes: [''] },
    backend: { name: '', notes: [''] },
    database: { name: '', notes: [''] },
    tools: { name: '', notes: [''] },
    editors: { name: '', notes: [''] },
    design: { name: '', notes: [''] }
  });

  const setCategoryNotes = (key, value) => {
    setNotes(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handlers = useLongPress(() => {
    localStorage.setItem("lastNoteFetchTime", (Date.now() - 86400001).toString())
  },
    {
      threshold: 2000
    }
  )

  return (
    <>
      <Header />
      <section id='Languages'>
        <div className='section-header'>
          <h1 {...handlers()}>
            Languages and Technologies
          </h1>
        </div>
        <div className='tools-grid'>
          {
            categories.map((category) => {
              const notableItemsCount = category.data.filter(item => item.isNotable).length
              const totalItemsCount = category.data.length
              const isFlipped = !!flippedCards[category.key]
              return (
                <div className='surface-card tool-category' key={category.id}>
                  <div className={'tool-category-inner' + (isFlipped ? ' is-flipped' : '')}>
                    <div className='tool-category-front'>
                      <h2>{category.name}</h2>
                      <div className='tools-content'>
                        {
                          category.data.map(({ id, icon, technology, experience, isNotable, info }) => {
                            const isVisible = booleanState[category.key] || isNotable
                            return (isVisible) ? (
                              <article key={id}>
                                <div onClick={() => {
                                  if (info) {
                                    setCardFlipped(category.key, true)
                                    setCategoryNotes(category.key, { name: technology, notes: info })
                                  }
                                }}>
                                  <h3>
                                    {icon}&nbsp;{technology}
                                  </h3>
                                  <div className={'tool-experience-row' + (info ? ' clickable' : '')}>
                                    {info && <IoInformationCircleOutline />}
                                    <h5 className='text-light'>
                                      {info && "Learn more"}
                                    </h5>
                                    <h5 className='text-light'>
                                      {!info && experience}
                                    </h5>
                                  </div>
                                </div>
                              </article>
                            ) : null
                          })
                        }
                      </div>
                      {
                        notableItemsCount !== totalItemsCount && (
                          <a className='btn see-more-btn' onClick={() => toggleBoolean(category.key)}>
                            {booleanState[category.key] ? 'See Less' : 'See More'}
                          </a>
                        )}
                    </div>
                    <div className='tool-category-back'>
                      <h2>{notes[category.key].name}</h2>
                      <div className='tool-notes-grid'>
                        {
                          notes[category.key].notes?.map((note, index) => {
                            if (
                              index === notes[category.key].notes.length - 1 &&
                              note.includes('Experience:')
                            ) {
                              const monthYearExp = note.split(': ')[1]
                              const expDate = new Date(monthYearExp.split('-').reverse().join('-') + '-01').getTime()
                              note = 'Experience: ' + parseInt((((new Date()).getTime() - (expDate)) / 31556952000).toString()) + ' years'
                            }
                            return <div key={index}>
                              <h3>
                                {note}
                              </h3>
                            </div>
                          })
                        }
                      </div>
                      <a className='btn' onClick={() => setCardFlipped(category.key, false)}>
                        Go back
                      </a>
                    </div>
                  </div>
                </div>
              )
            })
          }
        </div>
      </section >
      <Footer />
    </>
  )
}