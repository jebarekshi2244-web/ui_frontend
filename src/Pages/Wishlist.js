import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardMedia,
  CardContent,
  Grid,
} from "@mui/material";

import { FaHeart, FaShoppingCart, FaTrash } from "react-icons/fa";

const Wishlist = () => {

  const [wishlist, setWishlist] = useState([]);

  // Load wishlist from localStorage
  useEffect(() => {
    const savedWishlist = JSON.parse(
      localStorage.getItem("wishlist") || "[]"
    );

    setWishlist(savedWishlist);
  }, []);

  // Remove product from wishlist
  const removeWishlist = (id) => {

    const updatedWishlist = wishlist.filter(
      (item) => item._id !== id
    );

    setWishlist(updatedWishlist);

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist)
    );
  };

  // Add product to cart
  const addToCart = (product) => {

    const existingCart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    // Check whether product already exists
    const exists = existingCart.some(
      (item) => item._id === product._id
    );

    if (exists) {
      alert("Product already added to cart!");
      return;
    }

    // Add product to cart
    const updatedCart = [...existingCart, product];

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    alert("Product added to cart successfully!");
  };

  return (
    <Box sx={{ padding: 4, minHeight: "100vh" }}>

      <Typography
        variant="h4"
        fontWeight="bold"
        textAlign="center"
        mb={4}
      >
        <FaHeart color="red" /> My Wishlist
      </Typography>

      {wishlist.length === 0 ? (

        <Typography
          variant="h6"
          textAlign="center"
          color="text.secondary"
        >
          Your wishlist is empty!
        </Typography>

      ) : (

        <Grid container spacing={3}>

          {wishlist.map((item) => (

            <Grid item xs={12} sm={6} md={4} lg={3} key={item._id}>

              <Card
                sx={{
                  borderRadius: 3,
                  boxShadow: 3,
                  height: "100%",
                }}
              >

                {/* Product Image */}
                <CardMedia
                  component="img"
                  height="220"
                  image={item.image}
                  alt={item.name}
                  sx={{ objectFit: "cover" }}
                />

                <CardContent>

                  {/* Product Name */}
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                  >
                    {item.name}
                  </Typography>

                  {/* Category */}
                  <Typography color="text.secondary">
                    {item.category}
                  </Typography>

                  {/* Price */}
                  <Typography
                    variant="h6"
                    color="success.main"
                    fontWeight="bold"
                    mt={1}
                  >
                    ₹{item.discountedPrice || item.price}
                  </Typography>

                  {/* Ratings */}
                  <Typography color="orange" mt={1}>
                    ⭐ {item.ratings || 0} / 5
                  </Typography>

                  {/* Add to Cart Button */}
                  <Button
                    variant="contained"
                    fullWidth
                    sx={{ mt: 2 }}
                    startIcon={<FaShoppingCart />}
                    onClick={() => addToCart(item)}
                  >
                    Add to Cart
                  </Button>

                  {/* Remove Button */}
                  <Button
                    variant="outlined"
                    color="error"
                    fullWidth
                    sx={{ mt: 1 }}
                    startIcon={<FaTrash />}
                    onClick={() => removeWishlist(item._id)}
                  >
                    Remove
                  </Button>

                </CardContent>

              </Card>

            </Grid>

          ))}

        </Grid>

      )}

    </Box>
  );
};

export default Wishlist;