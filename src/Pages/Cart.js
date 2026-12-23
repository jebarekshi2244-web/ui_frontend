import React, { useState, useEffect } from "react";

import {
    Box,
    Paper,
    Typography,
    Divider,
    Button
} from "@mui/material";

import {
    FaRupeeSign,
    FaTrash,
    FaShoppingBag
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

const Cart = () => {

    const [cart, setCart] = useState([]);

    const navigate = useNavigate();

    // FETCH CART PRODUCTS

    const fetchCart = () => {

        const savedCart = JSON.parse(
            localStorage.getItem("cart") || "[]"
        );

        setCart(savedCart);

    };

    useEffect(() => {

        fetchCart();

        window.addEventListener("cartUpdated", fetchCart);

        return () => {
            window.removeEventListener("cartUpdated", fetchCart);
        };

    }, []);

    // REMOVE PRODUCT

    const removeCart = (id) => {

        const updatedCart = cart.filter(
            (item) => item._id !== id
        );

        setCart(updatedCart);

        localStorage.setItem(
            "cart",
            JSON.stringify(updatedCart)
        );

        window.dispatchEvent(new Event("cartUpdated"));

    };

    // TOTAL PRICE

    const totalPrice = cart.reduce(
        (total, item) => {

            return total +
                Number(item.discountedPrice || item.price || 0);

        },
        0
    );

    // CHECKOUT

    const handleCheckout = (item) => {

        navigate("/checkout", {
            state: {
                product: item
            }
        });

    };

    // CONTINUE SHOPPING

    const continueShopping = () => {

        navigate("/shop");

    };

    return (

        <Box
            sx={{
                maxWidth: 1100,
                mx: "auto",
                p: 3,
                minHeight: "70vh"
            }}
        >

            {/* CART TITLE */}

            <Typography
                variant="h4"
                fontWeight="bold"
                mb={3}
            >
                My Cart ({cart.length})
            </Typography>


            {/* EMPTY CART */}

            {cart.length === 0 ? (

                <Paper
                    elevation={2}
                    sx={{
                        p: 5,
                        textAlign: "center",
                        borderRadius: 3
                    }}
                >

                    <FaShoppingBag
                        size={55}
                        color="#315b40"
                    />

                    <Typography
                        variant="h6"
                        mt={2}
                        mb={1}
                    >
                        Your cart is empty!
                    </Typography>

                    <Typography
                        color="text.secondary"
                        mb={3}
                    >
                        Add some products to your shopping cart.
                    </Typography>

                    <Button
                        variant="contained"
                        onClick={continueShopping}
                        sx={{
                            backgroundColor: "#315b40",
                            "&:hover": {
                                backgroundColor: "#24452f"
                            }
                        }}
                    >
                        Continue Shopping
                    </Button>

                </Paper>

            ) : (

                <>

                    {/* CART PRODUCTS */}

                    {cart.map((item) => (

                        <Paper
                            key={item._id}
                            elevation={2}
                            sx={{
                                p: 2.5,
                                mb: 2,
                                borderRadius: 3,
                                display: "flex",
                                alignItems: "center",
                                gap: 3,
                                flexWrap: "wrap"
                            }}
                        >

                            {/* PRODUCT IMAGE */}

                            <img
                                src={item.image}
                                alt={item.name}
                                referrerPolicy="no-referrer"
                                onError={(e) => {
                                    e.currentTarget.src =
                                        "https://placehold.co/150x150?text=No+Image";
                                }}
                                style={{
                                    width: 130,
                                    height: 130,
                                    objectFit: "cover",
                                    borderRadius: 10
                                }}
                            />


                            {/* PRODUCT DETAILS */}

                            <Box sx={{ flexGrow: 1 }}>

                                <Typography
                                    variant="h6"
                                    fontWeight="bold"
                                >
                                    {item.name}
                                </Typography>

                                <Typography
                                    color="text.secondary"
                                >
                                    Category: {item.category}
                                </Typography>

                                <Typography
                                    fontWeight="bold"
                                    color="#315b40"
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        mt: 1
                                    }}
                                >

                                    <FaRupeeSign size={13} />

                                    {item.discountedPrice || item.price}

                                </Typography>

                                <Typography
                                    variant="caption"
                                    color="success.main"
                                >
                                    In Stock
                                </Typography>

                            </Box>


                            {/* PRODUCT BUTTONS */}

                            <Box
                                sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 1,
                                    minWidth: 170
                                }}
                            >

                                {/* CHECKOUT */}

                                <Button
                                    variant="contained"
                                    color="success"
                                    onClick={() => handleCheckout(item)}
                                >
                                    Proceed to Checkout
                                </Button>


                                {/* REMOVE */}

                                <Button
                                    variant="outlined"
                                    color="error"
                                    startIcon={<FaTrash />}
                                    onClick={() => removeCart(item._id)}
                                >
                                    Remove
                                </Button>

                            </Box>

                        </Paper>

                    ))}


                    {/* TOTAL PRICE */}

                    <Paper
                        elevation={2}
                        sx={{
                            p: 3,
                            mt: 3,
                            borderRadius: 3
                        }}
                    >

                        <Divider sx={{ mb: 2 }} />

                        <Typography
                            variant="h5"
                            fontWeight="bold"
                            textAlign="right"
                            color="#315b40"
                        >
                            Total: ₹{totalPrice.toLocaleString("en-IN")}
                        </Typography>

                        <Typography
                            textAlign="right"
                            color="text.secondary"
                            variant="body2"
                            mt={1}
                        >
                            Total Products: {cart.length}
                        </Typography>

                    </Paper>

                </>

            )}

        </Box>

    );

};

export default Cart;