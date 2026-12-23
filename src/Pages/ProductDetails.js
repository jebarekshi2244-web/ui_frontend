import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaRupeeSign, FaStar } from "react-icons/fa";
import "./ProductDetails.css";

function ProductDetails() {

  const location = useLocation();
  const navigate = useNavigate();

  const product = location.state?.product;

  if (!product) {
    return <h2>Product details not found!</h2>;
  }

  return (
    <div className="product-details">

      <div className="details-image">
        <img src={product.image} alt={product.name} referrerPolicy="no-referrer"/>
      </div>

      <div className="details-info">

        <h1>{product.name}</h1>

        <p>
          <FaStar style={{ color: "orange" }} />
          {" "}{product.ratings}
        </p>

        <div className="details-price">

          <h2>
            <FaRupeeSign />
            {product.discountedPrice}
          </h2>

          <del>
            <FaRupeeSign />
            {product.price}
          </del>

        </div>

        <p>{product.description}</p>

        <button
          className="checkout-btn"
          onClick={() =>
            navigate("/checkout", {
              state: { product: product }
            })
          }
        >
          Proceed to Checkout
        </button>

      </div>

    </div>
  );
}

export default ProductDetails;
