import './infosection.css';

export default function Infosection() {
    const cateringTags = [
        "14 cookie flavors", "Standard or large sizes", "Cookie Cakes", "Stackable wedding cakes", "Example5", "Example 6"
    ]
    return(
        <div className='info-section-container'>
            <div className='catering-card'>
                <div className='info-card-header'>
                    <p className='info-card-tag'>Catering & Celebrations</p>
                    <h1 className='info-card-title'>Sweet tables for your big day</h1>
                </div>
                <div className='catering-card-content'>
                    <p className='catering-card-text'>Grazing boxes, boards, lorem ipsum, and celebration sweets for weddings. Here's some more text to fill
                        in the spaces in the card box so we can see the wrapping of the text box.
                    </p>
                    <div className='pill-container'>
                        {cateringTags.map((tag) => <p className='catering-tag pill'>{tag}</p>)}
                    </div>

                </div>
                <p></p>
            </div>

            <div className='visit-card'>
                <div className='info-card-header'>
                    <p className='info-card-tag'>Visit the shop</p>
                    <h1 className='info-card-title'>Come say hi</h1>
                </div>
                <div className='visit-info-cards'>
                    <div className='visit-info'><p>Address</p><p>555 Southwestern Drive</p></div>
                    <div className='visit-info'><p>Hours</p><p>Mon - Fri</p></div>
                    <div className='visit-info'><p>Weekends</p><p>Closed for catering events</p></div>
                </div>
            </div>
        </div>
    )
}