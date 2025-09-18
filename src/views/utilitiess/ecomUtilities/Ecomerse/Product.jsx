
// // // import React, { useState, useEffect } from "react";
// // // import {
// // //   Container,
// // //   Typography,
// // //   TextField,
// // //   Button,
// // //   Grid,
// // //   Paper,
// // //   Table,
// // //   TableHead,
// // //   TableRow,
// // //   TableCell,
// // //   TableBody,
// // //   IconButton,
// // //   Dialog,
// // //   DialogTitle,
// // //   DialogContent,
// // //   DialogActions,
// // //   FormControl,
// // //   InputLabel,
// // //   Select,
// // //   MenuItem,
// // // } from "@mui/material";
// // // import { Edit, Delete } from "@mui/icons-material";
// // // import {
// // //   fetchProductData,
// // //   addProdData,
// // //   updatedProduct,
// // //   deleteProduct,
// // // } from "views/API/ProductApi";
// // // import { fetchCatergoryData } from "views/API/CategoryApi";

// // // const user = JSON.parse(sessionStorage.getItem("user"));
// // // const headers = {
// // //   "Content-Type": "application/json",
// // //   Authorization: "Bearer " + (user?.accessToken || ""),
// // // };

// // // export default function Product() {
// // //   const [products, setProducts] = useState([]);
// // //   const [categories, setCategories] = useState([]);
// // //   const [formData, setFormData] = useState({
// // //     productId: "",
// // //     productName: "",
// // //     productMrp: "",
// // //     sellingcost: "",
// // //     discount: "",
// // //     gst: "",
// // //     cgst: "",
// // //     sgst: "",
// // //     specification: "",
// // //     productPic: "",
// // //     productPicPath: "",
// // //     categoryId: "",
// // //     categoryName: "",
// // //   });
// // //   const [errors, setErrors] = useState({});
// // //   const [open, setOpen] = useState(false);
// // //   const [editMode, setEditMode] = useState(false);

// // //   useEffect(() => {
// // //     fetchProducts();
// // //     fetchAllCategories();
// // //   }, []);

// // //   const fetchProducts = async () => {
// // //     try {
// // //       const res = await fetchProductData(headers);
// // //       const data = res?.data?.content || res?.data || [];
// // //       setProducts(data);
// // //     } catch (err) {
// // //       console.error("Error fetching products:", err);
// // //     }
// // //   };

// // //   const fetchAllCategories = async () => {
// // //     try {
// // //       const res = await fetchCatergoryData(headers);
// // //       const data = res?.data?.content || res?.data || [];
// // //       setCategories(data);
// // //     } catch (err) {
// // //       console.error("Error fetching categories:", err);
// // //     }
// // //   };

// // //   const handleChange = (e) => {
// // //     setFormData({ ...formData, [e.target.name]: e.target.value });
// // //     setErrors({ ...errors, [e.target.name]: "" });
// // //   };

// // //   const handleCategoryChange = (e) => {
// // //     const selectedCat = categories.find(
// // //       (cat) => cat.categoryId === e.target.value
// // //     );
// // //     setFormData({
// // //       ...formData,
// // //       categoryId: selectedCat?.categoryId || "",
// // //       categoryName: selectedCat?.categoryName || "",
// // //     });
// // //     setErrors({ ...errors, categoryId: "" });
// // //   };

// // //   const handleOpen = () => {
// // //     setFormData({
// // //       productId: "",
// // //       productName: "",
// // //       productMrp: "",
// // //       sellingcost: "",
// // //       discount: "",
// // //       gst: "",
// // //       cgst: "",
// // //       sgst: "",
// // //       specification: "",
// // //       productPic: "",
// // //       productPicPath: "",
// // //       categoryId: "",
// // //       categoryName: "",
// // //     });
// // //     setEditMode(false);
// // //     setErrors({});
// // //     setOpen(true);
// // //   };

// // //   const handleEdit = (product) => {
// // //     setFormData({
// // //       productId: product.productId,
// // //       productName: product.productName,
// // //       productMrp: product.productMrp,
// // //       sellingcost: product.sellingcost,
// // //       discount: product.discount,
// // //       gst: product.gst,
// // //       cgst: product.cgst,
// // //       sgst: product.sgst,
// // //       specification: product.specification,
// // //       productPic: product.productPic,
// // //       productPicPath: product.productPicPath,
// // //       categoryId: product.productCategoryDto?.categoryId,
// // //       categoryName: product.productCategoryDto?.categoryName,
// // //     });
// // //     setEditMode(true);
// // //     setErrors({});
// // //     setOpen(true);
// // //   };

// // //   const handleClose = () => {
// // //     setOpen(false);
// // //   };

// // //   const handleSubmit = async () => {
// // //     if (!formData.productName) {
// // //       setErrors({ productName: "Product name is required" });
// // //       return;
// // //     }
// // //     if (!formData.categoryId) {
// // //       setErrors({ categoryId: "Category is required" });
// // //       return;
// // //     }

// // //     const now = new Date().toISOString();
// // //     const payload = {
// // //       cgst: Number(formData.cgst) || 0,
// // //       discount: Number(formData.discount) || 0,
// // //       gst: Number(formData.gst) || 0,
// // //       sgst: Number(formData.sgst) || 0,
// // //       insertedDate: now,
// // //       updatedDate: now,
// // //       productCategoryDto: {
// // //         categoryId: formData.categoryId,
// // //         categoryName: formData.categoryName,
// // //       },
// // //       productId: formData.productId || 0,
// // //       productMrp: Number(formData.productMrp) || 0,
// // //       productName: formData.productName,
// // //       productPic: formData.productPic,
// // //       productPicPath: formData.productPicPath,
// // //       sellingcost: Number(formData.sellingcost) || 0,
// // //       specification: formData.specification || "",
// // //       createdBy: {
// // //         fullName: user?.fullName || "",
// // //         mobileNumber: user?.mobileNumber || "",
// // //         userId: user?.userId || 0,
// // //         userName: user?.userName || "",
// // //       },
// // //       updatedBy: {
// // //         fullName: user?.fullName || "",
// // //         mobileNumber: user?.mobileNumber || "",
// // //         userId: user?.userId || 0,
// // //         userName: user?.userName || "",
// // //       },
// // //     };

// // //     try {
// // //       if (editMode) {
// // //         await updatedProduct(headers, payload);
// // //       } else {
// // //         await addProdData(payload, headers);
// // //       }

// // //       fetchProducts();
// // //       handleClose();
// // //     } catch (err) {
// // //       console.error("Error saving product:", err);
// // //     }
// // //   };

// // //   const handleDelete = async (id) => {
// // //     try {
// // //       await deleteProduct(headers, id);
// // //       fetchProducts();
// // //     } catch (err) {
// // //       console.error("Error deleting product:", err);
// // //     }
// // //   };

// // //   return (
// // //     <Container>
// // //       <Typography variant="h4" gutterBottom>
// // //         Product Management
// // //       </Typography>

// // //       <Button variant="contained" color="primary" onClick={handleOpen}>
// // //         Add Product
// // //       </Button>

// // //       <Paper style={{ marginTop: 20, overflowX: "auto" }}>
// // //         <Table size="small">
// // //           <TableHead>
// // //             <TableRow>
// // //               <TableCell>Product ID</TableCell>
// // //               <TableCell>Name</TableCell>
// // //               <TableCell>MRP</TableCell>
// // //               <TableCell>Selling Cost</TableCell>
// // //               <TableCell>Discount</TableCell>
// // //               <TableCell>GST</TableCell>
// // //               <TableCell>CGST</TableCell>
// // //               <TableCell>SGST</TableCell>
// // //               <TableCell>Specification</TableCell>
// // //               <TableCell>Product Pic</TableCell>
// // //               <TableCell>Product Pic Path</TableCell>
// // //               <TableCell>Category ID</TableCell> {/* Added */}
// // //               <TableCell>Category</TableCell>
// // //               <TableCell>Inserted Date</TableCell>
// // //               <TableCell>Actions</TableCell>
// // //             </TableRow>
// // //           </TableHead>
// // //           <TableBody>
// // //             {products.map((product) => (
// // //               <TableRow key={product.productId}>
// // //                 <TableCell>{product.productId}</TableCell>
// // //                 <TableCell>{product.productName}</TableCell>
// // //                 <TableCell>{product.productMrp}</TableCell>
// // //                 <TableCell>{product.sellingcost}</TableCell>
// // //                 <TableCell>{product.discount}</TableCell>
// // //                 <TableCell>{product.gst}</TableCell>
// // //                 <TableCell>{product.cgst}</TableCell>
// // //                 <TableCell>{product.sgst}</TableCell>
// // //                 <TableCell>{product.specification}</TableCell>
// // //                 <TableCell>
// // //                   {product.productPicPath ? (
// // //                     <img
// // //                       src={product.productPicPath}
// // //                       alt={product.productName}
// // //                       style={{ maxWidth: 80, maxHeight: 80, objectFit: "cover" }}
// // //                     />
// // //                   ) : (
// // //                     product.productPic
// // //                   )}
// // //                 </TableCell>
// // //                 <TableCell>{product.productPic}</TableCell>
// // //                 <TableCell>{product.productCategoryDto?.categoryId}</TableCell> {/* Added */}
// // //                 <TableCell>{product.productCategoryDto?.categoryName}</TableCell>
// // //                 <TableCell>
// // //                   {product.insertedDate
// // //                     ? new Date(product.insertedDate).toLocaleDateString()
// // //                     : ""}
// // //                 </TableCell>
// // //                 <TableCell>
// // //                   <IconButton onClick={() => handleEdit(product)}>
// // //                     <Edit />
// // //                   </IconButton>
// // //                   <IconButton onClick={() => handleDelete(product.productId)}>
// // //                     <Delete />
// // //                   </IconButton>
// // //                 </TableCell>
// // //               </TableRow>
// // //             ))}
// // //           </TableBody>
// // //         </Table>
// // //       </Paper>

// // //       {/* Dialog Form */}
// // //       <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
// // //         <DialogTitle>{editMode ? "Edit Product" : "Add Product"}</DialogTitle>
// // //         <DialogContent>
// // //           <Grid container spacing={2} sx={{ mt: 1 }}>
// // //             <Grid item xs={12} sm={6}>
// // //               <TextField
// // //                 label="Product Name"
// // //                 name="productName"
// // //                 value={formData.productName}
// // //                 onChange={handleChange}
// // //                 error={!!errors.productName}
// // //                 helperText={errors.productName}
// // //                 fullWidth
// // //               />
// // //             </Grid>
// // //             <Grid item xs={12} sm={6}>
// // //               <TextField
// // //                 label="Product MRP"
// // //                 name="productMrp"
// // //                 type="number"
// // //                 value={formData.productMrp}
// // //                 onChange={handleChange}
// // //                 fullWidth
// // //               />
// // //             </Grid>
// // //             <Grid item xs={12} sm={6}>
// // //               <TextField
// // //                 label="Selling Cost"
// // //                 name="sellingcost"
// // //                 type="number"
// // //                 value={formData.sellingcost}
// // //                 onChange={handleChange}
// // //                 fullWidth
// // //               />
// // //             </Grid>
// // //             <Grid item xs={12} sm={6}>
// // //               <TextField
// // //                 label="Discount"
// // //                 name="discount"
// // //                 type="number"
// // //                 value={formData.discount}
// // //                 onChange={handleChange}
// // //                 fullWidth
// // //               />
// // //             </Grid>
// // //             <Grid item xs={12} sm={4}>
// // //               <TextField
// // //                 label="GST"
// // //                 name="gst"
// // //                 type="number"
// // //                 value={formData.gst}
// // //                 onChange={handleChange}
// // //                 fullWidth
// // //               />
// // //             </Grid>
// // //             <Grid item xs={12} sm={4}>
// // //               <TextField
// // //                 label="CGST"
// // //                 name="cgst"
// // //                 type="number"
// // //                 value={formData.cgst}
// // //                 onChange={handleChange}
// // //                 fullWidth
// // //               />
// // //             </Grid>
// // //             <Grid item xs={12} sm={4}>
// // //               <TextField
// // //                 label="SGST"
// // //                 name="sgst"
// // //                 type="number"
// // //                 value={formData.sgst}
// // //                 onChange={handleChange}
// // //                 fullWidth
// // //               />
// // //             </Grid>
// // //             <Grid item xs={12}>
// // //               <TextField
// // //                 label="Specification"
// // //                 name="specification"
// // //                 value={formData.specification}
// // //                 onChange={handleChange}
// // //                 fullWidth
// // //               />
// // //             </Grid>
// // //             <Grid item xs={12}>
// // //               <TextField
// // //                 label="Product Pic"
// // //                 name="productPic"
// // //                 value={formData.productPic}
// // //                 onChange={handleChange}
// // //                 fullWidth
// // //               />
// // //             </Grid>
// // //             <Grid item xs={12}>
// // //               <TextField
// // //                 label="Product Pic Path (URL)"
// // //                 name="productPicPath"
// // //                 value={formData.productPicPath}
// // //                 onChange={handleChange}
// // //                 fullWidth
// // //               />
// // //             </Grid>
// // //             <Grid item xs={12}>
// // //               <FormControl fullWidth error={!!errors.categoryId}>
// // //                 <InputLabel>Category</InputLabel>
// // //                 <Select
// // //                   value={formData.categoryId}
// // //                   onChange={handleCategoryChange}
// // //                   label="Category"
// // //                 >
// // //                   {categories.map((category) => (
// // //                     <MenuItem
// // //                       key={category.categoryId}
// // //                       value={category.categoryId}
// // //                     >
// // //                       {category.categoryName}
// // //                     </MenuItem>
// // //                   ))}
// // //                 </Select>
// // //                 {errors.categoryId && (
// // //                   <Typography color="error" variant="caption">
// // //                     {errors.categoryId}
// // //                   </Typography>
// // //                 )}
// // //               </FormControl>
// // //             </Grid>
// // //           </Grid>
// // //         </DialogContent>
// // //         <DialogActions>
// // //           <Button onClick={handleClose}>Cancel</Button>
// // //           <Button variant="contained" color="primary" onClick={handleSubmit}>
// // //             {editMode ? "Update" : "Save"}
// // //           </Button>
// // //         </DialogActions>
// // //       </Dialog>
// // //     </Container>
// // //   );
// // // }



// // import React, { useState, useEffect } from "react";
// // import {
// //   Box, Button, Grid, IconButton, Dialog, DialogTitle, DialogActions,
// //   TextField, Table, TableBody, TableCell, TableContainer, TableHead,
// //   TablePagination, TableRow, Paper, ToggleButtonGroup, ToggleButton,
// //   MenuItem, FormControl, InputLabel, Select, Typography
// // } from "@mui/material";
// // import { Edit, DeleteForever, Add, ViewList, ViewModule } from "@mui/icons-material";
// // import moment from "moment";
// // import MainCard from "ui-component/cards/MainCard";

// // import {
// //   fetchProductData,
// //   addProdData,
// //   updatedProduct,
// //   deleteProduct,
// // } from "views/API/ProductApi";
// // import { fetchCatergoryData } from "views/API/CategoryApi";

// // import ProductCards from "./ProductCards";

// // const columns = [
// //   { id: "productId", label: "ID" },
// //   { id: "productName", label: "Name" },
// //   { id: "productMrp", label: "MRP" },
// //   { id: "sellingcost", label: "Selling Cost" },
// //   { id: "discount", label: "Discount" },
// //   { id: "gst", label: "GST" },
// //   { id: "cgst", label: "CGST" },
// //   { id: "sgst", label: "SGST" },
// //   { id: "specification", label: "Specification" },
// //   { id: "productPic", label: "Image Name" },
// //   { id: "productPicPath", label: "Image Path" },
// //   { id: "categoryName", label: "Category" },
// //   { id: "insertedDate", label: "Created Date" },
// //   { id: "actions", label: "Actions" },
// // ];

// // const Product = () => {
// //   const [products, setProducts] = useState([]);
// //   const [categories, setCategories] = useState([]);
// //   const [open, setOpen] = useState(false);
// //   const [editMode, setEditMode] = useState(false);
// //   const [productId, setProductId] = useState(null);
// //   const [viewMode, setViewMode] = useState("list");
// //   const [page, setPage] = useState(0);
// //   const [rowsPerPage, setRowsPerPage] = useState(10);
// //   const [formData, setFormData] = useState({
// //     productName: "",
// //     productMrp: "",
// //     sellingcost: "",
// //     discount: "",
// //     gst: "",
// //     cgst: "",
// //     sgst: "",
// //     specification: "",
// //     productPic: "",
// //     productPicPath: "",
// //     categoryId: "",
// //     categoryName: "",
// //   });
// //   const [errors, setErrors] = useState({});

// //   const user = JSON.parse(sessionStorage.getItem("user"));
// //   const headers = {
// //     "Content-Type": "application/json",
// //     Authorization: "Bearer " + (user?.accessToken || ""),
// //   };

// //   const validate = () => {
// //     const required = ["productName", "productMrp", "sellingcost", "categoryId"];
// //     const errs = {};
// //     required.forEach((f) => {
// //       if (!formData[f]) errs[f] = "This field is required";
// //     });
// //     return errs;
// //   };

// //   const fetchAllProducts = async () => {
// //     try {
// //       const res = await fetchProductData(headers);
// //       const data = res?.data?.content || res?.data || [];
// //       const rows = data.map((p) => ({
// //         ...p,
// //         insertedDate: p.insertedDate ? moment(p.insertedDate).format("L") : "",
// //       }));
// //       setProducts(rows);
// //     } catch (err) {
// //       console.error("Error fetching products:", err);
// //     }
// //   };

// //   const fetchAllCategories = async () => {
// //     try {
// //       const res = await fetchCatergoryData(headers);
// //       const data = res?.data?.content || res?.data || [];
// //       setCategories(data);
// //     } catch (err) {
// //       console.error("Error fetching categories:", err);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchAllProducts();
// //     fetchAllCategories();
// //   }, []);

// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value });
// //     setErrors({ ...errors, [e.target.name]: "" });
// //   };

// //   const handleCategoryChange = (e) => {
// //     const selectedCat = categories.find((c) => c.categoryId === e.target.value);
// //     setFormData({
// //       ...formData,
// //       categoryId: selectedCat?.categoryId || "",
// //       categoryName: selectedCat?.categoryName || "",
// //     });
// //     setErrors({ ...errors, categoryId: "" });
// //   };

// //   const handleSave = async (e) => {
// //     e.preventDefault();
// //     const validationErrors = validate();
// //     if (Object.keys(validationErrors).length > 0) {
// //       setErrors(validationErrors);
// //       return;
// //     }

// //     const now = new Date().toISOString();
// //     const payload = {
// //       ...formData,
// //       productId: editMode ? productId : 0,
// //       productMrp: Number(formData.productMrp) || 0,
// //       sellingcost: Number(formData.sellingcost) || 0,
// //       discount: Number(formData.discount) || 0,
// //       gst: Number(formData.gst) || 0,
// //       cgst: Number(formData.cgst) || 0,
// //       sgst: Number(formData.sgst) || 0,
// //       insertedDate: now,
// //       updatedDate: now,
// //       productCategoryDto: {
// //         categoryId: formData.categoryId,
// //         categoryName: formData.categoryName,
// //       },
// //       createdBy: user,
// //       updatedBy: user,
// //     };

// //     try {
// //       if (editMode) {
// //         await updatedProduct(headers, payload);
// //       } else {
// //         await addProdData(payload, headers);
// //       }
// //       setFormData({
// //         productName: "",
// //         productMrp: "",
// //         sellingcost: "",
// //         discount: "",
// //         gst: "",
// //         cgst: "",
// //         sgst: "",
// //         specification: "",
// //         productPic: "",
// //         productPicPath: "",
// //         categoryId: "",
// //         categoryName: "",
// //       });
// //       setOpen(false);
// //       fetchAllProducts();
// //     } catch (err) {
// //       console.error("Error saving product:", err);
// //     }
// //   };

// //   const handleEdit = (prod) => {
// //     setProductId(prod.productId);
// //     setFormData({
// //       productName: prod.productName,
// //       productMrp: prod.productMrp,
// //       sellingcost: prod.sellingcost,
// //       discount: prod.discount,
// //       gst: prod.gst,
// //       cgst: prod.cgst,
// //       sgst: prod.sgst,
// //       specification: prod.specification,
// //       productPic: prod.productPic,
// //       productPicPath: prod.productPicPath,
// //       categoryId: prod.productCategoryDto?.categoryId,
// //       categoryName: prod.productCategoryDto?.categoryName,
// //     });
// //     setEditMode(true);
// //     setOpen(true);
// //   };

// //   const handleDelete = async (id) => {
// //     if (!window.confirm("Are you sure you want to delete this product?")) return;
// //     try {
// //       await deleteProduct(headers, id);
// //       fetchAllProducts();
// //     } catch (err) {
// //       console.error("Error deleting product:", err);
// //     }
// //   };

// //   return (
// //     <MainCard
// //       title={
// //         <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
// //           <span>Products</span>
// //           <Box display="flex" alignItems="center" gap={1}>
// //             <ToggleButtonGroup
// //               value={viewMode}
// //               exclusive
// //               onChange={(e, val) => val && setViewMode(val)}
// //               size="small"
// //             >
// //               <ToggleButton value="list"><ViewList /></ToggleButton>
// //               <ToggleButton value="card"><ViewModule /></ToggleButton>
// //             </ToggleButtonGroup>
// //             <Button
// //               variant="contained"
// //               onClick={() => {
// //                 setEditMode(false);
// //                 setFormData({
// //                   productName: "",
// //                   productMrp: "",
// //                   sellingcost: "",
// //                   discount: "",
// //                   gst: "",
// //                   cgst: "",
// //                   sgst: "",
// //                   specification: "",
// //                   productPic: "",
// //                   productPicPath: "",
// //                   categoryId: "",
// //                   categoryName: "",
// //                 });
// //                 setOpen(true);
// //               }}
// //             >
// //               Add <Add sx={{ ml: 1 }} />
// //             </Button>
// //           </Box>
// //         </Box>
// //       }
// //     >
// //       {viewMode === "list" ? (
// //         <Paper sx={{ width: "100%" }}>
// //           <TableContainer>
// //             <Table stickyHeader>
// //               <TableHead>
// //                 <TableRow>
// //                   {columns.map((col) => (
// //                     <TableCell key={col.id} style={{ fontWeight: 600 }}>{col.label}</TableCell>
// //                   ))}
// //                 </TableRow>
// //               </TableHead>
// //               <TableBody>
// //                 {products.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
// //                   <TableRow key={row.productId}>
// //                     {columns.map((col) =>
// //                       col.id === "actions" ? (
// //                         <TableCell key={col.id}>
// //                           <IconButton color="primary" onClick={() => handleEdit(row)}><Edit /></IconButton>
// //                           <IconButton color="error" onClick={() => handleDelete(row.productId)}><DeleteForever /></IconButton>
// //                         </TableCell>
// //                       ) : (
// //                         <TableCell key={col.id}>{row[col.id]}</TableCell>
// //                       )
// //                     )}
// //                   </TableRow>
// //                 ))}
// //               </TableBody>
// //             </Table>
// //           </TableContainer>
// //           <TablePagination
// //             rowsPerPageOptions={[10, 25]}
// //             count={products.length}
// //             rowsPerPage={rowsPerPage}
// //             page={page}
// //             onPageChange={(e, newPage) => setPage(newPage)}
// //             onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
// //           />
// //         </Paper>
// //       ) : (
// //         <ProductCards
// //           products={products}
// //           page={page}
// //           rowsPerPage={rowsPerPage}
// //           onEdit={handleEdit}
// //           onDelete={handleDelete}
// //         />
// //       )}

// //       {/* Dialog */}
// //       <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="md">
// //         <DialogTitle>{editMode ? "Edit Product" : "Add Product"}</DialogTitle>
// //         <Box component="form" onSubmit={handleSave} sx={{ p: 3 }}>
// //           <Grid container spacing={2}>
// //             <Grid item xs={6}><TextField fullWidth label="Product Name" name="productName" value={formData.productName} onChange={handleChange} error={!!errors.productName} helperText={errors.productName || ""} /></Grid>
// //             <Grid item xs={6}><TextField fullWidth label="MRP" type="number" name="productMrp" value={formData.productMrp} onChange={handleChange} error={!!errors.productMrp} helperText={errors.productMrp || ""} /></Grid>
// //             <Grid item xs={6}><TextField fullWidth label="Selling Cost" type="number" name="sellingcost" value={formData.sellingcost} onChange={handleChange} error={!!errors.sellingcost} helperText={errors.sellingcost || ""} /></Grid>
// //             <Grid item xs={6}><TextField fullWidth label="Discount" type="number" name="discount" value={formData.discount} onChange={handleChange} /></Grid>
// //             <Grid item xs={4}><TextField fullWidth label="GST" type="number" name="gst" value={formData.gst} onChange={handleChange} /></Grid>
// //             <Grid item xs={4}><TextField fullWidth label="CGST" type="number" name="cgst" value={formData.cgst} onChange={handleChange} /></Grid>
// //             <Grid item xs={4}><TextField fullWidth label="SGST" type="number" name="sgst" value={formData.sgst} onChange={handleChange} /></Grid>
// //             <Grid item xs={12}><TextField fullWidth label="Specification" name="specification" value={formData.specification} onChange={handleChange} /></Grid>
// //             <Grid item xs={6}><TextField fullWidth label="Product Pic" name="productPic" value={formData.productPic} onChange={handleChange} /></Grid>
// //             <Grid item xs={6}><TextField fullWidth label="Product Pic Path (URL)" name="productPicPath" value={formData.productPicPath} onChange={handleChange} /></Grid>
// //             <Grid item xs={12}>
// //               <FormControl fullWidth error={!!errors.categoryId}>
// //                 <InputLabel>Category</InputLabel>
// //                 <Select value={formData.categoryId} onChange={handleCategoryChange} label="Category">
// //                   {categories.map((c) => (
// //                     <MenuItem key={c.categoryId} value={c.categoryId}>{c.categoryName}</MenuItem>
// //                   ))}
// //                 </Select>
// //                 {errors.categoryId && <Typography color="error" variant="caption">{errors.categoryId}</Typography>}
// //               </FormControl>
// //             </Grid>
// //           </Grid>
// //           <DialogActions>
// //             <Button onClick={() => setOpen(false)}>Cancel</Button>
// //             <Button type="submit" variant="contained" color="primary">{editMode ? "Update" : "Save"}</Button>
// //           </DialogActions>
// //         </Box>
// //       </Dialog>
// //     </MainCard>
// //   );
// // };

// // export default Product;
// //working code
// // import React, { useState, useEffect } from "react";
// // import {
// //   Box, Button, Grid, IconButton, Dialog, DialogTitle, DialogActions,
// //   TextField, Table, TableBody, TableCell, TableContainer, TableHead,
// //   TablePagination, TableRow, Paper, ToggleButtonGroup, ToggleButton,
// //   MenuItem, FormControl, InputLabel, Select, Typography
// // } from "@mui/material";
// // import { Edit, DeleteForever, Add, ViewList, ViewModule } from "@mui/icons-material";
// // import moment from "moment";
// // import MainCard from "ui-component/cards/MainCard";

// // import {
// //   fetchProductData,
// //   addProdData,
// //   updatedProduct,
// //   deleteProduct
// // } from "views/API/ProductApi";
// // import { fetchCatergoryData } from "views/API/CategoryApi";

// // import ProductCards from "./ProductCards";

// // const columns = [
// //   { id: "productId", label: "ID" },
// //   { id: "productName", label: "Name" },
// //   { id: "productMrp", label: "MRP" },
// //   { id: "sellingcost", label: "Selling Cost" },
// //   { id: "discount", label: "Discount" },
// //   { id: "gst", label: "GST" },
// //   { id: "cgst", label: "CGST" },
// //   { id: "sgst", label: "SGST" },
// //   { id: "specification", label: "Specification" },
// //   { id: "productPic", label: "Image Name" },
// //   { id: "productPicPath", label: "Image Path" },
// //   { id: "categoryName", label: "Category" },
// //   { id: "insertedDate", label: "Created Date" },
// //   { id: "actions", label: "Actions" },
// // ];

// // const Product = () => {
// //   const [products, setProducts] = useState([]);
// //   const [categories, setCategories] = useState([]);
// //   const [open, setOpen] = useState(false);
// //   const [editMode, setEditMode] = useState(false);
// //   const [productId, setProductId] = useState(null);
// //   const [viewMode, setViewMode] = useState("list");
// //   const [page, setPage] = useState(0);
// //   const [rowsPerPage, setRowsPerPage] = useState(10);
// //   const [formData, setFormData] = useState({
// //     productId: "",
// //     productName: "",
// //     productMrp: "",
// //     sellingcost: "",
// //     discount: "",
// //     gst: "",
// //     cgst: "",
// //     sgst: "",
// //     specification: "",
// //     productPic: "",
// //     productPicPath: "",
// //     categoryId: "",
// //     categoryName: "",
// //   });
// //   const [errors, setErrors] = useState({});

// //   const user = JSON.parse(sessionStorage.getItem("user"));
// //   const headers = {
// //     "Content-Type": "application/json",
// //     Authorization: "Bearer " + (user?.accessToken || ""),
// //   };

// //   const validate = () => {
// //     const required = ["productName", "productMrp", "sellingcost", "categoryId"];
// //     const errs = {};
// //     required.forEach(f => {
// //       if (!formData[f]) errs[f] = "This field is required";
// //     });
// //     return errs;
// //   };

// //   const fetchAllProducts = async () => {
// //     try {
// //       const res = await fetchProductData(headers);
// //       const data = res?.data?.content || res?.data || [];
// //       const rows = data.map(p => ({
// //         ...p,
// //         insertedDate: p.insertedDate ? moment(p.insertedDate).format("L") : "",
// //         categoryName: p.productCategoryDto?.categoryName || "",
// //       }));
// //       setProducts(rows);
// //     } catch (err) {
// //       console.error("Error fetching products:", err);
// //     }
// //   };

// //   const fetchAllCategories = async () => {
// //     try {
// //       const res = await fetchCatergoryData(headers);
// //       const data = res?.data?.content || res?.data || [];
// //       setCategories(data);
// //     } catch (err) {
// //       console.error("Error fetching categories:", err);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchAllProducts();
// //     fetchAllCategories();
// //   }, []);

// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value });
// //     setErrors({ ...errors, [e.target.name]: "" });
// //   };

// //   const handleCategoryChange = (e) => {
// //     const selectedCat = categories.find(c => c.categoryId === e.target.value);
// //     setFormData({
// //       ...formData,
// //       categoryId: selectedCat?.categoryId || "",
// //       categoryName: selectedCat?.categoryName || "",
// //     });
// //     setErrors({ ...errors, categoryId: "" });
// //   };

// //   const handleSave = async (e) => {
// //     e.preventDefault();
// //     const validationErrors = validate();
// //     if (Object.keys(validationErrors).length > 0) {
// //       setErrors(validationErrors);
// //       return;
// //     }

// //     const now = new Date().toISOString();
// //     const payload = {
// //       ...formData,
// //       productId: editMode ? productId : 0,
// //       productMrp: Number(formData.productMrp) || 0,
// //       sellingcost: Number(formData.sellingcost) || 0,
// //       discount: Number(formData.discount) || 0,
// //       gst: Number(formData.gst) || 0,
// //       cgst: Number(formData.cgst) || 0,
// //       sgst: Number(formData.sgst) || 0,
// //       insertedDate: now,
// //       updatedDate: now,
// //       productCategoryDto: {
// //         categoryId: formData.categoryId,
// //         categoryName: formData.categoryName,
// //       },
// //       createdBy: user,
// //       updatedBy: user,
// //     };

// //     try {
// //       if (editMode) await updatedProduct(headers, payload);
// //       else await addProdData(payload, headers);

// //       setFormData({
// //         productId: "",
// //         productName: "",
// //         productMrp: "",
// //         sellingcost: "",
// //         discount: "",
// //         gst: "",
// //         cgst: "",
// //         sgst: "",
// //         specification: "",
// //         productPic: "",
// //         productPicPath: "",
// //         categoryId: "",
// //         categoryName: "",
// //       });
// //       setOpen(false);
// //       fetchAllProducts();
// //     } catch (err) {
// //       console.error("Error saving product:", err);
// //     }
// //   };

// //   const handleEdit = (prod) => {
// //     setProductId(prod.productId);
// //     setFormData({
// //       productId: prod.productId,
// //       productName: prod.productName,
// //       productMrp: prod.productMrp,
// //       sellingcost: prod.sellingcost,
// //       discount: prod.discount,
// //       gst: prod.gst,
// //       cgst: prod.cgst,
// //       sgst: prod.sgst,
// //       specification: prod.specification,
// //       productPic: prod.productPic,
// //       productPicPath: prod.productPicPath,
// //       categoryId: prod.productCategoryDto?.categoryId,
// //       categoryName: prod.productCategoryDto?.categoryName,
// //     });
// //     setEditMode(true);
// //     setOpen(true);
// //   };

// //   const handleDelete = async (id) => {
// //     if (!window.confirm("Are you sure you want to delete this product?")) return;
// //     try {
// //       await deleteProduct(headers, id);
// //       fetchAllProducts();
// //     } catch (err) {
// //       console.error("Error deleting product:", err);
// //     }
// //   };

// //   return (
// //     <MainCard
// //       title={
// //         <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
// //           <span>Products</span>
// //           <Box display="flex" alignItems="center" gap={1}>
// //             <ToggleButtonGroup
// //               value={viewMode}
// //               exclusive
// //               onChange={(e, val) => val && setViewMode(val)}
// //               size="small"
// //             >
// //               <ToggleButton value="list"><ViewList /></ToggleButton>
// //               <ToggleButton value="card"><ViewModule /></ToggleButton>
// //             </ToggleButtonGroup>
// //             <Button
// //               variant="contained"
// //               onClick={() => {
// //                 setEditMode(false);
// //                 setFormData({
// //                   productId: "",
// //                   productName: "",
// //                   productMrp: "",
// //                   sellingcost: "",
// //                   discount: "",
// //                   gst: "",
// //                   cgst: "",
// //                   sgst: "",
// //                   specification: "",
// //                   productPic: "",
// //                   productPicPath: "",
// //                   categoryId: "",
// //                   categoryName: "",
// //                 });
// //                 setOpen(true);
// //               }}
// //             >
// //               Add <Add sx={{ ml: 1 }} />
// //             </Button>
// //           </Box>
// //         </Box>
// //       }
// //     >
// //       {viewMode === "list" ? (
// //         <Paper sx={{ width: "100%" }}>
// //           <TableContainer>
// //             <Table stickyHeader>
// //               <TableHead>
// //                 <TableRow>
// //                   {columns.map(col => (
// //                     <TableCell key={col.id} style={{ fontWeight: 600 }}>{col.label}</TableCell>
// //                   ))}
// //                 </TableRow>
// //               </TableHead>
// //               <TableBody>
// //                 {products.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map(row => (
// //                   <TableRow key={row.productId}>
// //                     {columns.map(col =>
// //                       col.id === "actions" ? (
// //                         <TableCell key={col.id}>
// //                           <IconButton color="primary" onClick={() => handleEdit(row)}><Edit /></IconButton>
// //                           <IconButton color="error" onClick={() => handleDelete(row.productId)}><DeleteForever /></IconButton>
// //                         </TableCell>
// //                       ) : (
// //                         <TableCell key={col.id}>{row[col.id]}</TableCell>
// //                       )
// //                     )}
// //                   </TableRow>
// //                 ))}
// //               </TableBody>
// //             </Table>
// //           </TableContainer>
// //           <TablePagination
// //             rowsPerPageOptions={[10, 25]}
// //             count={products.length}
// //             rowsPerPage={rowsPerPage}
// //             page={page}
// //             onPageChange={(e, newPage) => setPage(newPage)}
// //             onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
// //           />
// //         </Paper>
// //       ) : (
// //         <ProductCards
// //           products={products}
// //           page={page}
// //           rowsPerPage={rowsPerPage}
// //            setPage={setPage}
// //   setRowsPerPage={setRowsPerPage}
// //           onEdit={handleEdit}
// //           onDelete={handleDelete}
// //         />
// //       )}

// //       {/* Dialog */}
// //       <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="md">
// //         <DialogTitle>{editMode ? "Edit Product" : "Add Product"}</DialogTitle>
// //         <Box component="form" onSubmit={handleSave} sx={{ p: 3 }}>
// //           <Grid container spacing={2}>
// //             <Grid item xs={6}><TextField fullWidth label="Product Name" name="productName" value={formData.productName} onChange={handleChange} error={!!errors.productName} helperText={errors.productName || ""} /></Grid>
// //             <Grid item xs={6}><TextField fullWidth label="MRP" type="number" name="productMrp" value={formData.productMrp} onChange={handleChange} error={!!errors.productMrp} helperText={errors.productMrp || ""} /></Grid>
// //             <Grid item xs={6}><TextField fullWidth label="Selling Cost" type="number" name="sellingcost" value={formData.sellingcost} onChange={handleChange} error={!!errors.sellingcost} helperText={errors.sellingcost || ""} /></Grid>
// //             <Grid item xs={6}><TextField fullWidth label="Discount" type="number" name="discount" value={formData.discount} onChange={handleChange} /></Grid>
// //             <Grid item xs={4}><TextField fullWidth label="GST" type="number" name="gst" value={formData.gst} onChange={handleChange} /></Grid>
// //             <Grid item xs={4}><TextField fullWidth label="CGST" type="number" name="cgst" value={formData.cgst} onChange={handleChange} /></Grid>
// //             <Grid item xs={4}><TextField fullWidth label="SGST" type="number" name="sgst" value={formData.sgst} onChange={handleChange} /></Grid>
// //             <Grid item xs={12}><TextField fullWidth label="Specification" name="specification" value={formData.specification} onChange={handleChange} /></Grid>
// //             <Grid item xs={6}><TextField fullWidth label="Product Pic" name="productPic" value={formData.productPic} onChange={handleChange} /></Grid>
// //             <Grid item xs={6}><TextField fullWidth label="Product Pic Path (URL)" name="productPicPath" value={formData.productPicPath} onChange={handleChange} /></Grid>
// //             <Grid item xs={12}>
// //               <FormControl fullWidth error={!!errors.categoryId}>
// //                 <InputLabel>Category</InputLabel>
// //                 <Select value={formData.categoryId} onChange={handleCategoryChange} label="Category">
// //                   {categories.map(c => (
// //                     <MenuItem key={c.categoryId} value={c.categoryId}>{c.categoryName}</MenuItem>
// //                   ))}
// //                 </Select>
// //                 {errors.categoryId && <Typography color="error" variant="caption">{errors.categoryId}</Typography>}
// //               </FormControl>
// //             </Grid>
// //           </Grid>
// //           <DialogActions>
// //             <Button onClick={() => setOpen(false)}>Cancel</Button>
// //             <Button type="submit" variant="contained" color="primary">{editMode ? "Update" : "Save"}</Button>
// //           </DialogActions>
// //         </Box>
// //       </Dialog>
// //     </MainCard>
// //   );
// // };

// // export default Product;





import React, { useState, useEffect, useRef } from "react";
import {
  Box, Button, Grid, IconButton, Dialog, DialogTitle, DialogActions,
  TextField, Table, TableBody, TableCell, TableContainer, TableHead,
  TablePagination, TableRow, Paper, ToggleButtonGroup, ToggleButton,
  MenuItem, FormControl, InputLabel, Select, Typography
} from "@mui/material";
import { Edit, DeleteForever, Add, ViewList, ViewModule } from "@mui/icons-material";
import moment from "moment";
import axios from "axios";
import MainCard from "ui-component/cards/MainCard";
import { BaseUrl } from "BaseUrl";

import {
  fetchProductData,
  addProdData,
  updatedProduct,
  deleteProduct
} from "views/API/ProductApi";
import { fetchCatergoryData } from "views/API/CategoryApi";
import ProductCards from "./ProductCards";

const columns = [
  { id: "productId", label: "ID" },
  { id: "productName", label: "Name" },
  { id: "productMrp", label: "MRP" },
  { id: "sellingcost", label: "Selling Cost" },
  { id: "discount", label: "Discount" },
  { id: "gst", label: "GST" },
  { id: "cgst", label: "CGST" },
  { id: "sgst", label: "SGST" },
  { id: "specification", label: "Specification" },
  { id: "productPicPath", label: "Image" },
  { id: "categoryName", label: "Category" },
  { id: "insertedDate", label: "Created Date" },
  { id: "actions", label: "Actions" },
];

const Product = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [productId, setProductId] = useState(null);
  const [viewMode, setViewMode] = useState("list");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [fileName, setFileName] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const inputRef = useRef(null);

  const [formData, setFormData] = useState({
    productId: "",
    productName: "",
    productMrp: "",
    sellingcost: "",
    discount: "",
    gst: "",
    cgst: "",
    sgst: "",
    specification: "",
    productPic: "",
    productPicPath: "",
    categoryId: "",
    categoryName: "",
  });
  const [errors, setErrors] = useState({});

  const user = JSON.parse(sessionStorage.getItem("user"));
  const headers = {
    "Content-Type": "application/json",
    Authorization: "Bearer " + (user?.accessToken || ""),
  };

  const ImageUrl = `${BaseUrl}/file/downloadFile/?filePath=`;

  // ✅ Validation
  const validate = () => {
    const required = ["productName", "productMrp", "sellingcost", "categoryId", "productPicPath"];
    const errs = {};
    required.forEach(f => {
      if (!formData[f]) errs[f] = "This field is required";
    });
    return errs;
  };

  // ✅ Fetch Products
  const fetchAllProducts = async () => {
    try {
      const res = await fetchProductData(headers);
      const data = res?.data?.content || res?.data || [];
      const rows = data.map(p => ({
        ...p,
        insertedDate: p.insertedDate ? moment(p.insertedDate).format("L") : "",
        categoryName: p.productCategoryDto?.categoryName || "",
        // keep ONLY url string, not <img>
        productPicPath: p.productPicPath ? ImageUrl + encodeURIComponent(p.productPicPath) : ""
      }));
      setProducts(rows);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  // ✅ Fetch Categories
  const fetchAllCategories = async () => {
    try {
      const res = await fetchCatergoryData(headers);
      const data = res?.data?.content || res?.data || [];
      setCategories(data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  useEffect(() => {
    fetchAllProducts();
    fetchAllCategories();
  }, []);

  // ✅ File Upload
  const onFileChange = (e) => {
    setFileName(e.target.files[0]?.name || "");
    setSelectedFile(e.target.files[0] || null);
  };

  const onFileUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      alert("Please select a file first");
      return;
    }
    const data = new FormData();
    data.append("file", selectedFile);

    try {
      const res = await axios.post(`${BaseUrl}/file/uploadFile`, data, {
        headers: {
          "content-type": "multipart/form-data",
          Authorization: "Bearer " + user.accessToken
        }
      });
      setFileName(res.data.fileName);
      setFormData({
        ...formData,
        productPic: res.data.fileName,
        productPicPath: res.data.fileDownloadUri
      });
      alert(res.data.message);
    } catch (error) {
      console.error("Error uploading file:", error);
    }
  };

  // ✅ Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    let updatedForm = { ...formData, [name]: value };

    if (name === "productMrp" || name === "discount") {
      const mrp = Number(name === "productMrp" ? value : updatedForm.productMrp) || 0;
      const discount = Number(name === "discount" ? value : updatedForm.discount) || 0;
      let sellingCost = mrp;

      if (discount > 0) sellingCost = mrp - (mrp * discount) / 100;
      updatedForm.sellingcost = sellingCost.toFixed(2);

      const gstRate = 18;
      const gstAmount = (sellingCost * gstRate) / 100;
      updatedForm.gst = gstAmount.toFixed(2);
      updatedForm.cgst = (gstAmount / 2).toFixed(2);
      updatedForm.sgst = (gstAmount / 2).toFixed(2);
    }

    setFormData(updatedForm);
    setErrors({ ...errors, [name]: "" });
  };

  const handleCategoryChange = (e) => {
    const selectedCat = categories.find(c => c.categoryId === e.target.value);
    setFormData({
      ...formData,
      categoryId: selectedCat?.categoryId || "",
      categoryName: selectedCat?.categoryName || "",
    });
    setErrors({ ...errors, categoryId: "" });
  };

  // ✅ Save Product
  const handleSave = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const now = new Date().toISOString();
    const payload = {
      ...formData,
      productId: editMode ? productId : 0,
      productMrp: Number(formData.productMrp) || 0,
      sellingcost: Number(formData.sellingcost) || 0,
      discount: Number(formData.discount) || 0,
      gst: Number(formData.gst) || 0,
      cgst: Number(formData.cgst) || 0,
      sgst: Number(formData.sgst) || 0,
      insertedDate: now,
      updatedDate: now,
      productCategoryDto: {
        categoryId: formData.categoryId,
        categoryName: formData.categoryName,
      },
      createdBy: user,
      updatedBy: user,
    };

    try {
      if (editMode) await updatedProduct(headers, payload);
      else await addProdData(payload, headers);

      setFormData({
        productId: "",
        productName: "",
        productMrp: "",
        sellingcost: "",
        discount: "",
        gst: "",
        cgst: "",
        sgst: "",
        specification: "",
        productPic: "",
        productPicPath: "",
        categoryId: "",
        categoryName: "",
      });
      setOpen(false);
      inputRef.current.value = null;
      fetchAllProducts();
    } catch (err) {
      console.error("Error saving product:", err);
    }
  };

  // ✅ Edit
  const handleEdit = (prod) => {
    setProductId(prod.productId);
    setFormData({
      productId: prod.productId,
      productName: prod.productName,
      productMrp: prod.productMrp,
      sellingcost: prod.sellingcost,
      discount: prod.discount,
      gst: prod.gst,
      cgst: prod.cgst,
      sgst: prod.sgst,
      specification: prod.specification,
      productPic: prod.productPic,
      productPicPath: prod.productPicPath,
      categoryId: prod.productCategoryDto?.categoryId,
      categoryName: prod.productCategoryDto?.categoryName,
    });
    setEditMode(true);
    setOpen(true);
  };

  // ✅ Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await deleteProduct(headers, id);
      fetchAllProducts();
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  return (
    <MainCard
      title={
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>Products</span>
          <Box display="flex" alignItems="center" gap={1}>
            <ToggleButtonGroup
              value={viewMode}
              exclusive
              onChange={(e, val) => val && setViewMode(val)}
              size="small"
            >
              <ToggleButton value="list"><ViewList /></ToggleButton>
              <ToggleButton value="card"><ViewModule /></ToggleButton>
            </ToggleButtonGroup>
            <Button
              variant="contained"
              onClick={() => {
                setEditMode(false);
                setFormData({
                  productId: "",
                  productName: "",
                  productMrp: "",
                  sellingcost: "",
                  discount: "",
                  gst: "",
                  cgst: "",
                  sgst: "",
                  specification: "",
                  productPic: "",
                  productPicPath: "",
                  categoryId: "",
                  categoryName: "",
                });
                setOpen(true);
              }}
            >
              Add <Add sx={{ ml: 1 }} />
            </Button>
          </Box>
        </Box>
      }
    >
      {viewMode === "list" ? (
        <Paper sx={{ width: "100%" }}>
          <TableContainer>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  {columns.map(col => (
                    <TableCell key={col.id} style={{ fontWeight: 600 }}>{col.label}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {products.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map(row => (
                  <TableRow key={row.productId}>
                    {columns.map(col =>
                      col.id === "actions" ? (
                        <TableCell key={col.id}>
                          <IconButton color="primary" onClick={() => handleEdit(row)}><Edit /></IconButton>
                          <IconButton color="error" onClick={() => handleDelete(row.productId)}><DeleteForever /></IconButton>
                        </TableCell>
                      ) : (
                        // <TableCell key={col.id}>
                        //   {col.id === "productPicPath" ? (
                        //     row.productPicPath ? (
                        //       <img
                        //         src={row.productPicPath}
                        //         alt={row.productPic || "product"}
                        //         style={{ width: 50, height: 50, objectFit: "contain" }}
                        //       />
                        //     ) : "No Image"
                        //   ) : (
                        //     row[col.id]
                        //   )}
                        // </TableCell>
                        <TableCell key={col.id}>
  {col.id === "productPicPath" ? (
    row.productPicPath ? (
      <img
        src={row.productPicPath}
        alt={row.productPic || "product"}
        style={{ width: 50, height: 50, objectFit: "contain" }}
      />
    ) : "No Image"
  ) : col.id === "specification" ? (
    row.specification
      ? row.specification.split(" ").slice(0, 5).join(" ") +
        (row.specification.split(" ").length > 5 ? " ..." : "")
      : ""
  ) : (
    row[col.id]
  )}
</TableCell>

                      )
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[10, 25]}
            count={products.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
          />
        </Paper>
      ) : (
        <ProductCards
          products={products}
          page={page}
          rowsPerPage={rowsPerPage}
          setPage={setPage}
          setRowsPerPage={setRowsPerPage}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {/* Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="md">
        <DialogTitle>{editMode ? "Edit Product" : "Add Product"}</DialogTitle>
        <Box component="form" onSubmit={handleSave} sx={{ p: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={6}><TextField fullWidth label="Product Name" name="productName" value={formData.productName} onChange={handleChange} error={!!errors.productName} helperText={errors.productName || ""} /></Grid>
            <Grid item xs={6}><TextField fullWidth label="MRP" type="number" name="productMrp" value={formData.productMrp} onChange={handleChange} error={!!errors.productMrp} helperText={errors.productMrp || ""} /></Grid>
            <Grid item xs={6}><TextField fullWidth label="Selling Cost" type="number" name="sellingcost" value={formData.sellingcost} onChange={handleChange} error={!!errors.sellingcost} helperText={errors.sellingcost || ""} /></Grid>
            <Grid item xs={6}><TextField fullWidth label="Discount (%)" type="number" name="discount" value={formData.discount} onChange={handleChange} /></Grid>
            <Grid item xs={4}><TextField fullWidth label="GST" type="number" name="gst" value={formData.gst} onChange={handleChange} /></Grid>
            <Grid item xs={4}><TextField fullWidth label="CGST" type="number" name="cgst" value={formData.cgst} onChange={handleChange} /></Grid>
            <Grid item xs={4}><TextField fullWidth label="SGST" type="number" name="sgst" value={formData.sgst} onChange={handleChange} /></Grid>
            <Grid item xs={12}><TextField fullWidth label="Specification" name="specification" value={formData.specification} onChange={handleChange} /></Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="File Name"
                name="productPic"
                value={formData.productPic}
                disabled
                InputProps={{
                  endAdornment: (
                    <Button variant="contained" onClick={onFileUpload}>Upload</Button>
                  )
                }}
                error={!!errors.productPicPath}
                helperText={errors.productPicPath}
              />
              <input type="file" onChange={onFileChange} ref={inputRef} style={{ marginTop: 15 }} />
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth error={!!errors.categoryId}>
                <InputLabel>Category</InputLabel>
                <Select value={formData.categoryId} onChange={handleCategoryChange} label="Category">
                  {categories.map(c => (
                    <MenuItem key={c.categoryId} value={c.categoryId}>{c.categoryName}</MenuItem>
                  ))}
                </Select>
                {errors.categoryId && <Typography color="error" variant="caption">{errors.categoryId}</Typography>}
              </FormControl>
            </Grid>
          </Grid>
          <DialogActions>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained" color="primary">{editMode ? "Update" : "Save"}</Button>
          </DialogActions>
        </Box>
      </Dialog>
    </MainCard>
  );
};

export default Product;
