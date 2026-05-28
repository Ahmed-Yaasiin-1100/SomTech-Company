import React from 'react'

function Contact() {
  return (
    <>
        <div className="contact">
            <h3>Contact Us</h3>
            <div className="all-contact">
                <div className="contact-page">
                    <h2>Ready To Lunch <span>Your Next Project</span></h2>
                    <p>just Nala soo xariir si aan project u wada bilaabmo oo aan ganacsiga kor ugu qaadno ana xalino caqabadaha </p>
                    <h4>SomTech@gmail.com</h4>
                    <h4>Somalia, Mogadisho, Taleex</h4>
                </div>
                <div className="contact-inputs">
                    <label htmlFor="">Name</label>
                    <input type="text" name="" id="" placeholder='Ahmed'/>
                    <label htmlFor="">Email</label>
                    <input type="text" placeholder='SomTech@gmail.com' />
                    <label htmlFor="">Project Details</label>
                    <textarea name="" id="" placeholder='School Manegment System'></textarea>
                    <button >Start Your Project</button>
                </div>
            </div>
        </div>
    
    </>
  )
}

export default Contact