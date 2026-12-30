import './hero_card.css';

export default function Herocard() {
    return (
        <div className='hero-card-container'>
            <div className='hero-contents'>
                <div className='pill pink'><p className='hero-floater-text'>Ponca City</p></div>
                <div className='hero-header-container'>
                    <h1 className='hero-header'>Bright little treats, <span className='highlight-text highlight-hero'>beautifully</span> arranged.</h1>
                </div>

                <div className='hero-description'>
                    <p>Homemade cookies, rotating baked goods, and soft-serve in shop. Plus made-to-order boxes and charcuterie boards
                        for any gathering.
                    </p>
                </div>

                <div className='hero-footer'>
                    <div className='hero-footer-buttons'>
                        <p className='btn call'>Call (580) 747 - 2666</p>
                        <p className='btn pink'>Plan catering</p>
                    </div>

                    <div className='hero-footer-details'>
                        <p className='pill footer-detail'>5.0 on Google · 7 Reviews</p>
                        <p className='pill footer-detail'>Mon - Fri 11am - 6pm</p>
                        <p className='pill footer-detail'>1904 Jane St</p>
                    </div>
                </div>
            </div>

            <div className='hero-photo-container'>
                <img className='hero-photo' src='amazing-graze-hero.avif'></img>
            </div>
        </div>
    )
}