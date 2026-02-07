import React from 'react'
import "./Header.css"
const Header = () => {
  return (
    <header>
<div className="container header-cn">
     <h1 className='logo'>LOGO</h1>
     <ul>
        <li>
            <a href="">Home</a>
        </li>
        <li>
            <a href="">About us</a>
        </li>
        <li>
            <a href="">Portfolio</a>
        </li>
        <li>
            <a href="">News</a>
        </li>
        <button className='btn'>Contact us</button>
     </ul>
</div>

    </header>
  )
}

export default Header
