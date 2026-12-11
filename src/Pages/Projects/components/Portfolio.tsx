import React from 'react'
import '../../../Shared/styles/portfolio.css'

import 'animate.css';

import All from './All'
import Header from '../../../Shared/Header/Header';
import Footer from '../../../Shared/Footer/Footer';

const Portfolio = () => {
  return (
    <>
      <Header />
      <section id='portfolio'>
        <div className='section-header'>
          <h1>Personal Projects</h1>
        </div>

        <All />
      </section >

      <Footer />
    </>

  )
}

export default Portfolio
