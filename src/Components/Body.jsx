

import "./Body.css";
import Resturantcard from "./ResturantCard";
import { useState, useEffect } from "react";
import Shimmer from "./shimmer";
import { swiggy_url } from "../utils/Constants";
import { Link } from "react-router-dom";

export default function Body() {
    const [restaurants, setRestaurants] = useState([]);  
    const [filteredRestaurants, setFilteredRestaurants] = useState([]);
    const [searchRes, setSearchRes] = useState("");

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const data = await fetch(swiggy_url);
            const json = await data.json();

            const restaurantList = json?.data?.cards
                ?.map((card) => card?.card?.card?.gridElements?.infoWithStyle?.restaurants)
                .flat()
                .filter((item) => item !== undefined) || [];

            setRestaurants(restaurantList);
            setFilteredRestaurants(restaurantList); 
        } catch(error) {
            console.error("Failed to fetch restaurants:", error);
        }
    };

    const filterTopRated = () => {
        const filteredList = restaurants.filter(item => item.info.avgRating > 4.4);
        setFilteredRestaurants(filteredList); 
    };

    const handleSearch = () => {
        if (searchRes.trim() === "") {
            setFilteredRestaurants(restaurants);
            return;
        }
        const filteredList = restaurants.filter((card) => 
            card.info.name.toLowerCase().includes(searchRes.toLowerCase()) 
        );
        setFilteredRestaurants(filteredList);
    };

    return restaurants.length === 0 ? <Shimmer /> : (
        <div>
            <div className="search">
                <input 
                    type="text" 
                    placeholder="Search Restaurants" 
                    value={searchRes} 
                    onChange={(e) => setSearchRes(e.target.value)} 
                />
                <button onClick={handleSearch}>Search</button>
                <button className="top-res" onClick={filterTopRated}>Top Rated Restaurants</button>
            </div>
            <div className="cards">
                {filteredRestaurants.map((item, index) => (
                   <Link key={`${item.info.id}-${index}`} to={"/restaurant/"+ item.info.id} className="res-card-link">
                        <Resturantcard {...item.info} />
                   </Link>
                ))}
            </div>
        </div>
    );
}
