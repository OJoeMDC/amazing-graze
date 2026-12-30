import './inventory.css';

export default function Inventory() {
    return (
        <div className='inventory-container'>
            <div className='inventory-title'>
                <h1>What's in the shop</h1>
            </div>
            <div className='inventory-card-grid'>
                <p className='inventory-card'>Card</p>
                <p className='inventory-card'>Card</p>
                <p className='inventory-card'>Card</p>
                <p className='inventory-card'>Card</p>
                <p className='inventory-card'>Card</p>
                <p className='inventory-card'>Card</p>
            </div>
        </div>
    )
}