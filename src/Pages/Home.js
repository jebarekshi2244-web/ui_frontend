
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
    FaRupeeSign,
    FaStar,
    FaHeart,
    FaSearch
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import "./Home.css";
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const Home = () => {

    const navigate = useNavigate();

    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [error, setError] = useState("");

    // View More State
    const [showAllProducts, setShowAllProducts] = useState(false);

    // Wishlist State
    const [wishlist, setWishlist] = useState(
        JSON.parse(localStorage.getItem("wishlist") || "[]")
    );

    // Fetch Products
    useEffect(() => {

        axios.get(`${API_URL}/addProduct`)

            .then((res) => {
                setProducts(res.data);
                setError("");
            })

            .catch((err) => {
                console.log(err);
                setError(
                    "Could not load products. Is the server running?"
                );
            });

    }, []);


    // Wishlist Function
    const handleWishlist = (product) => {

        const exists = wishlist.some(
            (item) => item._id === product._id
        );

        const updatedWishlist = exists
            ? wishlist.filter(
                (item) => item._id !== product._id
            )
            : [...wishlist, product];

        setWishlist(updatedWishlist);

        localStorage.setItem(
            "wishlist",
            JSON.stringify(updatedWishlist)
        );

    };


    // Search Products
    const filteredProducts = products.filter((item) =>

        item.name?.toLowerCase().includes(search.toLowerCase()) ||

        item.category?.toLowerCase().includes(search.toLowerCase())

    );


    // Display 8 products initially
    const visibleProducts = showAllProducts
        ? filteredProducts
        : filteredProducts.slice(0, 8);


    // Reset View More when searching
    const handleSearch = (value) => {

        setSearch(value);
        setShowAllProducts(false);

    };


    return (

        <div className="home-page">


            {/* SEARCH BOX */}

            <div className="home-search-section">

                <div className="home-search-box">

                    <FaSearch className="search-icon" />

                    <input
                        type="text"
                        placeholder="Search products by name or category..."
                        value={search}
                        onChange={(e) =>
                            handleSearch(e.target.value)
                        }
                    />

                </div>

            </div>


            {/* HEADING */}

            <h1 className="title">

                {search
                    ? "Search Results"
                    : "Trending Category"
                }

            </h1>


            {/* ERROR */}

            {error && (
                <p className="error-message">
                    {error}
                </p>
            )}


            {/* PRODUCT GRID */}

            <div className="category-container">

                {filteredProducts.length === 0 && !error ? (

                    <div className="no-products">

                        <h2>No Products Found!</h2>

                        <p>
                            Try searching with another product name.
                        </p>

                    </div>

                ) : (

                    visibleProducts.map((i) => (

                        <div
                            className="category-card"
                            key={i._id}
                        >


                            {/* WISHLIST */}

                            <button
                                className="wishlist-heart"
                                onClick={() => handleWishlist(i)}
                            >

                                <FaHeart
                                    color={
                                        wishlist.some(
                                            (item) =>
                                                item._id === i._id
                                        )
                                            ? "red"
                                            : "white"
                                    }
                                />

                            </button>


                            {/* PRODUCT IMAGE */}

                            <img
                                src={i.image}
                                alt={i.name}
                                referrerPolicy="no-referrer"

                                onError={(e) => {

                                    e.currentTarget.onerror = null;

                                    e.currentTarget.src =
                                        "https://placehold.co/300x250?text=No+Image";

                                }}

                            />


                            {/* PRODUCT NAME */}

                            <h3>{i.name}</h3>


                            {/* PRICE */}

                            <div className="product-price">

                                <span className="discounted-price">

                                    <FaRupeeSign />

                                    {i.discountedPrice}

                                </span>


                                <span className="original-price">

                                    <FaRupeeSign />

                                    {i.price}

                                </span>


                                {Number(i.price) > 0 && (

                                    <span className="discount-label">

                                        {Math.round(

                                            ((Number(i.price) -
                                                Number(i.discountedPrice)) /
                                                Number(i.price)) * 100

                                        )}% OFF

                                    </span>

                                )}

                            </div>


                            {/* RATING */}

                            <p className="rating">

                                <FaStar
                                    style={{ color: "orange" }}
                                />

                                {" "}{i.ratings}

                            </p>


                            {/* DESCRIPTION */}

                            <p className="product-description">

                                {i.description}

                            </p>


                            {/* BUY NOW */}

                            <button
                                className="buy-now-btn"

                                onClick={() =>
                                    navigate(
                                        "/product-details",
                                        {
                                            state: {
                                                product: i
                                            }
                                        }
                                    )
                                }
                            >

                                Buy Now

                            </button>


                        </div>

                    ))

                )}

            </div>


            {/* VIEW MORE / SHOW LESS */}

            {filteredProducts.length > 8 && (

                <div className="view-more-container">

                    <button
                        className="view-more-btn"

                        onClick={() =>
                            setShowAllProducts(!showAllProducts)
                        }
                    >

                        {showAllProducts
                            ? "Show Less ↑"
                            : "View More Products →"
                        }

                    </button>

                </div>

            )}


        </div>

    );

};

export default Home;
