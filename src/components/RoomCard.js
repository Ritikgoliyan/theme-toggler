import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "./Rooms.css";
function RoomCard({ image, title, price }) {
    const { theme } = useContext(ThemeContext);
    return (
        <div className={`room-card ${theme}`}>
            <div className="room-img-box">
                <img src={image} alt={title} className="room-img" />
                <span className="price-tag">{price}/night</span>
            </div>
            <div className="room-content p-3">
                <h5 className="room-title">{title}</h5>
                <button className="btn btn-outline-warning w-100 mt-3">
                    View Details
                </button>
            </div>
        </div>
    );
}
export default RoomCard;