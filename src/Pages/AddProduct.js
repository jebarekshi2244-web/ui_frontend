import React,{useState,useEffect} from "react";
import {useLocation ,useNavigate} from "react-router-dom";
import axios from "axios"
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './AddProduct.css'

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";
const AddProduct=()=>{
    const location = useLocation();
    const navigate = useNavigate();
    
    const editProduct = location.state?.product;
    const id = editProduct?._id;


    const emptyProduct = {
    name: "",
    category: "",
    price: "",
    discountedPrice: "",
    offerPercentage: "",
    ratings: "",
    ratingUsers: "",
    image: "",
    description: "",
    stock: "",
    };

    useEffect(() => {
  if (editProduct) {
    setProduct({
      name: editProduct.name || "",
      category: editProduct.category || "",
      price: editProduct.price || "",
      discountedPrice: editProduct.discountedPrice || "",
      offerPercentage: editProduct.offerPercentage || "",
      ratings: editProduct.ratings || "",
      ratingUsers: editProduct.ratingUsers || "",
      image: editProduct.image || "",
      description: editProduct.description || "",
      stock: editProduct.stock || "",
    });
  }
}, [editProduct]);
   const clearForm = () => {
  Object.keys(emptyProduct).forEach((key) => {
    sessionStorage.removeItem(key);
  });
  setProduct(emptyProduct);
   };

    const[Product,setProduct]=useState(
        {
            name:sessionStorage.getItem("name")||"",
            category:sessionStorage.getItem("category")||"",
            price:sessionStorage.getItem("price")||"",
            discountedPrice:sessionStorage.getItem("discountedPrice")||"",
            offerPercentage:sessionStorage.getItem("offerPercentage")||"",
            ratings:sessionStorage.getItem("ratings")||"",
            ratingUsers: sessionStorage.getItem("ratingUsers") || "",
            image:sessionStorage.getItem("image")||"",
            description:sessionStorage.getItem("description")||"",
            stock:sessionStorage.getItem("stock")||"",
        }
    )
    const handleChange=(e)=>{
        setProduct({...Product,
        [e.target.name]:e.target.value})
        sessionStorage.setItem(e.target.name,e.target.value)
        console.log(Product)
    }
    const handleSubmit=()=>{
       axios.post(`${API_URL}/addProduct`,Product)
       clearForm();
       navigate("/admin");
    }
    const handleUpdate=async()=>{
        await axios.put(`${API_URL}/addProduct/${id}`,Product)
        clearForm();
        navigate("/admin")
    }
    return (
        <>
        <div className="addProductPage">
            <div className="formCard">
                <h2 className="formTitle">Manage Product</h2>
         <form className="productForm">
        <TextField onChange={handleChange} name="name" label="product-name" value={Product.name}/>
        <TextField onChange={handleChange} name="category" label="Category" value={Product.category}/>
        <TextField onChange={handleChange} name="price" label="Price" value={Product.price}/>
        <TextField onChange={handleChange} name="discountedPrice" label="DiscountedPrice" value={Product.discountedPrice}/>
        <TextField onChange={handleChange} name="offerPercentage"label="OfferPercentage" value={Product.offerPercentage}/>
      

            <TextField onChange={handleChange} name="ratings" label="Ratings" value={Product.ratings}/> 
            <TextField onChange={handleChange} name="ratingUsers" label="ratingUsers" value={Product.ratingUsers}/> 
            <TextField onChange={handleChange} name="image" label="Image" value={Product.image}/> 
            <TextField onChange={handleChange} name="description" label="Description" value={Product.description}/> 
            <TextField onChange={handleChange} name="stock" label="Stock" value={Product.stock}/>
           <div className="formButtons">
            <Button variant="contained" onClick={handleSubmit}>Add Product</Button>
            <Button variant="contained" onClick={handleUpdate}>Update Product</Button>
            </div>
        </form>
        </div>
        </div>
        </>
    )
}

export default AddProduct