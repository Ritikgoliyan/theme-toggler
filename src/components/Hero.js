import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "./Hero.css";
function Hero() {
    const { theme } = useContext(ThemeContext);
    return (
        <section className={`hero-section ${theme}`}>
            <div className="overlay"></div>

            <div className="container hero-content d-flex justify-content-between align-
items-center">

                <div className="text-light hero-text">
                    <h1>Welcome to Zante, Modern Rooms</h1>
                    <p>★★★★★ Star Luxury Hotel</p>
                    <ul>
                        <li>Modern Rooms & Spacious Suites</li>
                        <li>A Gourmet Dining Experience</li>
                        <li>Family Rooms From $89/night</li>
                    </ul>
                </div>
                <div className="booking-box p-4 rounded shadow-lg">
                    <h5 className="fw-bold mb-3 text-center">BOOK YOUR STAY</h5>
                    <label className="form-label">Check-In Date</label>
                    <input className="form-control input-field mb-3" type="date" />
                    <label className="form-label">Check-Out Date</label>
                    <input className="form-control input-field mb-3" type="date" />
                    <label className="form-label">Guests</label>
                    <input className="form-control input-field mb-4" type="number" placeholder="Enter
Guests" />
                    <button className="btn btn-warning w-100 fw-semibold">Check Availability</button>
                </div>

            </div>
        </section>
    );
}
export default Hero;