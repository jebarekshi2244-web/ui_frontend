import React from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";


const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";
function CheckOut() {

    const location = useLocation();
    const navigate = useNavigate();

    const product = location.state?.product;

    if (!product) {
        return (
            <div style={{ textAlign: "center", marginTop: "50px" }}>
                <h2>No product selected!</h2>
                <button onClick={() => navigate("/cart")}>
                    Back to Cart
                </button>
            </div>
        );
    }

    const productPrice = product.discountedPrice || product.price;

    const handleSubmit = (e) => {

        e.preventDefault();

        const paymentMethod = e.target.paymentMethod.value;

        // Create order details

        const orderDetails = {

            OrderId: Date.now(),

            ProductName: product.name || product.title,

            OrderPrice: productPrice,

            // Save product image URL
            ProductImage:
                product.image ||
                product.ProductImage ||
                product.productImage,

            Status: "Order Placed",

            customerName: e.target.customerName.value,

            phone: e.target.phone.value,

            address: e.target.address.value,

            paymentMethod: paymentMethod,

            payment:
                paymentMethod === "cod"
                    ? "Cash on Delivery"
                    : "Online Payment",

            totalPrice: productPrice

        };

        // Save current order

        localStorage.setItem(
            "currentOrder",
            JSON.stringify(orderDetails)
        );

        // Send order to MongoDB

        axios
            .post(`${API_URL}/orders`, orderDetails)

            .then((res) => {
                navigate("/order-tracking", {
                    state: { order: orderDetails }
                });

            })

            .catch((err) => {

                console.error("Failed to place order:", err);

                alert("Order failed! Please try again.");

            });

    };

    return (

        <div
            style={{
                maxWidth: "600px",
                margin: "50px auto",
                padding: "30px",
                border: "1px solid #ddd",
                borderRadius: "12px"
            }}
        >

            <h1>Checkout</h1>

            {/* Product Details */}

            <img
                src={
                    product.image ||
                    product.ProductImage ||
                    product.productImage
                }
                alt={product.name || product.title}
                onError={(e) => {
                    e.target.src =
                        "https://placehold.co/200x200?text=No+Image";
                }}
                style={{
                    width: "150px",
                    height: "150px",
                    objectFit: "cover",
                    borderRadius: "10px"
                }}
            />

            <h3>{product.name || product.title}</h3>

            <p>Category: {product.category}</p>

            <h3>Price: ₹{productPrice}</h3>

            <hr />

            {/* Customer Details */}

            <h3>Customer Details</h3>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="customerName"
                    placeholder="Enter your name"
                    required
                    style={inputStyle}
                />

                <input
                    type="tel"
                    name="phone"
                    placeholder="Enter phone number"
                    pattern="[0-9]{10}"
                    title="Enter a valid 10-digit phone number"
                    required
                    style={inputStyle}
                />

                <textarea
                    name="address"
                    placeholder="Enter delivery address"
                    required
                    style={inputStyle}
                />

                <h3>Payment Method</h3>

                <select
                    name="paymentMethod"
                    style={inputStyle}
                    required
                    defaultValue=""
                >

                    <option value="" disabled>
                        Select Payment Method
                    </option>

                    <option value="cod">
                        Cash on Delivery
                    </option>

                    <option value="online">
                        Online Payment
                    </option>

                </select>

                <h3>Total Amount: ₹{productPrice}</h3>

                <button
                    type="submit"
                    className="checkout-btn"
                >
                    Place Order
                </button>

            </form>

        </div>
    );
}

const inputStyle = {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    boxSizing: "border-box"
};

export default CheckOut;
