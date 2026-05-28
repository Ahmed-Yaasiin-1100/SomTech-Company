import React from 'react'
import image  from "./assets/project11.jpg"

function ClientVoice() {
  return (
    <>
    
    <div className="client-voice">
        <h3>Client Voices</h3>
        <p>Halkaan waxa ku xusan feedbackgii masuulyo aan horay ula shaqeynay</p>
        <div className="clients">
            <div className="all-clients">
                <h4>asc waxaan aad ugu farax sanahay in aa lashaqeeye somTech oo ay na dhaxmartay shaqo aana aad uga helay wada shaqeynta iyo degdegsimada </h4>
                <div className="side">
                <div className="image">
                    <img src={image} alt="" />
                     <h5>Eng Ahmed</h5>
                        <h6>Priemer Bank Founder</h6>
                </div>
                </div>
            </div>
                  <div className="all-clients">
                <h4>Waxa bogaadin in somTech ay tahay company aa u wax qabad fiican dhanka technology iyo business ahaan oo ay aad ugu wacan yihiin wada shaqeeyntooda</h4>
                <div className="side">
                <div className="image">
                    <img src={image} alt="" />
                    <h5>Eng Kaahiye</h5>
                        <h6>Jtech Seo</h6>
                </div>
                </div>
            </div>
                  <div className="all-clients">
                <h4>Hormuud ahaan waxa farxad inoo ah in wadashqeeyn nadhaxmartay somTech eena xalisay caqabado naheystay oo si daily aan ugu dhibaneyn</h4>
                <div className="side">
                <div className="image">
                    <img src={image} alt="" />
                     <h5>Eng Yuusif</h5>
                   
                        <h6>Hormuud Manager</h6>
                       
                    
                </div>
                </div>
            </div>

        </div>
    </div>
    
    </>
  )
}

export default ClientVoice