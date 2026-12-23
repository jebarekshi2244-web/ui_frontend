import React, { useEffect, useState } from "react";
import axios from "axios";

import {
    Box,
    Typography,
    Paper,
    TextField,
    FormControlLabel,
    Radio,
    RadioGroup,
    Checkbox,
    Slider,
    Select,
    MenuItem,
    Button,
    Chip,
    Pagination,
    Rating,
    Divider,
    InputAdornment,
    IconButton
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

import "./Shop.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const Shop = () => {

    const [products, setProducts] = useState([]);
    const [category, setCategory] = useState("All");
    const [rating, setRating] = useState("All");
    const [availability, setAvailability] = useState("All");
    const [promotion, setPromotion] = useState(false);
    const [sort, setSort] = useState("default");
    const [search, setSearch] = useState("");
    const [price, setPrice] = useState([0, 100000]);
    const [page, setPage] = useState(1);
    const [error, setError] = useState("");

    const productsPerPage = 9;

    // FETCH PRODUCTS

    useEffect(() => {

        axios.get(`${API_URL}/addProduct`)
            .then((res) => {
                setProducts(res.data);
                setError("");
            })
            .catch((err) => {
                console.log(err);
                setError("Unable to load products.");
            });

    }, []);

    // ADD TO CART

    const addToCart = (product) => {

        if (Number(product.stock) <= 0) {
            alert("This product is out of stock!");
            return;
        }

        const existingCart = JSON.parse(
            localStorage.getItem("cart") || "[]"
        );

        const exists = existingCart.some(
            (item) => item._id === product._id
        );

        if (exists) {
            alert("Product already added to cart!");
            return;
        }

        const updatedCart = [...existingCart, product];

        localStorage.setItem(
            "cart",
            JSON.stringify(updatedCart)
        );

        window.dispatchEvent(new Event("cartUpdated"));

        alert("Product added to cart successfully!");

    };

    // CATEGORY LIST

    const categories = [
        "All",
        ...new Set(
            products.map((p) => p.category).filter(Boolean)
        )
    ];

    // FILTER PRODUCTS

    let filteredProducts = products.filter((p) => {

        const productPrice = Number(
            p.discountedPrice || p.price || 0
        );

        const categoryMatch =
            category === "All" || p.category === category;

        const ratingMatch =
            rating === "All" ||
            Number(p.ratings) >= Number(rating);

        const availabilityMatch =
            availability === "All" ||
            (availability === "In Stock" && Number(p.stock) > 0) ||
            (availability === "Out of Stock" && Number(p.stock) <= 0);

        const promotionMatch =
            !promotion || Number(p.offerPercentage) > 0;

        const priceMatch =
            productPrice >= price[0] &&
            productPrice <= price[1];

        const searchMatch =
            p.name?.toLowerCase().includes(search.toLowerCase()) ||
            p.category?.toLowerCase().includes(search.toLowerCase());

        return categoryMatch &&
            ratingMatch &&
            availabilityMatch &&
            promotionMatch &&
            priceMatch &&
            searchMatch;

    });

    // SORT PRODUCTS

    if (sort === "low") {

        filteredProducts.sort((a, b) =>
            Number(a.discountedPrice || a.price) -
            Number(b.discountedPrice || b.price)
        );

    } else if (sort === "high") {

        filteredProducts.sort((a, b) =>
            Number(b.discountedPrice || b.price) -
            Number(a.discountedPrice || a.price)
        );

    } else if (sort === "rating") {

        filteredProducts.sort((a, b) =>
            Number(b.ratings) - Number(a.ratings)
        );

    }

    // PAGINATION

    const totalPages = Math.ceil(
        filteredProducts.length / productsPerPage
    );

    const displayedProducts = filteredProducts.slice(
        (page - 1) * productsPerPage,
        page * productsPerPage
    );

    // RESET PAGE WHEN FILTER CHANGES

    useEffect(() => {
        setPage(1);
    }, [category, rating, availability, promotion, price, search, sort]);

    // CLEAR FILTERS

    const clearFilters = () => {

        setCategory("All");
        setRating("All");
        setAvailability("All");
        setPromotion(false);
        setPrice([0, 100000]);
        setSearch("");
        setSort("default");
        setPage(1);

    };

    return (

        <Box className="shop-page">

            <Box className="shop-layout">

                {/* LEFT SIDEBAR */}

                <Paper className="filter-sidebar" elevation={0}>

                    <Typography variant="h6" fontWeight="bold">
                        Filter Options
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    {/* CATEGORY */}

                    <Typography fontWeight="bold" fontSize={14}>
                        By Categories
                    </Typography>

                    <RadioGroup
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >

                        {categories.map((cat) => (

                            <FormControlLabel
                                key={cat}
                                value={cat}
                                control={<Radio size="small" />}
                                label={cat}
                            />

                        ))}

                    </RadioGroup>

                    <Divider sx={{ my: 2 }} />

                    {/* PRICE */}

                    <Typography fontWeight="bold" fontSize={14}>
                        Price
                    </Typography>

                    <Typography variant="caption">
                        ₹{price[0]} - ₹{price[1]}
                    </Typography>

                    <Slider
                        value={price}
                        onChange={(e, newValue) => setPrice(newValue)}
                        min={0}
                        max={100000}
                        step={500}
                        valueLabelDisplay="auto"
                        sx={{ color: "#315b40" }}
                    />

                    <Divider sx={{ my: 2 }} />

                    {/* RATINGS */}

                    <Typography fontWeight="bold" fontSize={14}>
                        Reviews
                    </Typography>

                    <RadioGroup
                        value={rating}
                        onChange={(e) => setRating(e.target.value)}
                    >

                        {["All", "5", "4", "3"].map((r) => (

                            <FormControlLabel
                                key={r}
                                value={r}
                                control={<Radio size="small" />}
                                label={
                                    r === "All"
                                        ? "All Ratings"
                                        : <Rating
                                            value={Number(r)}
                                            readOnly
                                            size="small"
                                        />
                                }
                            />

                        ))}

                    </RadioGroup>

                    <Divider sx={{ my: 2 }} />

                    {/* PROMOTIONS */}

                    <Typography fontWeight="bold" fontSize={14}>
                        By Promotions
                    </Typography>

                    <FormControlLabel
                        control={
                            <Checkbox
                                size="small"
                                checked={promotion}
                                onChange={(e) =>
                                    setPromotion(e.target.checked)
                                }
                            />
                        }
                        label="Special Offers"
                    />

                    <Divider sx={{ my: 2 }} />

                    {/* AVAILABILITY */}

                    <Typography fontWeight="bold" fontSize={14}>
                        Availability
                    </Typography>

                    <RadioGroup
                        value={availability}
                        onChange={(e) => setAvailability(e.target.value)}
                    >

                        {["All", "In Stock", "Out of Stock"].map((a) => (

                            <FormControlLabel
                                key={a}
                                value={a}
                                control={<Radio size="small" />}
                                label={a}
                            />

                        ))}

                    </RadioGroup>

                    <Button
                        variant="contained"
                        fullWidth
                        onClick={clearFilters}
                        sx={{
                            mt: 2,
                            backgroundColor: "#315b40",
                            textTransform: "none",
                            "&:hover": {
                                backgroundColor: "#24452f"
                            }
                        }}
                    >
                        Clear All Filters
                    </Button>

                </Paper>

                {/* RIGHT PRODUCT SECTION */}

                <Box className="shop-products">

                    {/* TOOLBAR */}

                    <Box className="shop-toolbar">

                        <Typography variant="body2">
                            Showing {filteredProducts.length} of {products.length} products
                        </Typography>

                        <Box className="toolbar-controls">

                            <TextField
                                size="small"
                                placeholder="Search products..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <SearchIcon fontSize="small" />
                                        </InputAdornment>
                                    )
                                }}
                            />

                            <Select
                                size="small"
                                value={sort}
                                onChange={(e) => setSort(e.target.value)}
                                sx={{ minWidth: 170 }}
                            >

                                <MenuItem value="default">
                                    Default Sorting
                                </MenuItem>

                                <MenuItem value="low">
                                    Price: Low to High
                                </MenuItem>

                                <MenuItem value="high">
                                    Price: High to Low
                                </MenuItem>

                                <MenuItem value="rating">
                                    Highest Rating
                                </MenuItem>

                            </Select>

                        </Box>

                    </Box>

                    {/* ERROR MESSAGE */}

                    {error && (
                        <Typography color="error" mb={2}>
                            {error}
                        </Typography>
                    )}

                    {/* PRODUCT GRID */}

                    <Box className="shop-grid">

                        {displayedProducts.length > 0 ? (

                            displayedProducts.map((i) => (

                                <Paper
                                    className="shop-card"
                                    elevation={1}
                                    key={i._id}
                                >

                                    {/* PRODUCT IMAGE */}

                                    <Box className="product-image-box">

                                        {Number(i.offerPercentage) > 0 && (

                                            <Chip
                                                icon={<LocalOfferIcon />}
                                                label={`${i.offerPercentage}% OFF`}
                                                className="discount-chip"
                                                size="small"
                                            />

                                        )}

                                        <img
                                            src={i.image}
                                            alt={i.name}
                                            referrerPolicy="no-referrer"
                                            onError={(e) => {
                                                e.currentTarget.src =
                                                    "https://placehold.co/300x250?text=No+Image";
                                            }}
                                        />

                                    </Box>

                                    {/* PRODUCT DETAILS */}

                                    <Box className="shop-card-details">

                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                        >
                                            {i.category}
                                        </Typography>

                                        <Typography
                                            variant="subtitle1"
                                            fontWeight="bold"
                                        >
                                            {i.name}
                                        </Typography>

                                        <Rating
                                            value={Number(i.ratings) || 0}
                                            readOnly
                                            size="small"
                                        />

                                        <Box
                                            display="flex"
                                            alignItems="center"
                                            gap={1}
                                            mt={1}
                                        >

                                            <Typography
                                                fontWeight="bold"
                                                color="#315b40"
                                            >
                                                ₹{i.discountedPrice || i.price}
                                            </Typography>

                                            {Number(i.discountedPrice) > 0 &&
                                                Number(i.price) > Number(i.discountedPrice) && (

                                                    <Typography
                                                        variant="caption"
                                                        sx={{
                                                            textDecoration: "line-through",
                                                            color: "#999"
                                                        }}
                                                    >
                                                        ₹{i.price}
                                                    </Typography>

                                                )}

                                        </Box>

                                        {/* STOCK */}

                                        <Typography
                                            variant="caption"
                                            color={
                                                Number(i.stock) > 0
                                                    ? "success.main"
                                                    : "error.main"
                                            }
                                        >
                                            {Number(i.stock) > 0
                                                ? "In Stock"
                                                : "Out of Stock"}
                                        </Typography>

                                        {/* ADD TO CART ICON */}

                                       {/* ADD TO CART ICON */}

<IconButton
    onClick={() => addToCart(i)}
    disabled={Number(i.stock) <= 0}
    title="Add to Cart"
    sx={{
        color: "black",
        backgroundColor: "transparent",
        padding: "8px",
        marginTop: "auto",
        marginLeft: 0,

        "&:hover": {
            backgroundColor: "#eeeeee"
        },

        "&.Mui-disabled": {
            color: "#999999"
        }
    }}
>
    <ShoppingCartOutlinedIcon />
</IconButton>

                                    </Box>

                                </Paper>

                            ))

                        ) : (

                            <Typography
                                textAlign="center"
                                sx={{
                                    gridColumn: "1 / -1",
                                    py: 8
                                }}
                            >
                                No Products Found
                            </Typography>

                        )}

                    </Box>

                    {/* PAGINATION */}

                    {totalPages > 1 && (

                        <Box className="shop-pagination">

                            <Pagination
                                count={totalPages}
                                page={page}
                                onChange={(e, value) => setPage(value)}
                                color="success"
                                shape="rounded"
                            />

                        </Box>

                    )}

                </Box>

            </Box>

        </Box>

    );

};

export default Shop;