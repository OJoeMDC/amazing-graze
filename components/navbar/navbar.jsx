import './navbar.css';

export default function Navbar() {
    return (
        <div className='navbar-container'>
            <div className='navbar-link-list'>
                <p className='navbar-link'>Cookies</p>
                <p className='navbar-link'>Graze Boxes</p>
                <p className='navbar-link'>Catering</p>
            </div>
            <div className='navbar-logo-container'>
                <h2 className='navbar-logo'>Amazing Graze Logo</h2>
                <div className='logo-desc-container'>
                    <p className='logo-desc'>Cookies & Charcuterie</p>
                    <p>Ponca City</p>
                </div>
            </div>
            <div className='navbar-cta-container'>
                <p classNaame='navbar-link'>Visit</p>
                <p className='navbar-call'>Call 555-555-5555</p>
            </div>
        </div>
    )
}