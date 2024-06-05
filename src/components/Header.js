import React from 'react'
import {Link} from 'react-router-dom'

const Header = () => {
    return (
        <div>
            <header className="Header">
                <Link to="/" className="HeaderMasthead">Brett Osburn Music</Link>
                <span className="HeaderLinks">
                    <Link to="/about" className="HeaderLink">About</Link>
                    <Link to="/services" className="HeaderLink">Services</Link>
                    <Link to="/contact" className="HeaderLink">Contact</Link>
                </span>
            </header>
        </div>
    )
}

export default Header