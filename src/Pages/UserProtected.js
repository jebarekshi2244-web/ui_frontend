import React from "react";
import { Navigate } from "react-router-dom";

function UserProtected({ children }) {

    const role = localStorage.getItem("role");
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (
        isLoggedIn !== "true" ||
        (role !== "user" && role !== "admin")
    ) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default UserProtected;