// File: AcademyCategory.js

import * as React from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogTitle,
  TextField,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  IconButton
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { DeleteForever, Edit } from '@mui/icons-material';
import MainCard from 'ui-component/cards/MainCard';
import { gridSpacing } from 'store/constant';
import { useState, useEffect } from 'react';
import moment from 'moment';
import Swal from 'sweetalert2';
import {
  fetchAcademyCategories,
  fetchCategoryById,
  createAcademyCategory,
  updateAcademyCategory,
  deleteAcademyCategoryById
} from 'views/API/AcademyCategoryApi';

const columns = [
  { id: 'categoryId', label: 'ID' },
  { id: 'categoryName', label: 'Name', minWidth: 100 },
  { id: 'description', label: 'Description', minWidth: 100 },
  { id: 'createdBy', label: 'Created By', align: 'right' },
  { id: 'updatedBy', label: 'Updated By', align: 'right' },
  { id: 'insertedDate', label: 'Inserted Date', align: 'right' },
  { id: 'updatedDate', label: 'Updated Date', align: 'right' },
  { id: 'actions', label: 'Actions', align: 'right' }
];

const AcademyCategory = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [category, setCategory] = useState([]);
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [userdata, setUserData] = useState({ categoryName: '', description: '' });
  const [errors, setErrors] = useState({});
  const [refreshTrigger, setRefreshTrigger] = useState(false);
  const [categoryId, setCategoryId] = useState(null);

  const user = JSON.parse(sessionStorage.getItem('user'));

  const headers = {
    'Content-type': 'application/json',
    Authorization: 'Bearer ' + user.accessToken
  };

  const FetchData = async () => {
    try {
      const res = await fetchAcademyCategories(headers);
      const fetchedData = res.data.content || [];
      const tableData = fetchedData.map((p) => ({
        categoryId: p.categoryId,
        categoryName: p.categoryName,
        description: p.description,
        insertedDate: p.insertedDate ? moment(p.insertedDate).format('L') : 'N/A',
        updatedDate: p.updatedDate ? moment(p.updatedDate).format('L') : 'N/A',
        createdBy: p.createdBy ? p.createdBy.userName : 'No User',
        updatedBy: p.updatedBy ? p.updatedBy.userName : 'No User'
      }));
      setCategory(tableData);
    } catch (error) {
      console.error('Error fetching academy categories:', error);
    }
  };

  useEffect(() => {
    FetchData();
  }, [refreshTrigger]);

  const validateForm = () => {
    const newErrors = {};
    if (!userdata.categoryName || userdata.categoryName.trim() === '') {
      newErrors.categoryName = 'Enter the category name';
    }
    if (!userdata.description || userdata.description.trim() === '') {
      newErrors.description = 'Enter the description';
    }
    return newErrors;
  };

  const changeHandler = (e) => {
    setUserData({
      ...userdata,
      [e.target.name]: e.target.value
    });
    setErrors({
      ...errors,
      [e.target.name]: null
    });
  };

  const handleAddCategory = () => {
    setEditMode(false);
    setUserData({ categoryName: '', description: '' });
    setErrors({});
    setCategoryId(null);
    setOpen(true);
  };

  const handleEdit = async (id) => {
    setEditMode(true);
    setOpen(true);
    try {
      const res = await fetchCategoryById(id, headers);
      const det = res.data;
      setCategoryId(det.categoryId);
      setUserData({
        categoryName: det.categoryName,
        description: det.description
      });
    } catch (error) {
      console.error('Error fetching academy category details:', error);
    }
  };

  const handleSave = async () => {
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length === 0) {
      let payload;
      if (editMode) {
        if (!categoryId || categoryId === 0) {
          Swal.fire('Error', 'Category ID is missing. Cannot update.', 'error');
          return;
        }
        payload = {
          categoryId: categoryId,
          categoryName: userdata.categoryName,
          description: userdata.description,
          updatedBy: {
            userId: user.userId
          }
        };
      } else {
        payload = {
          categoryName: userdata.categoryName,
          description: userdata.description,
          createdBy: {
            userId: user.userId
          }
        };
      }

      try {
        if (editMode) {
          await updateAcademyCategory(headers, payload);
          Swal.fire('Success', 'Category updated successfully!', 'success');
        } else {
          await createAcademyCategory(headers, payload);
          Swal.fire('Success', 'Category created successfully!', 'success');
        }
        setOpen(false);
        setRefreshTrigger(!refreshTrigger);
      } catch (error) {
        console.error('Error saving category:', error);
        Swal.fire('Error', 'Failed to save category.', 'error');
      }
    } else {
      setErrors(validationErrors);
    }
  };

  const handleDelete = async (id) => {
    const confirmation = await Swal.fire({
      title: 'Are you sure?',
      text: 'This action cannot be undone.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel'
    });

    if (confirmation.isConfirmed) {
      try {
        await deleteAcademyCategoryById(headers, id);
        Swal.fire('Deleted!', 'Category deleted successfully!', 'success');
        setRefreshTrigger(!refreshTrigger);
      } catch (error) {
        console.error('Error deleting category:', error);
        Swal.fire('Error', 'Failed to delete category.', 'error');
      }
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  return (
    <MainCard
      title={
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Academy Category</span>
          <Button
            variant="contained"
            color="primary"
            sx={{ display: 'flex', alignItems: 'center', fontSize: '15px' }}
            onClick={handleAddCategory}
          >
            Add
            <AddIcon sx={{ color: '#fff', ml: 1 }} />
          </Button>
        </Box>
      }
    >
      <Grid container spacing={gridSpacing}></Grid>
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer sx={{ maxHeight: 440 }}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    align={column.align}
                    style={{ minWidth: column.minWidth, fontWeight: 600, fontSize: 15 }}
                  >
                    {column.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {category.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
                <TableRow hover key={row.categoryId}>
                  {columns.map((column) => (
                    <TableCell key={column.id} align={column.align}>
                      {column.id === 'actions' ? (
                        <>
                          <IconButton onClick={() => handleEdit(row.categoryId)} color="primary">
                            <Edit />
                          </IconButton>
                          <IconButton color="error" onClick={() => handleDelete(row.categoryId)}>
                            <DeleteForever />
                          </IconButton>
                        </>
                      ) : (
                        row[column.id] || 'No Data'
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[10, 25, 100]}
          component="div"
          count={category.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>

      {/* Add/Edit Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="md">
        <DialogTitle sx={{ fontSize: '16px' }}>{editMode ? 'Edit Academy Category' : 'Add Academy Category'}</DialogTitle>
        <Box
          component="form"
          noValidate
          sx={{ p: 3 }}
          onSubmit={(e) => {
            e.preventDefault();
            handleSave();
          }}
        >
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Category Name"
                name="categoryName"
                value={userdata.categoryName}
                onChange={changeHandler}
                error={!!errors.categoryName}
                helperText={errors.categoryName}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                name="description"
                value={userdata.description}
                onChange={changeHandler}
                error={!!errors.description}
                helperText={errors.description}
                multiline
                rows={3}
              />
            </Grid>
          </Grid>
          <DialogActions sx={{ mt: 2 }}>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained" color="primary">
              Save
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </MainCard>
  );
};

export default AcademyCategory;
