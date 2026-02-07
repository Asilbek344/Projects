import React from 'react'
import "./Hero.css"
import Ic from "./imeges/Ic.png"
const Hero = () => {
    return (
        <main>
            <section id='Hero'>
                <div className="container hero-cn">
                    <div className='hero-l'>
                        <div className='tex-1'>
                            <h2>Proved By prodesigner</h2>
                            <h1>Work that we produce for our clients</h1>
                            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard.</p>
                            <button className='btn-1'>Get more details</button>
                        </div>
                    </div>
                    <div className='hero-cm'>
                        <img src={Ic} alt="" />
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Hero
