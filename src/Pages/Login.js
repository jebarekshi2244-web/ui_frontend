import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import {
    FiUser,
    FiLock,
    FiMail,
    FiEye,
    FiEyeOff,
    FiShoppingBag
} from "react-icons/fi";

import "./Login.css";
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function Login() {

    const navigate = useNavigate();

    const [role, setRole] = useState("user");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                `${API_URL}/login`,
                {
                    email: email.trim(),
                    password
                }
            );

            const user = response.data;

            if (user.role !== role) {
                alert("Please select the correct login type!");
                return;
            }

            localStorage.setItem("token", user.token);
            localStorage.setItem("role", user.role);
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("name", user.name);

            alert("Login Successful!");

            if (user.role === "admin") {
                navigate("/admin", { replace: true });
            } else {
                navigate("/", { replace: true });
            }

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Invalid email or password!"
            );
        }
    };

    return (

        <div className="modern-login">

            {/* Left Side Image */}

          <div className="login-left">



    <div className="login-image-overlay"></div>

    <div className="login-left-content">

        <div className="login-brand">
            <FiShoppingBag />
            <span>SHOPPING ZONE</span>
        </div>

        <div className="login-hero-text">

            <p className="welcome-text">
                WELCOME TO OUR STORE
            </p>

            <h1>
                Everything You Love,
                <br />
                <span>All in One Place.</span>
            </h1>

            <p>
                Shop the latest trends, enjoy exclusive deals
                and experience a smarter way to shop.
            </p>

        </div>

        <div className="login-bottom-text">
            STYLE • QUALITY • SMART SHOPPING
        </div>

    </div>

</div>

            {/* Right Side Login Form */}

            <div className="login-right">

                <div className="login-form-container">

                    <div className="mobile-logo">
                        <FiShoppingBag />
                        <span>SHOPIFY</span>
                    </div>

                    <h2>Welcome Back!</h2>

                    <p className="login-subtitle">
                        Please enter your details to sign in.
                    </p>


                    {/* User and Admin Selection */}

                    <div className="login-role">

                        <button
                            type="button"
                            className={role === "user" ? "selected" : ""}
                            onClick={() => setRole("user")}
                        >
                            <FiUser />
                            User Login
                        </button>

                        <button
                            type="button"
                            className={role === "admin" ? "selected" : ""}
                            onClick={() => setRole("admin")}
                        >
                            <FiLock />
                            Admin Login
                        </button>

                    </div>


                    <form onSubmit={handleLogin}>

                        <label>Email Address</label>

                        <div className="login-input">

                            <FiMail />

                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />

                        </div>


                        <label>Password</label>

                        <div className="login-input">

                            <FiLock />

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            <span
                                className="password-eye"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <FiEyeOff /> : <FiEye />}
                            </span>

                        </div>


                        <button type="submit" className="modern-login-btn">
                            {role === "admin"
                                ? "Login as Admin"
                                : "Login as User"}
                        </button>

                    </form>


                    <div className="register-section">

                        <p>
                            Don't have an account?
                            <Link to="/register"> Create Account</Link>
                        </p>

                    </div>

                    <div className="login-footer">
                        © 2026 SHOPIFY. ALL RIGHTS RESERVED.
                    </div>

                </div>

            </div>

        </div>

    );
}

export default Login;