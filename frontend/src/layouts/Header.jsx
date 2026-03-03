import React, { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
    const sidebar = useRef(null);
    const hamburger = useRef(null);

    const openSidebar = () => {
        hamburger.current.classList.toggle("active");
        sidebar.current.classList.toggle("active");
    };

    return (
        <>
            <nav className="navbar">
                <div className="nav-container">
                    <NavLink href="#home" className="logo">
                        Aura Beauty
                    </NavLink>
                    <ul className="nav-links">
                        <li>
                            <NavLink href="#home">Home</NavLink>
                        </li>
                        <li>
                            <NavLink href="#service">Services</NavLink>
                        </li>
                        <li>
                            <NavLink href="#about">About</NavLink>
                        </li>
                        <li>
                            <NavLink href="#contact">Contact</NavLink>
                        </li>
                    </ul>
                    <div ref={hamburger}
                        onClick={openSidebar}
                        className="hamburger"
                        id="hamburger"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </nav>
            <div ref={sidebar} className="sidebar" id="sidebar">
                <ul>
                    <li>
                        <a href="#home">Home</a>
                    </li>
                    <li>
                        <a href="#service">Services</a>
                    </li>
                    <li>
                        <a href="#about">About</a>
                    </li>
                    <li>
                        <a href="#contact">Contact</a>
                    </li>
                </ul>
            </div>
        </>
    );
};

export default Header;
