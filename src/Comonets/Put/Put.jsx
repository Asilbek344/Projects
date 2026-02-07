import React from 'react'
import "./Put.css"
const Put = () => {
    return (
        <main>
            <section id='put'>
                <h1 className='tex-p-1'>Then this is FOR YOU 💥</h1>
                <p className='tex-p-2'>🔥 Ultra clean version:
                    Looking for competitive gamers.
                    If you play to win, not to troll —
                    you’re welcome.
                    Drop your nick. Let’s play. 💥</p>
                <div className="container">
                    <div className='put-r'>
                        <div className='put-t'>
                            <h1>Stay in the loop</h1>
                            <p>Subscribe to receive the latest news and updates about TDA. <br />
                                We promise not to spam you! </p>
                        </div>
                        <input className='put-m' type="email" placeholder='Enter email address' /> <button className='btn-2'>Continue</button>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Put
