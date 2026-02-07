import React from 'react'
import "./Cards.css"
import V from "./imeges/V.png"
import N from "./imeges/N.png"
import B from "./imeges/B.png"
import M from "./imeges/M.png"
const Cards = () => {
    return (
        <main>
            <section id='cards'>
                <div>
                    <h1 className='t-h1'>Currently Trending Games</h1>
                </div>
                <div className="container cards-cn">

                    <div className="card">
                        <img src={V} alt="" />
                        <h2>40 Followers</h2>
                    </div>
                    <div className="card">
                        <img src={B} alt="" />
                        <h2>40 Followers</h2>
                    </div>
                    <div className="card">
                        <img src={N} alt="" />
                        <h2>40 Followers</h2>
                    </div>
                    <div className="card">
                        <img src={M} alt="" />
                        <h2>40 Followers</h2>
                    </div>
                    
                    
                </div>
                <div>
                        <h1 className='t-1'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</h1>
                    </div>
            </section>
        </main>
    )
}

export default Cards
