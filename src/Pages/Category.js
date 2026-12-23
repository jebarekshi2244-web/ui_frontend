
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Category.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";
const Category = () => {

    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");

    useEffect(() => {

        axios.get(`${API_URL}/addProduct`)
            .then((res) => {

                const allProducts = res.data;
                setProducts(allProducts);

                const uniqueCategories = [];

                allProducts.forEach((product) => {

                    const categoryName = product.category?.trim();

                    if (categoryName) {

                        const exists = uniqueCategories.some(
                            (item) =>
                                item.name.toLowerCase() ===
                                categoryName.toLowerCase()
                        );

                        if (!exists) {
                            uniqueCategories.push({
                                name: categoryName,
                                image: product.image
                            });
                        }
                    }
                });

                setCategories(uniqueCategories);

            })
            .catch((err) => {
                console.log("Category fetching error:", err);
            });

    }, []);

    // Select category without navigating

    const handleCategory = (category) => {
        setSelectedCategory(category);
    };

    // Filter products based on selected category

    const filteredProducts = products.filter((product) =>
        product.category?.trim().toLowerCase() ===
        selectedCategory.trim().toLowerCase()
    );

    return (

        <div className="shop-category-page">

            {/* Top Category Navigation */}

            <div className="category-top-nav">

                <div
                    className={`category-top-item ${
                        selectedCategory === "" ? "active-category" : ""
                    }`}
                    onClick={() => handleCategory("")}
                >
                    All Categories
                </div>

                {categories.map((item, index) => (

                    <div
                        key={index}
                        className={`category-top-item ${
                            selectedCategory === item.name
                                ? "active-category"
                                : ""
                        }`}
                        onClick={() => handleCategory(item.name)}
                    >
                        {item.name}
                    </div>

                ))}

            </div>

            {/* Selected Category Heading */}

            <div className="shop-category-heading">

                <h1>
                    {selectedCategory
                        ? selectedCategory
                        : "Shop by "}
                    {!selectedCategory && <span>Category</span>}
                </h1>

                <div className="shop-category-line"></div>

            </div>

            {/* Show Products When Category Is Selected */}

            {selectedCategory ? (

                <div className="filtered-product-grid">

                    {filteredProducts.map((product, index) => (

                        <div className="filtered-product-card" key={product._id || index}>

                            <div className="filtered-product-image">

                                <img
                                    src={product.image}
                                    alt={product.name || product.title || "Product"}
                                    referrerPolicy="no-referrer"
                                    onError={(e) => {
                                        e.target.src =
                                            "https://placehold.co/400x300?text=Product";
                                    }}
                                />

                            </div>

                            <div className="filtered-product-info">

                                <h3>
                                    {product.name ||
                                     product.productName ||
                                     product.title ||
                                     "Product"}
                                </h3>

                                <p className="product-price">
                                    ₹{product.price}
                                </p>

                                <p className="product-category">
                                    {product.category}
                                </p>

                            </div>

                        </div>

                    ))}

                    {filteredProducts.length === 0 && (
                        <p className="no-category">
                            No products available in this category!
                        </p>
                    )}

                </div>

            ) : (

                /* Show Existing Category Cards */

                <div className="shop-category-grid">

                    {categories.map((item, index) => (

                        <div
                            className="shop-category-card"
                            key={index}
                            onClick={() => handleCategory(item.name)}
                        >

                            <div className="shop-category-image">

                                <img
                                    src={item.image}
                                    alt={item.name}
                                />

                            </div>

                            <div className="shop-category-name">
                                <h3>{item.name}</h3>
                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );
};

export default Category;
