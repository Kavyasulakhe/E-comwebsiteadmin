// // import React, { useState, useEffect } from 'react';
// // import {
// //   Box, Button, Grid, IconButton, Dialog, DialogTitle, DialogActions, TextField,
// //   Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, Paper
// // } from '@mui/material';
// // import { Edit, DeleteForever, Add } from '@mui/icons-material';
// // import moment from 'moment';
// // import MainCard from 'ui-component/cards/MainCard';
// // import { gridSpacing } from 'store/constant';
// // import {
// //   fetchCatergoryData,
// //   addCategory,
// //   updatedCategory,
// //   getcategoryById,
// //   deleteCategory
// // } from 'views/API/CategoryApi';

// // const columns = [
// //   { id: 'categoryId', label: 'ID' },
// //   { id: 'categoryName', label: 'Category Name' },
// //   { id: 'description', label: 'Description' },
// //   { id: 'insertedDate', label: 'Created Date' },
// //   { id: 'actions', label: 'Actions' }
// // ];

// // const Category = () => {
// //   const [categories, setCategories] = useState([]);
// //   const [open, setOpen] = useState(false);
// //   const [editMode, setEditMode] = useState(false);
// //   const [categoryId, setCategoryId] = useState(null);
// //   const [page, setPage] = useState(0);
// //   const [rowsPerPage, setRowsPerPage] = useState(10);
// //   const [formData, setFormData] = useState({
// //     categoryName: '',
// //     description: '',
// //     picName: '',
// //     picPath: ''
// //   });
// //   const [errors, setErrors] = useState({});

// //   const user = JSON.parse(sessionStorage.getItem('user'));
// //   const headers = {
// //     'Content-type': 'application/json',
// //     Authorization: 'Bearer ' + user.accessToken
// //   };

// //   const validate = () => {
// //     const required = ['categoryName', 'description', 'picName', 'picPath'];
// //     const errs = {};
// //     required.forEach(f => {
// //       if (!formData[f]) errs[f] = 'This field is required';
// //     });
// //     return errs;
// //   };

// //   const fetchAllCategories = async () => {
// //     try {
// //       const res = await fetchCatergoryData(headers);
// //       const data = res.data.content || res.data || [];
// //       const rows = data.map(c => ({
// //         ...c,
// //         insertedDate: moment(c.insertedDate).format('L')
// //       }));
// //       setCategories(rows);
// //     } catch (err) {
// //       console.error('Error fetching categories:', err);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchAllCategories();
// //   }, []);

// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value });
// //     setErrors({ ...errors, [e.target.name]: '' });
// //   };

// //   const handleSave = async (e) => {
// //     e.preventDefault();
// //     const validationErrors = validate();
// //     if (Object.keys(validationErrors).length > 0) {
// //       setErrors(validationErrors);
// //       return;
// //     }

// //     const payload = {
// //       categoryId: editMode ? categoryId : 0,
// //       categoryName: formData.categoryName,
// //       description: formData.description,
// //       insertedDate: new Date().toISOString(),
// //       updatedDate: new Date().toISOString(),
// //       picName: formData.picName,
// //       picPath: formData.picPath,
// //       createdBy: {
// //         userId: user.userId,
// //         fullName: user.fullName || 'Admin',
// //         mobileNumber: user.mobileNumber || '',
// //         userName: user.userName || user.email || 'admin'
// //       },
// //       updatedBy: {
// //         userId: user.userId,
// //         fullName: user.fullName || 'Admin',
// //         mobileNumber: user.mobileNumber || '',
// //         userName: user.userName || user.email || 'admin'
// //       }
// //     };

// //     try {
// //       if (editMode) {
// //         await updatedCategory(headers, payload);
// //       } else {
// //         await addCategory(headers, payload);
// //       }

// //       setFormData({ categoryName: '', description: '', picName: '', picPath: '' });
// //       setOpen(false);
// //       fetchAllCategories();
// //     } catch (err) {
// //       console.error('Error saving category:', err);
// //     }
// //   };

// //   const handleEdit = async (id) => {
// //     try {
// //       const res = await getcategoryById(headers, id);
// //       const cat = res.data;
// //       setCategoryId(cat.categoryId);
// //       setFormData({
// //         categoryName: cat.categoryName,
// //         description: cat.description,
// //         picName: cat.picName,
// //         picPath: cat.picPath
// //       });
// //       setEditMode(true);
// //       setOpen(true);
// //     } catch (err) {
// //       console.error('Edit fetch failed:', err);
// //     }
// //   };

// //   const handleDelete = async (id) => {
// //     if (!window.confirm('Are you sure you want to delete this category?')) return;
// //     try {
// //       await deleteCategory(headers, id);
// //       fetchAllCategories();
// //     } catch (err) {
// //       console.error('Delete failed:', err);
// //     }
// //   };

// //   return (
// //     <MainCard
// //       title={
// //         <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
// //           <span>Categories</span>
// //           <Button
// //             variant="contained"
// //             onClick={() => {
// //               setEditMode(false);
// //               setFormData({ categoryName: '', description: '', picName: '', picPath: '' });
// //               setOpen(true);
// //             }}
// //           >
// //             Add <Add sx={{ ml: 1 }} />
// //           </Button>
// //         </Box>
// //       }
// //     >
// //       <Paper sx={{ width: '100%' }}>
// //         <TableContainer>
// //           <Table stickyHeader>
// //             <TableHead>
// //               <TableRow>
// //                 {columns.map((col) => (
// //                   <TableCell key={col.id} style={{ fontWeight: 600 }}>{col.label}</TableCell>
// //                 ))}
// //               </TableRow>
// //             </TableHead>
// //             <TableBody>
// //               {categories.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
// //                 <TableRow key={row.categoryId}>
// //                   {columns.map((col) =>
// //                     col.id === 'actions' ? (
// //                       <TableCell key={col.id}>
// //                         <IconButton color="primary" onClick={() => handleEdit(row.categoryId)}><Edit /></IconButton>
// //                         <IconButton color="error" onClick={() => handleDelete(row.categoryId)}><DeleteForever /></IconButton>
// //                       </TableCell>
// //                     ) : (
// //                       <TableCell key={col.id}>{row[col.id]}</TableCell>
// //                     )
// //                   )}
// //                 </TableRow>
// //               ))}
// //             </TableBody>
// //           </Table>
// //         </TableContainer>
// //         <TablePagination
// //           rowsPerPageOptions={[10, 25]}
// //           count={categories.length}
// //           rowsPerPage={rowsPerPage}
// //           page={page}
// //           onPageChange={(e, newPage) => setPage(newPage)}
// //           onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
// //         />
// //       </Paper>

// //       <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="md">
// //         <DialogTitle>{editMode ? 'Edit Category' : 'Add Category'}</DialogTitle>
// //         <Box component="form" onSubmit={handleSave} sx={{ p: 3 }}>
// //           <Grid container spacing={2}>
// //             {['categoryName', 'description', 'picName', 'picPath'].map((field) => (
// //               <Grid item xs={6} key={field}>
// //                 <TextField
// //                   fullWidth
// //                   label={field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
// //                   name={field}
// //                   value={formData[field]}
// //                   onChange={handleChange}
// //                   error={!!errors[field]}
// //                   helperText={errors[field] || ''}
// //                 />
// //               </Grid>
// //             ))}
// //           </Grid>
// //           <DialogActions>
// //             <Button onClick={() => setOpen(false)}>Cancel</Button>
// //             <Button type="submit" variant="contained" color="primary">Save</Button>
// //           </DialogActions>
// //         </Box>
// //       </Dialog>
// //     </MainCard>
// //   );
// // };

// // export default Category;

// // import React, { useState, useEffect } from 'react';
// // import {
// //   Box, Button, Grid, IconButton, Dialog, DialogTitle, DialogActions,
// //   TextField, Table, TableBody, TableCell, TableContainer, TableHead,
// //   TablePagination, TableRow, Paper, ToggleButtonGroup, ToggleButton, MenuItem
// // } from '@mui/material';
// // import { Edit, DeleteForever, Add, ViewList, ViewModule } from '@mui/icons-material';
// // import moment from 'moment';
// // import MainCard from 'ui-component/cards/MainCard';

// // import {
// //   fetchCatergoryData,
// //   addCategory,
// //   updatedCategory,
// //   getcategoryById,
// //   deleteCategory
// // } from 'views/API/CategoryApi';

// // // ✅ Import cards component
// // import CategoryCards from './CategoryCards';

// // const columns = [
// //   { id: 'categoryId', label: 'ID' },
// //   { id: 'categoryName', label: 'Category Name' },
// //   { id: 'description', label: 'Description' },
// //   { id: 'picName', label: 'Image Name' },
// //   { id: 'picPath', label: 'Image Path' },
// //   { id: 'insertedDate', label: 'Created Date' },
// //   { id: 'actions', label: 'Actions' }
// // ];

// // const Category = () => {
// //   const [categories, setCategories] = useState([]);
// //   const [open, setOpen] = useState(false);
// //   const [editMode, setEditMode] = useState(false);
// //   const [categoryId, setCategoryId] = useState(null);
// //   const [viewMode, setViewMode] = useState('list');
// //   const [page, setPage] = useState(0);
// //   const [rowsPerPage, setRowsPerPage] = useState(10);
// //   const [formData, setFormData] = useState({
// //     categoryName: '',
// //     description: '',
// //     picName: '',
// //     picPath: ''
// //   });
// //   const [errors, setErrors] = useState({});

// //   const user = JSON.parse(sessionStorage.getItem('user'));
// //   const headers = {
// //     'Content-type': 'application/json',
// //     Authorization: 'Bearer ' + user.accessToken
// //   };

// //   const validate = () => {
// //     const required = ['categoryName', 'description', 'picName', 'picPath'];
// //     const errs = {};
// //     required.forEach(f => {
// //       if (!formData[f]) errs[f] = 'This field is required';
// //     });
// //     return errs;
// //   };

// //   const fetchAllCategories = async () => {
// //     try {
// //       const res = await fetchCatergoryData(headers);
// //       const data = res.data.content || res.data || [];
// //       const rows = data.map(c => ({
// //         ...c,
// //         insertedDate: moment(c.insertedDate).format('L')
// //       }));
// //       setCategories(rows);
// //     } catch (err) {
// //       console.error('Error fetching categories:', err);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchAllCategories();
// //   }, []);

// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value });
// //     setErrors({ ...errors, [e.target.name]: '' });
// //   };

// //   const handleSave = async (e) => {
// //     e.preventDefault();
// //     const validationErrors = validate();
// //     if (Object.keys(validationErrors).length > 0) {
// //       setErrors(validationErrors);
// //       return;
// //     }

// //     const payload = {
// //       categoryId: editMode ? categoryId : 0,
// //       categoryName: formData.categoryName,
// //       description: formData.description,
// //       insertedDate: new Date().toISOString(),
// //       updatedDate: new Date().toISOString(),
// //       picName: formData.picName,
// //       picPath: formData.picPath,
// //       createdBy: user,
// //       updatedBy: user
// //     };

// //     try {
// //       if (editMode) {
// //         await updatedCategory(headers, payload);
// //       } else {
// //         await addCategory(headers, payload);
// //       }

// //       setFormData({ categoryName: '', description: '', picName: '', picPath: '' });
// //       setOpen(false);
// //       fetchAllCategories();
// //     } catch (err) {
// //       console.error('Error saving category:', err);
// //     }
// //   };

// //   const handleEdit = async (id) => {
// //     try {
// //       const res = await getcategoryById(headers, id);
// //       const cat = res.data;
// //       setCategoryId(cat.categoryId);
// //       setFormData({
// //         categoryName: cat.categoryName,
// //         description: cat.description,
// //         picName: cat.picName,
// //         picPath: cat.picPath
// //       });
// //       setEditMode(true);
// //       setOpen(true);
// //     } catch (err) {
// //       console.error('Edit fetch failed:', err);
// //     }
// //   };

// //   const handleDelete = async (id) => {
// //     if (!window.confirm('Are you sure you want to delete this category?')) return;
// //     try {
// //       await deleteCategory(headers, id);
// //       fetchAllCategories();
// //     } catch (err) {
// //       console.error('Delete failed:', err);
// //     }
// //   };

// //   return (
// //     <MainCard
// //       title={
// //         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
// //           <span>Categories</span>
// //           <Box display="flex" alignItems="center" gap={1}>
// //             <ToggleButtonGroup
// //               value={viewMode}
// //               exclusive
// //               onChange={(e, val) => val && setViewMode(val)}
// //               size="small"
// //             >
// //               <ToggleButton value="list">
// //                 <ViewList />
// //               </ToggleButton>
// //               <ToggleButton value="card">
// //                 <ViewModule />
// //               </ToggleButton>
// //             </ToggleButtonGroup>
// //             <Button
// //               variant="contained"
// //               onClick={() => {
// //                 setEditMode(false);
// //                 setFormData({ categoryName: '', description: '', picName: '', picPath: '' });
// //                 setOpen(true);
// //               }}
// //             >
// //               Add <Add sx={{ ml: 1 }} />
// //             </Button>
// //           </Box>
// //         </Box>
// //       }
// //     >
// //       {viewMode === 'list' ? (
// //         <Paper sx={{ width: '100%' }}>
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
// //                 {categories.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
// //                   <TableRow key={row.categoryId}>
// //                     {columns.map((col) =>
// //                       col.id === 'actions' ? (
// //                         <TableCell key={col.id}>
// //                           <IconButton color="primary" onClick={() => handleEdit(row.categoryId)}><Edit /></IconButton>
// //                           <IconButton color="error" onClick={() => handleDelete(row.categoryId)}><DeleteForever /></IconButton>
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
// //             count={categories.length}
// //             rowsPerPage={rowsPerPage}
// //             page={page}
// //             onPageChange={(e, newPage) => setPage(newPage)}
// //             onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
// //           />
// //         </Paper>
// //       ) : (
// //         <CategoryCards
// //           categories={categories}
// //           page={page}
// //           rowsPerPage={rowsPerPage}
// //           onEdit={handleEdit}
// //           onDelete={handleDelete}
// //         />
// //       )}

// //       {/* Dialog */}
// //       <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="md">
// //         <DialogTitle>{editMode ? 'Edit Category' : 'Add Category'}</DialogTitle>
// //         <Box component="form" onSubmit={handleSave} sx={{ p: 3 }}>
// //           <Grid container spacing={2}>
// //             {['categoryName', 'description', 'picName', 'picPath'].map((field) => (
// //               <Grid item xs={6} key={field}>
// //                 <TextField
// //                   fullWidth
// //                   label={field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
// //                   name={field}
// //                   value={formData[field]}
// //                   onChange={handleChange}
// //                   error={!!errors[field]}
// //                   helperText={errors[field] || ''}
// //                 />
// //               </Grid>
// //             ))}
// //           </Grid>
// //           <DialogActions>
// //             <Button onClick={() => setOpen(false)}>Cancel</Button>
// //             <Button type="submit" variant="contained" color="primary">{editMode ? 'Update' : 'Save'}</Button>
// //           </DialogActions>
// //         </Box>
// //       </Dialog>
// //     </MainCard>
// //   );
// // };

// // export default Category;



// //Actual working code

// // import React, { useState, useEffect } from 'react';
// // import {
// //   Box, Button, Grid, IconButton, Dialog, DialogTitle, DialogActions,
// //   TextField, Table, TableBody, TableCell, TableContainer, TableHead,
// //   TablePagination, TableRow, Paper, ToggleButtonGroup, ToggleButton, MenuItem
// // } from '@mui/material';
// // import { Edit, DeleteForever, Add, ViewList, ViewModule } from '@mui/icons-material';
// // import moment from 'moment';
// // import MainCard from 'ui-component/cards/MainCard';

// // import {
// //   fetchCatergoryData,
// //   addCategory,
// //   updatedCategory,
// //   getcategoryById,
// //   deleteCategory
// // } from 'views/API/CategoryApi';

// // // ✅ Import cards component
// // import CategoryCards from './CategoryCards';

// // const columns = [
// //   { id: 'categoryId', label: 'ID' },
// //   { id: 'categoryName', label: 'Category Name' },
// //   { id: 'description', label: 'Description' },
// //   { id: 'picName', label: 'Image Name' },
// //   { id: 'picPath', label: 'Image Path' },
// //   { id: 'insertedDate', label: 'Created Date' },
// //   { id: 'actions', label: 'Actions' }
// // ];

// // const Category = () => {
// //   const [categories, setCategories] = useState([]);
// //   const [open, setOpen] = useState(false);
// //   const [editMode, setEditMode] = useState(false);
// //   const [categoryId, setCategoryId] = useState(null);
// //   const [viewMode, setViewMode] = useState('list');
// //   const [page, setPage] = useState(0);
// //   const [rowsPerPage, setRowsPerPage] = useState(10);
// //   const [formData, setFormData] = useState({
// //     categoryName: '',
// //     description: '',
// //     picName: '',
// //     picPath: ''
// //   });
// //   const [errors, setErrors] = useState({});

// //   const user = JSON.parse(sessionStorage.getItem('user'));
// //   const headers = {
// //     'Content-type': 'application/json',
// //     Authorization: 'Bearer ' + user.accessToken
// //   };

// //   const validate = () => {
// //     const required = ['categoryName', 'description', 'picName', 'picPath'];
// //     const errs = {};
// //     required.forEach(f => {
// //       if (!formData[f]) errs[f] = 'This field is required';
// //     });
// //     return errs;
// //   };

// //   const fetchAllCategories = async () => {
// //     try {
// //       const res = await fetchCatergoryData(headers);
// //       const data = res.data.content || res.data || [];
// //       const rows = data.map(c => ({
// //         ...c,
// //         insertedDate: moment(c.insertedDate).format('L')
// //       }));
// //       setCategories(rows);
// //     } catch (err) {
// //       console.error('Error fetching categories:', err);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchAllCategories();
// //   }, []);

// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value });
// //     setErrors({ ...errors, [e.target.name]: '' });
// //   };

// //   const handleSave = async (e) => {
// //     e.preventDefault();
// //     const validationErrors = validate();
// //     if (Object.keys(validationErrors).length > 0) {
// //       setErrors(validationErrors);
// //       return;
// //     }

// //     const payload = {
// //       categoryId: editMode ? categoryId : 0,
// //       categoryName: formData.categoryName,
// //       description: formData.description,
// //       insertedDate: new Date().toISOString(),
// //       updatedDate: new Date().toISOString(),
// //       picName: formData.picName,
// //       picPath: formData.picPath,
// //       createdBy: user,
// //       updatedBy: user
// //     };

// //     try {
// //       if (editMode) {
// //         await updatedCategory(headers, payload);
// //       } else {
// //         await addCategory(headers, payload);
// //       }

// //       setFormData({ categoryName: '', description: '', picName: '', picPath: '' });
// //       setOpen(false);
// //       fetchAllCategories();
// //     } catch (err) {
// //       console.error('Error saving category:', err);
// //     }
// //   };

// //   const handleEdit = async (id) => {
// //     try {
// //       const res = await getcategoryById(headers, id);
// //       const cat = res.data;
// //       setCategoryId(cat.categoryId);
// //       setFormData({
// //         categoryName: cat.categoryName,
// //         description: cat.description,
// //         picName: cat.picName,
// //         picPath: cat.picPath
// //       });
// //       setEditMode(true);
// //       setOpen(true);
// //     } catch (err) {
// //       console.error('Edit fetch failed:', err);
// //     }
// //   };

// //   const handleDelete = async (id) => {
// //     if (!window.confirm('Are you sure you want to delete this category?')) return;
// //     try {
// //       await deleteCategory(headers, id);
// //       fetchAllCategories();
// //     } catch (err) {
// //       console.error('Delete failed:', err);
// //     }
// //   };

// //   return (
// //     <MainCard
// //       title={
// //         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
// //           <span>Categories</span>
// //           <Box display="flex" alignItems="center" gap={1}>
// //             <ToggleButtonGroup
// //               value={viewMode}
// //               exclusive
// //               onChange={(e, val) => val && setViewMode(val)}
// //               size="small"
// //             >
// //               <ToggleButton value="list">
// //                 <ViewList />
// //               </ToggleButton>
// //               <ToggleButton value="card">
// //                 <ViewModule />
// //               </ToggleButton>
// //             </ToggleButtonGroup>
// //             <Button
// //               variant="contained"
// //               onClick={() => {
// //                 setEditMode(false);
// //                 setFormData({ categoryName: '', description: '', picName: '', picPath: '' });
// //                 setOpen(true);
// //               }}
// //             >
// //               Add <Add sx={{ ml: 1 }} />
// //             </Button>
// //           </Box>
// //         </Box>
// //       }
// //     >
// //       {viewMode === 'list' ? (
// //         <Paper sx={{ width: '100%' }}>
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
// //                 {categories.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
// //                   <TableRow key={row.categoryId}>
// //                     {columns.map((col) =>
// //                       col.id === 'actions' ? (
// //                         <TableCell key={col.id}>
// //                           <IconButton color="primary" onClick={() => handleEdit(row.categoryId)}><Edit /></IconButton>
// //                           <IconButton color="error" onClick={() => handleDelete(row.categoryId)}><DeleteForever /></IconButton>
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
// //             count={categories.length}
// //             rowsPerPage={rowsPerPage}
// //             page={page}
// //             onPageChange={(e, newPage) => setPage(newPage)}
// //             onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
// //           />
// //         </Paper>
// //       ) : (
// //         <CategoryCards
// //           categories={categories}
// //           page={page}
// //           rowsPerPage={rowsPerPage}
// //           onEdit={handleEdit}
// //           onDelete={handleDelete}
// //         />
// //       )}

// //       {/* Dialog */}
// //       <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="md">
// //         <DialogTitle>{editMode ? 'Edit Category' : 'Add Category'}</DialogTitle>
// //         <Box component="form" onSubmit={handleSave} sx={{ p: 3 }}>
// //           <Grid container spacing={2}>
// //             {['categoryName', 'description', 'picName', 'picPath'].map((field) => (
// //               <Grid item xs={6} key={field}>
// //                 <TextField
// //                   fullWidth
// //                   label={field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
// //                   name={field}
// //                   value={formData[field]}
// //                   onChange={handleChange}
// //                   error={!!errors[field]}
// //                   helperText={errors[field] || ''}
// //                 />
// //               </Grid>
// //             ))}
// //           </Grid>
// //           <DialogActions>
// //             <Button onClick={() => setOpen(false)}>Cancel</Button>
// //             <Button type="submit" variant="contained" color="primary">{editMode ? 'Update' : 'Save'}</Button>
// //           </DialogActions>
// //         </Box>
// //       </Dialog>
// //     </MainCard>
// //   );
// // };

// // export default Category;


// import React, { useState, useEffect } from 'react';
// import {
//   Box, Button, Grid, IconButton, Dialog, DialogTitle, DialogActions,
//   TextField, Table, TableBody, TableCell, TableContainer, TableHead,
//   TablePagination, TableRow, Paper, ToggleButtonGroup, ToggleButton, MenuItem
// } from '@mui/material';
// import { Edit, DeleteForever, Add, ViewList, ViewModule } from '@mui/icons-material';
// import moment from 'moment';
// import MainCard from 'ui-component/cards/MainCard';

// import {
//   fetchCatergoryData,
//   addCategory,
//   updatedCategory,
//   getcategoryById,
//   deleteCategory
// } from 'views/API/CategoryApi';

// // ✅ Import cards component
// import CategoryCards from './CategoryCards';

// const columns = [
//   { id: 'categoryId', label: 'ID' },
//   { id: 'categoryName', label: 'Category Name' },
//   { id: 'description', label: 'Description' },
//   { id: 'picName', label: 'Image Name' },
//   { id: 'picPath', label: 'Image Path' },
//   { id: 'insertedDate', label: 'Created Date' },
//   { id: 'actions', label: 'Actions' }
// ];

// const Category = () => {
//   const [categories, setCategories] = useState([]);
//   const [open, setOpen] = useState(false);
//   const [editMode, setEditMode] = useState(false);
//   const [categoryId, setCategoryId] = useState(null);
//   const [viewMode, setViewMode] = useState('list');
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [formData, setFormData] = useState({
//     categoryName: '',
//     description: '',
//     picName: '',
//     picPath: ''
//   });
//   const [errors, setErrors] = useState({});

//   const user = JSON.parse(sessionStorage.getItem('user'));
//   const headers = {
//     'Content-type': 'application/json',
//     Authorization: 'Bearer ' + user.accessToken
//   };

//   const validate = () => {
//     const required = ['categoryName', 'description', 'picName', 'picPath'];
//     const errs = {};
//     required.forEach(f => {
//       if (!formData[f]) errs[f] = 'This field is required';
//     });
//     return errs;
//   };

//   const fetchAllCategories = async () => {
//     try {
//       const res = await fetchCatergoryData(headers);
//       const data = res.data.content || res.data || [];
//       const rows = data.map(c => ({
//         ...c,
//         insertedDate: moment(c.insertedDate).format('L')
//       }));
//       setCategories(rows);
//     } catch (err) {
//       console.error('Error fetching categories:', err);
//     }
//   };

//   useEffect(() => {
//     fetchAllCategories();
//   }, []);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: '' });
//   };

//   const handleSave = async (e) => {
//     e.preventDefault();
//     const validationErrors = validate();
//     if (Object.keys(validationErrors).length > 0) {
//       setErrors(validationErrors);
//       return;
//     }

//     const payload = {
//       categoryId: editMode ? categoryId : 0,
//       categoryName: formData.categoryName,
//       description: formData.description,
//       insertedDate: new Date().toISOString(),
//       updatedDate: new Date().toISOString(),
//       picName: formData.picName,
//       picPath: formData.picPath,
//       createdBy: user,
//       updatedBy: user
//     };

//     try {
//       if (editMode) {
//         await updatedCategory(headers, payload);
//       } else {
//         await addCategory(headers, payload);
//       }

//       setFormData({ categoryName: '', description: '', picName: '', picPath: '' });
//       setOpen(false);
//       fetchAllCategories();
//     } catch (err) {
//       console.error('Error saving category:', err);
//     }
//   };

//   const handleEdit = async (id) => {
//     try {
//       const res = await getcategoryById(headers, id);
//       const cat = res.data;
//       setCategoryId(cat.categoryId);
//       setFormData({
//         categoryName: cat.categoryName,
//         description: cat.description,
//         picName: cat.picName,
//         picPath: cat.picPath
//       });
//       setEditMode(true);
//       setOpen(true);
//     } catch (err) {
//       console.error('Edit fetch failed:', err);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm('Are you sure you want to delete this category?')) return;
//     try {
//       await deleteCategory(headers, id);
//       fetchAllCategories();
//     } catch (err) {
//       console.error('Delete failed:', err);
//     }
//   };

//   return (
//     <MainCard
//       title={
//         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//           <span>Categories</span>
//           <Box display="flex" alignItems="center" gap={1}>
//             <ToggleButtonGroup
//               value={viewMode}
//               exclusive
//               onChange={(e, val) => val && setViewMode(val)}
//               size="small"
//             >
//               <ToggleButton value="list">
//                 <ViewList />
//               </ToggleButton>
//               <ToggleButton value="card">
//                 <ViewModule />
//               </ToggleButton>
//             </ToggleButtonGroup>
//             <Button
//               variant="contained"
//               onClick={() => {
//                 setEditMode(false);
//                 setFormData({ categoryName: '', description: '', picName: '', picPath: '' });
//                 setOpen(true);
//               }}
//             >
//               Add <Add sx={{ ml: 1 }} />
//             </Button>
//           </Box>
//         </Box>
//       }
//     >
//       {viewMode === 'list' ? (
//         <Paper sx={{ width: '100%' }}>
//           <TableContainer>
//             <Table stickyHeader>
//               <TableHead>
//                 <TableRow>
//                   {columns.map((col) => (
//                     <TableCell key={col.id} style={{ fontWeight: 600 }}>{col.label}</TableCell>
//                   ))}
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {categories.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
//                   <TableRow key={row.categoryId}>
//                     {columns.map((col) =>
//                       col.id === 'actions' ? (
//                         <TableCell key={col.id}>
//                           <IconButton color="primary" onClick={() => handleEdit(row.categoryId)}><Edit /></IconButton>
//                           <IconButton color="error" onClick={() => handleDelete(row.categoryId)}><DeleteForever /></IconButton>
//                         </TableCell>
//                       ) : (
//                         <TableCell key={col.id}>{row[col.id]}</TableCell>
//                       )
//                     )}
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           </TableContainer>
//           <TablePagination
//             rowsPerPageOptions={[10, 25]}
//             count={categories.length}
//             rowsPerPage={rowsPerPage}
//             page={page}
//             onPageChange={(e, newPage) => setPage(newPage)}
//             onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
//           />
//         </Paper>
//       ) : (
//         <CategoryCards
//           categories={categories}
//           page={page}
//           rowsPerPage={rowsPerPage}
//           onEdit={handleEdit}
//           onDelete={handleDelete}
//         />
//       )}

//       {/* Dialog */}
//       <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="md">
//         <DialogTitle>{editMode ? 'Edit Category' : 'Add Category'}</DialogTitle>
//         <Box component="form" onSubmit={handleSave} sx={{ p: 3 }}>
//           <Grid container spacing={2}>
//             {['categoryName', 'description', 'picName', 'picPath'].map((field) => (
//               <Grid item xs={6} key={field}>
//                 <TextField
//                   fullWidth
//                   label={field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
//                   name={field}
//                   value={formData[field]}
//                   onChange={handleChange}
//                   error={!!errors[field]}
//                   helperText={errors[field] || ''}
//                 />
//               </Grid>
//             ))}
//           </Grid>
//           <DialogActions>
//             <Button onClick={() => setOpen(false)}>Cancel</Button>
//             <Button type="submit" variant="contained" color="primary">{editMode ? 'Update' : 'Save'}</Button>
//           </DialogActions>
//         </Box>
//       </Dialog>
//     </MainCard>
//   );
// };

// export default Category;



// import {
//   fetchCatergoryData,
//   addCategory,
//   updatedCategory,
//   getcategoryById,
//   deleteCategory
// } from 'views/API/CategoryApi';

// // ✅ Import cards component
// import CategoryCards from './CategoryCards';

// const columns = [
//   { id: 'categoryId', label: 'ID' },
//   { id: 'categoryName', label: 'Category Name' },
//   { id: 'description', label: 'Description' },
//   // { id: 'picName', label: 'Image Name' },
//   // { id: 'picPath', label: 'Image Path' },
//     { id: 'file', label: 'File' },

//   { id: 'insertedDate', label: 'Created Date' },
//   { id: 'actions', label: 'Actions' }
// ];

// const Category = () => {
//   const [categories, setCategories] = useState([]);
//   const [open, setOpen] = useState(false);
//   const [editMode, setEditMode] = useState(false);
//   const [categoryId, setCategoryId] = useState(null);
//   const [viewMode, setViewMode] = useState('list');
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [formData, setFormData] = useState({
//     categoryName: '',
//     description: '',
//     fileName: ''
//   });
//   const [errors, setErrors] = useState({});

//   const user = JSON.parse(sessionStorage.getItem('user'));
//   const headers = {
//     'Content-type': 'application/json',
//     Authorization: 'Bearer ' + user.accessToken
//   };

//   const validate = () => {
//     const required = ['categoryName', 'description', 'picName', 'picPath'];
//     const errs = {};
//     required.forEach(f => {
//       if (!formData[f]) errs[f] = 'This field is required';
//     });
//     return errs;
//   };

//   const fetchAllCategories = async () => {
//     try {
//       const res = await fetchCatergoryData(headers);
//       const data = res.data.content || res.data || [];
//       const rows = data.map(c => ({
//         ...c,
//         insertedDate: moment(c.insertedDate).format('L')
//       }));
//       setCategories(rows);
//     } catch (err) {
//       console.error('Error fetching categories:', err);
//     }
//   };

//   useEffect(() => {
//     fetchAllCategories();
//   }, []);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: '' });
//   };

//   const handleSave = async (e) => {
//     e.preventDefault();
//     const validationErrors = validate();
//     if (Object.keys(validationErrors).length > 0) {
//       setErrors(validationErrors);
//       return;
//     }

//     const payload = {
//       categoryId: editMode ? categoryId : 0,
//       categoryName: formData.categoryName,
//       description: formData.description,
//       insertedDate: new Date().toISOString(),
//       updatedDate: new Date().toISOString(),
//       picName: formData.picName,
//       picPath: formData.picPath,
//       createdBy: user,
//       updatedBy: user
//     };

//     try {
//       if (editMode) {
//         await updatedCategory(headers, payload);
//       } else {
//         await addCategory(headers, payload);
//       }

//       setFormData({ categoryName: '', description: '', picName: '', picPath: '' });
//       setOpen(false);
//       fetchAllCategories();
//     } catch (err) {
//       console.error('Error saving category:', err);
//     }
//   };

//   const handleEdit = async (id) => {
//     try {
//       const res = await getcategoryById(headers, id);
//       const cat = res.data;
//       setCategoryId(cat.categoryId);
//       setFormData({
//         categoryName: cat.categoryName,
//         description: cat.description,
//         picName: cat.picName,
//         picPath: cat.picPath
//       });
//       setEditMode(true);
//       setOpen(true);
//     } catch (err) {
//       console.error('Edit fetch failed:', err);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm('Are you sure you want to delete this category?')) return;
//     try {
//       await deleteCategory(headers, id);
//       fetchAllCategories();
//     } catch (err) {
//       console.error('Delete failed:', err);
//     }
//   };

//   return (
//     <MainCard
//       title={
//         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//           <span>Categories</span>
//           <Box display="flex" alignItems="center" gap={1}>
//             <ToggleButtonGroup
//               value={viewMode}
//               exclusive
//               onChange={(e, val) => val && setViewMode(val)}
//               size="small"
//             >
//               <ToggleButton value="list">
//                 <ViewList />
//               </ToggleButton>
//               <ToggleButton value="card">
//                 <ViewModule />
//               </ToggleButton>
//             </ToggleButtonGroup>
//             <Button
//               variant="contained"
//               onClick={() => {
//                 setEditMode(false);
//                 setFormData({ categoryName: '', description: '', picName: '', picPath: '' });
//                 setOpen(true);
//               }}
//             >
//               Add <Add sx={{ ml: 1 }} />
//             </Button>
//           </Box>
//         </Box>
//       }
//     >
//       {viewMode === 'list' ? (
//         <Paper sx={{ width: '100%' }}>
//           <TableContainer>
//             <Table stickyHeader>
//               <TableHead>
//                 <TableRow>
//                   {columns.map((col) => (
//                     <TableCell key={col.id} style={{ fontWeight: 600 }}>{col.label}</TableCell>
//                   ))}
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {categories.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
//                   <TableRow key={row.categoryId}>
//                     {columns.map((col) =>
//                       col.id === 'actions' ? (
//                         <TableCell key={col.id}>
//                           <IconButton color="primary" onClick={() => handleEdit(row.categoryId)}><Edit /></IconButton>
//                           <IconButton color="error" onClick={() => handleDelete(row.categoryId)}><DeleteForever /></IconButton>
//                         </TableCell>
//                       ) : (
//                         <TableCell key={col.id}>{row[col.id]}</TableCell>
//                       )
//                     )}
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           </TableContainer>
//           <TablePagination
//             rowsPerPageOptions={[10, 25]}
//             count={categories.length}
//             rowsPerPage={rowsPerPage}
//             page={page}
//             onPageChange={(e, newPage) => setPage(newPage)}
//             onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
//           />
//         </Paper>
//       ) : (
//         <CategoryCards
//           categories={categories}
//           page={page}
//           rowsPerPage={rowsPerPage}
//           onEdit={handleEdit}
//           onDelete={handleDelete}
//         />
//       )}

//       {/* Dialog */}
//       <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="md">
//         <DialogTitle>{editMode ? 'Edit Category' : 'Add Category'}</DialogTitle>
//         <Box component="form" onSubmit={handleSave} sx={{ p: 3 }}>
//           <Grid container spacing={2}>
//             {['categoryName', 'description', 'picName', 'picPath'].map((field) => (
//               <Grid item xs={6} key={field}>
//                 <TextField
//                   fullWidth
//                   label={field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
//                   name={field}
//                   value={formData[field]}
//                   onChange={handleChange}
//                   error={!!errors[field]}
//                   helperText={errors[field] || ''}
//                 />
//               </Grid>
//             ))}
//           </Grid>
//           <DialogActions>
//             <Button onClick={() => setOpen(false)}>Cancel</Button>
//             <Button type="submit" variant="contained" color="primary">{editMode ? 'Update' : 'Save'}</Button>
//           </DialogActions>
//         </Box>
//       </Dialog>
//     </MainCard>
//   );
// };

// export default Category;

import React, { useEffect, useState, useRef } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogTitle,
  TextField,
  IconButton,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  ToggleButton,
  ToggleButtonGroup
} from '@mui/material';
import { ViewList, ViewModule, Edit, DeleteForever, Add } from '@mui/icons-material';
import moment from 'moment';
import axios from 'axios';
import MainCard from 'ui-component/cards/MainCard';
import { BaseUrl } from 'BaseUrl';

import {
  fetchCatergoryData,
  addCategory,
  updatedCategory,
  getcategoryById,
  deleteCategory
} from 'views/API/CategoryApi';

import CategoryCards from './CategoryCards';

const columns = [
  { id: 'categoryId', label: 'ID' },
  { id: 'categoryName', label: 'Category Name' },
  { id: 'description', label: 'Description' },
  { id: 'file', label: 'File' },
  { id: 'insertedDate', label: 'Created Date' },
  { id: 'actions', label: 'Actions' }
];

const Category = () => {
  const [categories, setCategories] = useState([]);
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [categoryId, setCategoryId] = useState(null);
  const [viewMode, setViewMode] = useState('list');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [formData, setFormData] = useState({
    categoryName: '',
    description: '',
    picName: ''
  });
  const [errors, setErrors] = useState({});
  const [selectedFile, setSelectedFile] = useState(null);
  const inputRef = useRef(null);

  const user = JSON.parse(sessionStorage.getItem('user'));
  const headers = {
    'Content-type': 'application/json',
    Authorization: 'Bearer ' + user.accessToken
  };
  const ImageUrl = `${BaseUrl}/file/downloadFile/?filePath=`;

  const validate = () => {
    const required = ['categoryName', 'description', 'picName'];
    const errs = {};
    required.forEach(f => {
      if (!formData[f]) errs[f] = 'This field is required';
    });
    return errs;
  };

  const fetchAllCategories = async () => {
    try {
      const res = await fetchCatergoryData(headers);
      const data = res.data.content || res.data || [];
      const rows = data.map(c => ({
        ...c,
        insertedDate: moment(c.insertedDate).format('L'),
        file: c.picPath
          ? <img src={ImageUrl + encodeURIComponent(c.picPath)} alt={c.picName} style={{ width: 100, height: 50 }} />
          : 'NO IMAGE FOUND'
      }));
      setCategories(rows);
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  useEffect(() => {
    fetchAllCategories();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      categoryId: editMode ? categoryId : 0,
      categoryName: formData.categoryName,
      description: formData.description,
      insertedDate: new Date().toISOString(),
      updatedDate: new Date().toISOString(),
      picName: formData.picName,
      picPath: formData.picName, // fileName returned from upload
      createdBy: user,
      updatedBy: user
    };

    try {
      if (editMode) {
        await updatedCategory(headers, payload);
      } else {
        await addCategory(headers, payload);
      }

      setFormData({ categoryName: '', description: '', picName: '' });
      inputRef.current.value = null;
      setSelectedFile(null);
      setOpen(false);
      fetchAllCategories();
    } catch (err) {
      console.error('Error saving category:', err);
    }
  };

  const handleEdit = async (id) => {
    try {
      const res = await getcategoryById(headers, id);
      const cat = res.data;
      setCategoryId(cat.categoryId);
      setFormData({
        categoryName: cat.categoryName,
        description: cat.description,
        picName: cat.picName
      });
      setEditMode(true);
      setOpen(true);
    } catch (err) {
      console.error('Edit fetch failed:', err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category?')) return;
    try {
      await deleteCategory(headers, id);
      fetchAllCategories();
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  const onFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const onFileUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      alert('Please select a file first');
      return;
    }
    const data = new FormData();
    data.append('file', selectedFile);

    try {
      const res = await axios.post(`${BaseUrl}/file/uploadFile`, data, {
        headers: {
          'content-type': 'multipart/form-data',
          Authorization: 'Bearer ' + user.accessToken
        }
      });
      setFormData({ ...formData, picName: res.data.fileName });
      alert(res.data.message);
    } catch (error) {
      console.error('Error uploading file:', error);
    }
  };

  return (
    <MainCard
      title={
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Categories</span>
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
                setFormData({ categoryName: '', description: '', picName: '' });
                setOpen(true);
              }}
            >
              Add <Add sx={{ ml: 1 }} />
            </Button>
          </Box>
        </Box>
      }
    >
      {viewMode === 'list' ? (
        <Paper sx={{ width: '100%' }}>
          <TableContainer>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  {columns.map((col) => (
                    <TableCell key={col.id} style={{ fontWeight: 600 }}>{col.label}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {categories.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
                  <TableRow key={row.categoryId}>
                    {columns.map((col) =>
                      col.id === 'actions' ? (
                        <TableCell key={col.id}>
                          <IconButton color="primary" onClick={() => handleEdit(row.categoryId)}><Edit /></IconButton>
                          <IconButton color="error" onClick={() => handleDelete(row.categoryId)}><DeleteForever /></IconButton>
                        </TableCell>
                      ) : (
                        <TableCell key={col.id}>{row[col.id]}</TableCell>
                      )
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[10, 25]}
            count={categories.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
          />
        </Paper>
      ) : (
        <CategoryCards
          categories={categories}
          page={page}
          rowsPerPage={rowsPerPage}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {/* Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="md">
        <DialogTitle>{editMode ? 'Edit Category' : 'Add Category'}</DialogTitle>
        <Box component="form" onSubmit={handleSave} sx={{ p: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Category Name"
                name="categoryName"
                value={formData.categoryName}
                onChange={handleChange}
                error={!!errors.categoryName}
                helperText={errors.categoryName}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                error={!!errors.description}
                helperText={errors.description}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="File Name"
                name="picName"
                value={formData.picName}
                disabled
                helperText={errors.picName}
                error={!!errors.picName}
                InputProps={{
                  endAdornment: (
                    <Button variant="contained" onClick={onFileUpload}>Upload</Button>
                  )
                }}
              />
              <input type="file" onChange={onFileChange} ref={inputRef} style={{ marginTop: 20 }} />
            </Grid>
          </Grid>
          <DialogActions>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained" color="primary">{editMode ? 'Update' : 'Save'}</Button>
          </DialogActions>
        </Box>
      </Dialog>
    </MainCard>
  );
};

export default Category;
