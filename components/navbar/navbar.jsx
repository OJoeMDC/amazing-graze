import './navbar.css';
import { useState } from 'react';

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    return (
    <nav>
        <div className='navbar-container'>
            <div className='navbar-link-list'>
                <p className='navbar-link'>Cookies</p>
                <p className='navbar-link'>Graze Boxes</p>
                <p className='navbar-link'>Catering</p>
            </div>

            <div className='navbar-logo-container'>
                <div className='navbar-title'>
                    <h2 className='navbar-logo'>Amazing Graze Logo</h2>
                </div>
                <div className='logo-desc-container highlight-text'>
                    <p className='logo-desc'>Cookies & Charcuterie</p>
                    <p className='logo-desc'>Ponca City</p>
                </div>
            </div>

            <div className='navbar-cta-container'>
                <p className='navbar-link'>Visit</p>
                <p className='btn call navbar-link'>Call (555) 555-5555</p>
            </div>
        </div>

        <div className="mobile-navbar">
                <div className='navbar-logo-container'>
                <div className='navbar-title'>
                    <h2 className='navbar-logo'>Amazing Graze Logo</h2>
                </div>
                <div className='logo-desc-container highlight-text'>
                    <p className='logo-desc'>Cookies & Charcuterie</p>
                    <p className='logo-desc'>Ponca City</p>
                </div>
            </div>

                <button
                    className="hamburger"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? "✕" : "☰"}
                </button>
            </div>

            {menuOpen && (
                <div className="mobile-menu">
                    <p className='btn'>Visit</p>
                    <p className='btn'>Call Us</p>
                </div>
            )}
    </nav>
    )
}