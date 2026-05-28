import React from 'react'
// import heroimage from './assets/hero1.jpg'
import heroimage from './assets/last.jpg'

function HeroSection() {
  return (
      <>
        <div className="hero-section">
            <div className="content">
                <h5>FUTURE OF TECHNOLOGY</h5>
                <h2>We Build Modern <span>Digital Solution </span></h2>
                <p>Waxaan dhisnaa websites apps iyo systems casri ah oo ganacsigaaga kor u qaada</p>
                <button>Get Started</button>
                <button className='btn'>Contact Us</button>
            </div>
            <div className="image">
                <img src={heroimage} alt="" />
            </div>
        </div>

      </>
  )
}

export default HeroSection