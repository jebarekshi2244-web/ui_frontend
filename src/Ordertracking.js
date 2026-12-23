import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Ordertracking.css";

const OrderTracking = () => {

    const [data, setData] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    // FETCH ORDERS
    const fetchOrders = async () => {
        try {

            const res = await axios.get(
                "http://localhost:5000/orders"
            );

            setData(res.data);

        } catch (error) {

            console.error("Error fetching orders:", error);

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    // DELETE ORDER
    const deleteOrder = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this order?"
        );

        if (!confirmDelete) return;

        try {

            const response = await axios.delete(
                `http://localhost:5000/orders/${id}`
            );

            if (response.status === 200) {

                setData((previousData) =>
                    previousData.filter(
                        (item) => item._id !== id
                    )
                );

                alert("Order deleted successfully!");

            }

        } catch (error) {

            console.error(
                "Delete Error:",
                error.response?.data || error
            );

            alert(
                error.response?.data?.message ||
                "Unable to delete order!"
            );

        }
    };

    // TRACKING PROGRESS
    const getProgress = (status) => {

        const value = status?.toLowerCase() || "";

        if (value.includes("delivered")) return 3;

        if (
            value.includes("out for delivery") ||
            value.includes("out of delivery") ||
            value.includes("being delivered")
        ) {
            return 2;
        }

        if (
            value.includes("transit") ||
            value.includes("shipped") ||
            value.includes("processing") ||
            value.includes("confirmed")
        ) {
            return 1;
        }

        return 0;
    };

    const steps = [
        "Order Placed",
        "Order Processing",
        "Out for Delivery",
        "Delivered"
    ];

    // SEARCH ORDERS
    const filteredValue = data.filter((item) =>
        item.OrderId?.toString().includes(search)
    );

    return (

        <div className="order-page">

            {/* PAGE HEADER */}

            <div className="order-top">

                <div>
                    <h1>Order Tracking</h1>
                    <p>Track and manage your orders</p>
                </div>

                <div className="order-search">

                    <span>🔍</span>

                    <input
                        type="text"
                        placeholder="Search Order ID..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

            </div>

            {/* ORDER SUMMARY */}

            <div className="order-count">

                <div>
                    <h2>{data.length}</h2>
                    <p>Total Orders</p>
                </div>

                <div>
                    <h2>
                        {
                            data.filter(
                                (i) =>
                                    i.Status?.toLowerCase() === "delivered"
                            ).length
                        }
                    </h2>
                    <p>Delivered Orders</p>
                </div>

                <div>
                    <h2>
                        {
                            data.filter(
                                (i) =>
                                    i.Status?.toLowerCase() !== "delivered"
                            ).length
                        }
                    </h2>
                    <p>Active Orders</p>
                </div>

            </div>

            {/* LOADING */}

            {loading && (
                <h3 className="empty-orders">
                    Loading orders...
                </h3>
            )}

            {/* EMPTY ORDERS */}

            {!loading && filteredValue.length === 0 && (

                <div className="empty-orders">

                    <h2>No Orders Found!</h2>

                    <p>Your orders will appear here.</p>

                </div>

            )}

            {/* ORDER LIST */}

            {!loading && filteredValue.map((i) => {

                const progress = getProgress(i.Status);

                return (

                    <div className="order-card" key={i._id}>

                        {/* ORDER HEADER */}

                        <div className="order-card-header">

                            <div>
                                <h3>Order #{i.OrderId}</h3>
                                <p>Customer: {i.customerName}</p>
                            </div>

                            <span className="order-status">
                                {i.Status}
                            </span>

                        </div>

                        {/* PRODUCT DETAILS */}

                        <div className="order-product">

                            <div className="order-image">

                                <img
                                    src={
                                        i.ProductImage ||
                                        "https://placehold.co/200x200?text=No+Image"
                                    }
                                    alt={i.ProductName || "Product"}
                                    onError={(e) => {
                                        e.currentTarget.onerror = null;
                                        e.currentTarget.src =
                                            "https://placehold.co/200x200?text=No+Image";
                                    }}
                                />

                            </div>

                            <div className="order-product-info">

                                <h2>{i.ProductName}</h2>

                                <p>
                                    <span>Order ID:</span>
                                    {i.OrderId}
                                </p>

                                <p>
                                    <span>Customer:</span>
                                    {i.customerName}
                                </p>

                                <p>
                                    <span>Phone:</span>
                                    {i.phone}
                                </p>

                                <p>
                                    <span>Address:</span>
                                    {i.address}
                                </p>

                                <p>
                                    <span>Payment:</span>
                                    {i.payment}
                                </p>

                                <h3>₹{i.OrderPrice}</h3>

                            </div>

                            {/* DELETE BUTTON */}

                            <div className="order-actions">

                                <button
                                    className="delete-order"
                                    onClick={() => deleteOrder(i._id)}
                                >
                                    🗑 Delete Order
                                </button>

                            </div>

                        </div>

                        {/* DELIVERY TRACKING */}

                        <div className="order-tracking">

                            <h3>Delivery Tracking</h3>

                            <p className="tracking-text">
                                Track your product delivery progress.
                            </p>

                            <div className="tracking-timeline">

                                <div className="timeline-line">

                                    <div
                                        className="timeline-fill"
                                        style={{
                                            width: `${(progress / 3) * 100}%`
                                        }}
                                    ></div>

                                </div>

                                {steps.map((step, index) => (

                                    <div
                                        className={`timeline-item ${
                                            index <= progress
                                                ? "completed"
                                                : ""
                                        }`}
                                        key={index}
                                    >

                                        <div className="timeline-dot">

                                            {index < progress
                                                ? "✓"
                                                : index + 1}

                                        </div>

                                        <h4>{step}</h4>

                                        <p>
                                            {index < progress
                                                ? "Completed"
                                                : index === progress
                                                ? "Current Status"
                                                : "Pending"}
                                        </p>

                                    </div>

                                ))}

                            </div>

                        </div>

                        {/* ORDER FOOTER */}

                        <div className="order-footer">

                            <div>
                                <p>Order Information</p>
                                <h4>#{i.OrderId}</h4>
                            </div>

                            <div>
                                <p>Payment Method</p>
                                <h4>{i.payment}</h4>
                            </div>

                            <div>
                                <p>Total Amount</p>
                                <h4>₹{i.OrderPrice}</h4>
                            </div>

                        </div>

                    </div>

                );

            })}

        </div>

    );

};

export default OrderTracking;
