import React from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {
    return (
        <div>
            <header className="Header">
                <NavLink to="/" className="HeaderMasthead">Brett Osburn Music</NavLink>
                <span className="HeaderLinks">
                    <NavLink to="/about" className={({ isActive }) => ["HeaderLink", isActive ? "currentlyActiveRoute" : ""].join(" ")}>About</NavLink>
                    <NavLink to="/services" className={({ isActive }) => ["HeaderLink", isActive ? "currentlyActiveRoute" : ""].join(" ")}>Services</NavLink>
                    <NavLink to="/contact" className={({ isActive }) => ["HeaderLink", isActive ? "currentlyActiveRoute" : ""].join(" ")}>Contact</NavLink>
                </span>
            </header>
        </div>
    )
}

export default Header