import { useState, useEffect } from "react";
import "./RestaurantsMenu.css";
import { useParams } from "react-router-dom";
import { swiggy_menu_api } from "../utils/Constants";
import MenuItemCards from "./MenuItemCards"; 

export default function RestaurantsMenu() {
    const [resInfo, setResInfo] = useState(null);
    const { resId } = useParams();

    useEffect(() => {
        fetchResMenu();
    }, [resId]);

    const fetchResMenu = async () => {
        const data = await fetch(swiggy_menu_api + resId);
        const json = await data.json();
        setResInfo(json);
    };

    if (!resInfo) {
        return <h2>Loading...</h2>;
    }

    const restaurantInfo = resInfo?.data?.cards?.find(
        (card) => card?.card?.card?.info
    )?.card?.card?.info || {};

    const menuCards = resInfo?.data?.cards?.find((card) => card?.groupedCard)?.groupedCard?.cardGroupMap?.REGULAR?.cards || [];
    const itemCard = menuCards?.find((menu) => menu?.card?.card?.itemCards)?.card?.card?.itemCards || [];
    console.log(itemCard)

    return (
        <div className="menu">
            <div className="res-menu-header">
                <h1 className="res-name">{restaurantInfo.name || "Restaurant Name Not Found !!"}</h1>
                <h3>⭐{restaurantInfo.avgRating || "Rating Not Found"} ({restaurantInfo.totalRatingsString || "Total Ratings Not Found"})</h3>
                <h3 className="menu-cuisines">{restaurantInfo.cuisines?.join(",") || "Cuisines Not Found"}</h3>
                <h4>🌍 {restaurantInfo.locality}, {restaurantInfo.areaName}, {restaurantInfo.city}</h4>
            </div>

            {/* ✅ Render Menu Items from MenuItemCards Component */}
            <MenuItemCards itemCard={itemCard} />
        </div>
    );
}


