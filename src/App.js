import './App.css';
import React from 'react';

import Header from './Header';
import Home from './Pages/Home';
import Shop from './Pages/Shop';
import Category from './Pages/Category';

import { Routes, Route } from "react-router-dom";

import AddProduct from './Pages/AddProduct';
import AdminDashboard from './AdminDashboard';
import Footer from './Footer';

import ProductDetails from './Pages/ProductDetails';
import Checkout from './Pages/CheckOut';
import OrderSuccess from './Pages/OrderSuccess';
import Ordertracking from './Ordertracking';

import Cart from './Pages/Cart';
import Wishlist from "./Pages/Wishlist";

import Login from "./Pages/Login";
import AdminProtected from "./Pages/AdminProtected";
import UserProtected from "./Pages/UserProtected";
import Register from "./Pages/Register";

function App() {
    return (
        <div>
            <Header />

            <Routes>

                {/* Login and Register */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Admin Routes */}
                <Route
                    path="/admin"
                    element={
                        <AdminProtected>
                            <AdminDashboard />
                        </AdminProtected>
                    }
                />

                <Route
                    path="/add-product"
                    element={
                        <AdminProtected>
                            <AddProduct />
                        </AdminProtected>
                    }
                />

                {/* User Routes */}
                <Route
                    path="/"
                    element={
                        <UserProtected>
                            <Home />
                        </UserProtected>
                    }
                />

                <Route
                    path="/shop"
                    element={
                        <UserProtected>
                            <Shop />
                        </UserProtected>
                    }
                />

                <Route
                    path="/category"
                    element={
                        <UserProtected>
                            <Category />
                        </UserProtected>
                    }
                />

                <Route
                    path="/product-details"
                    element={
                        <UserProtected>
                            <ProductDetails />
                        </UserProtected>
                    }
                />

                <Route
                    path="/checkout"
                    element={
                        <UserProtected>
                            <Checkout />
                        </UserProtected>
                    }
                />

                <Route
                    path="/order-success"
                    element={
                        <UserProtected>
                            <OrderSuccess />
                        </UserProtected>
                    }
                />

                <Route
                    path="/order-tracking"
                    element={
                        <UserProtected>
                            <Ordertracking />
                        </UserProtected>
                    }
                />

                <Route
                    path="/cart"
                    element={
                        <UserProtected>
                            <Cart />
                        </UserProtected>
                    }
                />

                <Route
                    path="/wishlist"
                    element={
                        <UserProtected>
                            <Wishlist />
                        </UserProtected>
                    }
                />

            </Routes>

            <Footer />
        </div>
    );
}

export default App;