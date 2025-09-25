
import "./ResturantCard.css";
import { res_img } from "../utils/Constants";

export default function ResturantCard({ cloudinaryImageId, name, cuisines, sla, avgRating, areaName }) {
  return (
    <div className="res-container">
      <div className="res-card">
        <img
          src={`${res_img}${cloudinaryImageId}`}
          alt={name}
        />
        <h3 className="res-title">{name}</h3>
        <h5 className="res-cuisines">{cuisines.join(", ")}</h5>
        <h5 className="res-delivery">{sla.deliveryTime} mins 🚀</h5>
        <h5 className="res-rating">⭐ {avgRating}</h5>
        <h5 className="res-area">{areaName}</h5>
      </div>
    </div>
  );
}

