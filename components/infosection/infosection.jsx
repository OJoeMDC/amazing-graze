import './infosection.css';

export default function Infosection() {
    const cateringTags = [
        "14 cookie flavors", "Standard or large sizes", "Cookie Cakes", "Stackable wedding cakes", "Cupcakes", "Grazing tables"
    ]
    return(
        <div className='info-section-container'>
            <div className='catering-card'>
                <div className='info-card-header'>
                    <p className='info-card-tag'>Catering & Celebrations</p>
                    <h1 className='info-card-title'>Sweet tables for your big day</h1>
                </div>
                <div className='catering-card-content'>
                    <p className='catering-card-text'>Grazing boxes, boards, and tables, plus celebration sweets for weddings and events. The shop closes on weekends for catering events.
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
                    <div className='visit-info'><p>Address</p><p>1904 Jane St Ponca City, OK 74601</p></div>
                    <div className='visit-info'><p>Hours</p><p>Mon - Fri 11am - 6pm</p></div>
                    <div className='visit-info'><p>Weekends</p><p>Closed for catering events</p></div>
                </div>
            </div>
        </div>
    )
}