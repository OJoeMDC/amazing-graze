import './inventory.css';

export default function Inventory() {
    return (
        <div className='inventory-container'>
            <div className='inventory-title'>
                <h1>What's in the shop</h1>
            </div>
            <div className='inventory-card-grid'>
                <div className='inventory-card'>
                    <div className='inventory-card-photo-container'>
                        <img className='inventory-card-photo' src='cookies.jpg'></img>
                    </div>
                    <div className='inventory-card-details-container'>
                        <p className='small-pill inventory-tag'>Weekly</p>
                        <h2 className='inventory-card-title'>Giant cookies</h2>
                        <p className='inventory-card-text'>Lorem ipsum</p>
                    </div>
                </div>

                <div className='inventory-card'>
                    <div className='inventory-card-photo-container'>
                        <img className='inventory-card-photo' src='cookies.jpg'></img>
                    </div>
                    <div className='inventory-card-details-container'>
                        <p className='small-pill inventory-tag'>Weekly</p>
                        <h2 className='inventory-card-title'>Giant cookies</h2>
                        <p className='inventory-card-text'>Lorem ipsum</p>
                    </div>
                </div>

                <div className='inventory-card'>
                    <div className='inventory-card-photo-container'>
                        <img className='inventory-card-photo' src='cookies.jpg'></img>
                    </div>
                    <div className='inventory-card-details-container'>
                        <p className='small-pill inventory-tag'>Weekly</p>
                        <h2 className='inventory-card-title'>Giant cookies</h2>
                        <p className='inventory-card-text'>Lorem ipsum</p>
                    </div>
                </div>

                <div className='inventory-card'>
                    <div className='inventory-card-photo-container'>
                        <img className='inventory-card-photo' src='cookies.jpg'></img>
                    </div>
                    <div className='inventory-card-details-container'>
                        <p className='small-pill inventory-tag'>Weekly</p>
                        <h2 className='inventory-card-title'>Giant cookies</h2>
                        <p className='inventory-card-text'>Lorem ipsum</p>
                    </div>
                </div>

                <div className='inventory-card'>
                    <div className='inventory-card-photo-container'>
                        <img className='inventory-card-photo' src='cookies.jpg'></img>
                    </div>
                    <div className='inventory-card-details-container'>
                        <p className='small-pill inventory-tag'>Weekly</p>
                        <h2 className='inventory-card-title'>Giant cookies</h2>
                        <p className='inventory-card-text'>Lorem ipsum</p>
                    </div>
                </div>

                <div className='inventory-card'>
                    <div className='inventory-card-photo-container'>
                        <img className='inventory-card-photo' src='cookies.jpg'></img>
                    </div>
                    <div className='inventory-card-details-container'>
                        <p className='small-pill inventory-tag'>Weekly</p>
                        <h2 className='inventory-card-title'>Boards & grazing tables</h2>
                        <p className='inventory-card-text'>Lorem ipsum</p>
                    </div>
                </div>
            </div>
        </div>
    )
}