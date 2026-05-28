import React from 'react'
import project3 from './assets/project3.jpg'
import project7 from './assets/project7.jpg'
import project8 from './assets/project8.jpg'
import project9 from './assets/project9.jpg'
import project11 from './assets/project11.jpg'
import project12 from './assets/project12.jpg'


function SelectProjects() {
  return (
    <>

    <div className="select-projects">
        <h3>Select Projects</h3>
        <p>Halkaan waxa ku xisan waxa aan horay u qanbane oo hadda si daily loo isticamaalo oona online saaran</p>
        <div className="all-projects">
        <div className="projects">
            <div className="image">
                <img src={project9} alt="" />

            </div>
            <h4>Website Order Foods</h4>
            <p>Waa Web Application Oo laga dalbado Cuntada Oona casri ah ui ux casi ah leh</p>
            <button>View</button>
        </div>
         <div className="projects">
            <div className="image">
                <img src={project7} alt="" />

            </div>
            <h4>Book Manegment System</h4>
            <p>Waa Libarary Book Casri ah ona lajaan qaadi kara dunida casriga ah</p>
            <button>View</button>
        </div>
         <div className="projects">
            <div className="image">
                <img src={project3} alt="" />

            </div>
            <h4>School Manegment System</h4>
            <p>Waa System School Casri ah aan dhisne mid ka mid ah Schooladka ugu weyn Somalia</p>
            <button>View</button>
        </div>
          <div className="projects">
            <div className="image">
                <img src={project8} alt="" />

            </div>
            <h4>Website Fruits</h4>
             <p>Waa Website casri kaas oo laga iibiyo Fruits kala duwan lehna ui ux aad loo qurxiye</p>
                <button>View</button>
        </div>
          <div className="projects">
            <div className="image">
                <img src={project11} alt="" />

            </div>
            <h4>Real State Application</h4>
            <p>Mobile Application Lagu Ibiyo Real state lehna waxa walbo lehna modern design</p>
            <button>View</button>
        </div>
          <div className="projects">
            <div className="image">
                <img src={project12} alt="" />

            </div>
            <h4>Quran Application</h4>
            <p>Waa Application Laga baro quraanka lagana aqristo quraan iyo ducooyinka iyo xadiisadka</p>
            <button>View</button>
        </div>
        </div>
    </div>
    </>
  )
}

export default SelectProjects