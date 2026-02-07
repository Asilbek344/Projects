import React from 'react'
import "./About.css"
import Cl from "./imges/Cl.png"
const About = () => {
    return (
        <main>
            <section id='About'>
                <div className="container ">
                    <h1 className='A-1'>Pro Gamer</h1>
                    <p className='A-2'>Lorem Ipsum is simply dummy text of the printing and typesetting <br /> industry. Lorem Ipsum has been the industry's standard dummy text <br /> ever since the 1500s,</p>
                    <div cl>
                        <img src={Cl} alt="" />
                    </div>
                </div>
            </section>
        </main>
    )
}

export default About
