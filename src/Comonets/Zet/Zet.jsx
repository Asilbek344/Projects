import React from 'react'
import "./Zet.css"
import G from "./imeges/G.png"
import H from "./imeges/H.png"
import K from "./imeges/K.png"
import L from "./imeges/L.png"
import W from "./imeges/W.png"
import X from "./imeges/X.png"
const Zet = () => {
   return (
      <main>
         <section id='Ved'>
            <h1 className='v-1'>Our Recent Projects</h1>
            <p className='v-2'>  Lorem Ipsum is simply dummy text of the printing and typesetting industry. </p>
            <div className="container ved-cn">
       <img src={K} alt="" />
       <img src={H} alt="" />
       <img src={L} alt="" />
       <img className='G' src={G} alt="" />
       <img src={X} alt="" />
       <img src={W} alt="" />
            </div>
         </section>
      </main>
   )
}

export default Zet
