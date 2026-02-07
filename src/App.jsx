import React from 'react'
import "./App.css"
import Header from "./Comonets/Header/Header"
import Hero from "./Comonets/Hero/Hero"
import Cards from "./Comonets/Cards/Cards"
import About from "./Comonets/About/About"
import Blog from "./Comonets/Blog/Blog"
import Zet from "./Comonets/Zet/Zet"
import Put from "./Comonets/Put/Put"
import Foter from "./Comonets/Footer/Foter"
const App = () => {
  return (
    <>
      <div>
        <Header />
        <Hero />
        <Cards />
        <About />
        <Blog />
        <Zet />
        <Put/>
        <Foter/>
      </div>
    </>
  )
}

export default App
