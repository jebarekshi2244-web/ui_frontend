import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

import { Box, Paper,Typography,  TextField, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, Alert,} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { FaRupeeSign } from "react-icons/fa";
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API_URL}/addProduct`);
      setProducts(res.data);
      setError("");
    } catch (err) {
      console.log(err);
      setError("Could not load products. Is the server running?");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (confirmDelete) {
      try {
        await axios.delete(`${API_URL}/addProduct/${id}`);
        alert("Product deleted successfully!");
        fetchProducts();
      } catch (err) {
        console.log(err);
        alert("Unable to delete product");
      }
    }
  };

  const handleEdit = (product) => {
    navigate("/add-product", {
      state: { product },
    });
  };

  const filteredProducts = products.filter((product) => {
    const searchValue = search.toLowerCase().trim();

    return (
      product.name?.toLowerCase().includes(searchValue) ||
      product.category?.toLowerCase().includes(searchValue) ||
      product.price?.toString().includes(searchValue) ||
      product.discountedPrice?.toString().includes(searchValue)
    );
  });

 
  const lowStock = products.filter(
    (product) => Number(product.stock) <= 10
  ).length;

  return (
    <Box
      sx={{
        backgroundColor: "#f1f2f5",
        minHeight: "100vh",
        p: { xs: 2, md: 3 },
        boxSizing: "border-box",
      }} >
 
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mb: 3,
        }}>
        <Typography variant="h4" fontWeight="bold" color="#202938">
          Dashboard
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            flexWrap: "wrap",
            width: { xs: "100%", sm: "auto" },
          }} >
          <TextField
            size="small"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{
              width: { xs: "100%", sm: 250 },
              "& .MuiOutlinedInput-root": {
                backgroundColor: "#fff",
                borderRadius: 2,
              },
            }}/>

          <Button
            variant="contained"
            onClick={() => navigate("/add-product")}
            sx={{
              backgroundColor: "#5145e5",
              "&:hover": { backgroundColor: "#4338ca" },
              textTransform: "none",
              fontWeight: "bold",
              height: 40,
              px: 2.5,
              borderRadius: 2,
              boxShadow: "none",
              whiteSpace: "nowrap",
            }} >
            Add Product
          </Button>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
          {error}
        </Alert>
      )}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(4, 1fr)",
          },
          gap: 2,
          mb: 3,
        }}
      >
        <Paper elevation={0} sx={{ p: 3, borderRadius: 3 }}>
          <Typography variant="body2" color="text.secondary" mb={1}>
            Total Products
          </Typography>
          <Typography variant="h4" fontWeight="bold" color="#202938">
            {products.length}
          </Typography>
        </Paper>

        <Paper elevation={0} sx={{ p: 3, borderRadius: 3 }}>
          <Typography variant="body2" color="text.secondary" mb={1}>
            Orders
          </Typography>
          <Typography variant="h4" fontWeight="bold" color="#202938">
            --
          </Typography>
        </Paper>

        <Paper elevation={0} sx={{ p: 3, borderRadius: 3 }}>
          <Typography variant="body2" color="text.secondary" mb={1}>
            Revenue
          </Typography>
          <Typography variant="h4" fontWeight="bold" color="#202938">
            --
          </Typography>
        </Paper>

        <Paper elevation={0} sx={{ p: 3, borderRadius: 3 }}>
          <Typography variant="body2" color="text.secondary" mb={1}>
            Low Stock
          </Typography>
          <Typography
            variant="h4"
            fontWeight="bold"
            color={lowStock > 0 ? "error.main" : "#202938"}>
            {lowStock}
          </Typography>
        </Paper>
      </Box>

      <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, borderRadius: 3 }}>
        <Typography variant="h6" fontWeight="bold" color="#202938" mb={2}>
          Recent Products
        </Typography>

        <TableContainer sx={{ overflowX: "auto" }}>
          <Table sx={{ minWidth: 700 }}>
            <TableHead sx={{ backgroundColor: "#f8f9fb" }}>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold", color: "#374151" }}>
                  Name
                </TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "#374151" }}>
                  Category
                </TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "#374151" }}>
                  Price
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "bold", color: "#374151" }}>
                  Stock
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "bold", color: "#374151" }}>
                  Rating
                </TableCell>
                <TableCell
                  align="right"
                  sx={{ fontWeight: "bold", color: "#374151" }}>
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <TableRow
                    key={product._id}
                    hover
                    sx={{ "&:last-child td": { borderBottom: 0 } }}>
                    <TableCell>
                      <Typography fontWeight={500} color="#202938">
                        {product.name}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ textTransform: "capitalize" }}>
                      {product.category}
                    </TableCell>

                    <TableCell>
                      <Box
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 0.25,
                          whiteSpace: "nowrap",
                        }}>
                        <FaRupeeSign size={13} />
                        {product.price}
                      </Box>
                    </TableCell>

                    <TableCell align="center">
                      <Chip
                        label={product.stock}
                        size="small"
                        color={Number(product.stock) <= 10 ? "error" : "success"}
                        sx={{ minWidth: 44, fontWeight: 500 }} />
                    </TableCell>

                    <TableCell align="center">
                      <Box
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 0.5,
                          whiteSpace: "nowrap",
                        }}>
                        <span>⭐</span>
                        {product.ratings}
                      </Box>
                    </TableCell>

                    <TableCell align="right">
                      <Box
                        sx={{
                          display: "inline-flex",
                          justifyContent: "flex-end",
                          alignItems: "center",
                          gap: 1,
                        }} >
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<EditIcon />}
                          onClick={() => handleEdit(product)}
                          sx={{
                            textTransform: "none",
                            color: "#5145e5",
                            borderColor: "#5145e5",
                            "&:hover": {
                              borderColor: "#4338ca",
                              backgroundColor: "rgba(81, 69, 229, 0.06)",
                            },
                          }} > Edit</Button>

                        <Button
                          variant="outlined"
                          color="error"
                          size="small"
                          startIcon={<DeleteIcon />}
                          onClick={() => handleDelete(product._id)}
                          sx={{ textTransform: "none" }}>
                          Delete
                        </Button>
                      </Box>
                    </TableCell>
                  </TableRow>
                )) ) : (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                    <Typography color="text.secondary">
                      No products found.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default AdminDashboard;