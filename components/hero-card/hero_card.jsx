import './hero_card.css';

export default function Herocard() {
    return (
        <div className='hero-card-container'>
            <div className='hero-contents'>
                <div className='hero-header-container'>
                    <h1 className='hero-header'>Bright little treats, beautifully arragned.</h1>
                </div>

                <div className='hero-description'>
                    <p>Lorem ipsum Lorem ipsum</p>
                </div>

                <div className='hero-footer'>
                    <div className='hero-footer-buttons'>
                        <p>Call</p>
                        <p>Plan catering</p>
                    </div>

                    <div className='hero-footer-details'>
                        <p>Rating on Google</p>
                        <p>Hours we are open</p>
                        <p>Street Address</p>
                    </div>
                </div>
            </div>

            <div className='hero-photo-container'>
                <img className='hero-photo' src='amazing-graze-hero.avif'></img>
            </div>
        </div>
    )
}