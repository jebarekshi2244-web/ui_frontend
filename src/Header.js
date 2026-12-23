import React, { useState } from "react";
import "./Header.css";
import {
    FiShoppingBag,
    FiHeart,
    FiUser,
    FiPlus,
    FiGrid 
} from "react-icons/fi";

import { Link, useNavigate } from "react-router-dom";

const Header = () => {

    const [showMenu, setShowMenu] = useState(false);
    const navigate = useNavigate();

    return (
        <>
            {/* Scrolling Message */}

            <div className="scroll-container">
                <marquee>
                    Free shipping. Easy Exchange Available. 200/-
                </marquee>
            </div>

            {/* Header */}

            <div className="header-container">

                {/* Logo */}

                <div>
                    <img
                        src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg"
                        height="70px"
                        alt="Logo"
                    />
                </div>

                {/* Navigation Menu */}

                <div className="menu">

                    <Link to="/">Home</Link>

                    <Link to="/shop">Shop</Link>

                    <Link to="/category">Category</Link>

                </div>

                {/* Header Icons */}

                <div className="icons">

                    {/* Profile Dropdown */}

                    <div className="profile-dropdown">

                        <FiUser
                            onClick={() => setShowMenu(!showMenu)}
                            style={{ cursor: "pointer" }}
                        />

                        {showMenu && (

                            <div className="dropdown-menu">

                                <p onClick={() => {
                                    navigate("/profile");
                                    setShowMenu(false);
                                }}>
                                    Profile
                                </p>

                                <Link
                                    to="/order-tracking"
                                    className="dropdown-link"
                                    onClick={() => setShowMenu(false)}
                                >
                                    Orders
                                </Link>

                                <p onClick={() => {
    localStorage.removeItem("role");
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
    setShowMenu(false);
}}>
    Logout
</p>

                            </div>

                        )}

                    </div>

                    {/* Wishlist */}

                    <FiHeart
                        onClick={() => navigate("/wishlist")}
                        style={{ cursor: "pointer" }}
                    />

                    {/* Cart */}

                    <span onClick={() => navigate("/cart")}>
                        <FiShoppingBag />
                    </span>

                    {/* Admin */}
                        {/* Admin - Visible only for Admin */}

{localStorage.getItem("role") === "admin" && (
    <Link
        style={{
            color: "white",
            textDecoration: "none",
            fontSize: "17px",
            fontWeight: 900
        }}
        to="/admin"
    >
         <FiGrid size={30}/>
    </Link>
)}
                   

                </div>

            </div>
        </>
    );
};

export default Header;
