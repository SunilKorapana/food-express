import "./MenuItemCards.css"; 

export default function MenuItemCards({ itemCard }) {
    return (
        <div className="menu-items">
            {itemCard.length > 0 ? (
                itemCard.map((item, index) => {
                    let description = item?.card?.info?.description || "No description available.";

                    if (description.includes("(")) {
                        description = description.split("(")[0].trim();
                    }

                    return (
                        <div key={item?.card?.info?.id} className="menu-item-container">
                            <div className="menu-item-card">
                                <div className="menu-item-text">
                                    <h3 className="menu-title">{item?.card?.info?.name}</h3>
                                    <p className="menu-price">💰 Price: ₹{item?.card?.info?.price / 100 || "N/A"}</p>
                                    <p className="menu-rating">⭐ {item?.card?.info?.ratings?.aggregatedRating?.rating || "No Rating"}</p>
                                    <p className="menu-des">{description}</p>
                                </div>
                                <div>
                                    <img className="menu-item-image"
                                        src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/${item?.card?.info?.imageId}`} 
                                        alt={item?.card?.info?.name} 
                                    />
                                </div>
                            </div>

                            {/* ✅ Add an HR line after every card except the last one */}
                            {index !== itemCard.length - 1 && <hr className="menu-divider" />}
                        </div>
                    );
                })
            ) : (
                <p>No menu items found.</p>
            )}
        </div>
    );
}
