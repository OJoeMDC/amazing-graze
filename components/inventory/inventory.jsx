import './inventory.css';

export default function Inventory() {
    const inventoryList = [
        {image: "cookies.jpg", catergory: "Weekly", title: "Giant Cookies", desc: "Six giant cookie flavors in the shop, rotating every week."},
        {image: "cupcakes.jpg", catergory: "Bakery", title: "Cupcakes, Brownies & Mini Bundts", desc: "A rotating lineup of baked goods alongside the cookies."},
        {image: "soft-serve.jpg", catergory: "Weekly", title: "Soft-Serve Ice Cream", desc: "Two soft-serve flavors, changing weekly."},
        {image: "graze-box.jpg", catergory: "Made to Order", title: "Graze Boxes", desc: "Several sizes, filled your way with fruit, veg, nuts, crackers, and honey sticks, plus a weekly sandwich and dip."},
        {image: "charcuterie-board.jpg", catergory: "Events", title: "Boards & Grazing Tables", desc: "Artfully arranged charcuterie boards and grazing tables for gatherings of any size."},
        {image: "gifts.jpg", catergory: "Local", title: "Local Gifts", desc: "Candles, Swig Life cups, cards, plates, and napkins."}
        ]
    return (
        <div className='inventory-container'>
            <div className='inventory-title'>
                <h1>What's in the shop</h1>
            </div>
            <div className='inventory-card-grid'>
                {inventoryList.map((item) => 
                    <div className='inventory-card'>
                            <div className='inventory-card-photo-container'>
                                <img className='inventory-card-photo' src={item.image}></img>
                            </div>
                            <div className='inventory-card-details-container'>
                                <p className='small-pill inventory-tag'>{item.catergory}</p>
                                <h2 className='inventory-card-title'>{item.title}</h2>
                                <p className='inventory-card-text'>{item.desc}</p>
                            </div>
                    </div>
                )}
            </div>
           
            </div>
    )
}