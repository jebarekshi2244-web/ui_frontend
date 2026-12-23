import React from "react";
import { useNavigate } from "react-router-dom";

function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <div style={{
      textAlign: "center",
      padding: "100px 20px"
    }}>

      <h1 style={{ color: "green" }}>
        ✓ Order Placed Successfully!
      </h1>

      <p>Thank you for shopping with ShoppingZone.</p>

      <button
        onClick={() => navigate("/shop")}
        style={{
          background: "black",
          color: "white",
          padding: "12px 25px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        Continue Shopping
      </button>

    </div>
  );
}

export default OrderSuccess;
