import React from "react";
import RoomCard from "./RoomCard";
import "./Rooms.css";
function Rooms() {
    const roomsData = [
        {
            image: "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg",
            title: "Deluxe Sea View Room",
            price: "$149"
        }, {
            image: "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg",
            title: "Family Suite Room",
            price: "$199"
        },
        {
            image: "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg",
            title: "Couple Romantic Suite",
            price: "$249"
        }
    ];
    return (
        <section className="rooms-section py-5">
            <div className="container text-center">
                <h2 className="section-title">Our Favorite Rooms</h2>
                <p className="section-subtitle mb-5">Stay in comfort and luxury</p>
                <div className="row g-4 justify-content-center">
                    {roomsData.map((room, index) => (
                        <div className="col-md-4 col-sm-6" key={index}>
                            <RoomCard image={room.image} title={room.title} price={room.price} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
export default Rooms;