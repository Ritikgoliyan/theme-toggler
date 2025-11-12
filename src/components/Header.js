import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "./Header.css";
function Header() {
    const { theme, toggleTheme } = useContext(ThemeContext);
    return (
        <header className={`hotel-header ${theme}`}>
            <nav className={`navbar navbar-expand-lg navbar-${theme} bg-${theme}`}>
                <div className="container">
                    
                    <a className="navbar-brand logo" href="#">
                        Hotel Zante
                    </a>
                    
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#mainNav"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    
                    <div className="collapse navbar-collapse" id="mainNav">
                        <ul className="navbar-nav mx-auto gap-4">
                            <li className="nav-item">
                                <a className="nav-link" href="#">
                                    Home
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">
                                    Rooms
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">
                                    Pages
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">
                                    Blog
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">
                                    Contact
                                </a>
                            </li>
                        </ul>
                        
                        <div className="d-flex align-items-center gap-3">
                            <button className="btn btn-warning">Book Online</button>
                            
                            <div className="theme-toggle-wrapper d-flex align-items-center gap-2">
                                <span className="theme-icon">
                                    {theme === "light" ? "☀️" : "🌙"}
                                </span>
                                <div className="theme-toggle" onClick={toggleTheme}>
                                    <div className={`toggle-thumb ${theme}`}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
}
export default Header;