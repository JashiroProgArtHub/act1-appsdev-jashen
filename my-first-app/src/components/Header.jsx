import React from 'react';
import '../styles/Header.css'

function Header() {
    return(
        <header className="header">
            <div className="left">
                <button>Home</button>
                <button>Skills</button>
            </div>
            <div className="center">
                <h2 className='logo'>JASHIRO PROGARTHUB.</h2>
            </div>
            <div className="right">
                <button>Contact</button>
            </div>
        </header>
    ) 
}

export default Header;