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
import { useTheme } from '@mui/material/styles';
import Swal from 'sweetalert2';
import { deleteMcqCategory, fetchMcqCategory, getMcqCategoryById, postMcqCategoryData, updatedMcqCategory } from 'views/API/SetPaperAPi';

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

const McqCategory = () => {
  const theme = useTheme();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [categories, setCategories] = useState([]);
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [userdata, setUserData] = useState({
    categoryName: '',
    description: '',
  });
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
      const res = await fetchMcqCategory(headers);
      const fetchedData = res.content || [];
      const tableData = fetchedData.map((p) => ({
        categoryId: p.categoryId || 'N/A',
        categoryName: p.categoryName || 'No Name',
        description: p.description || 'No Description',
        insertedDate: p.insertedDate ? moment(p.insertedDate).format('L') : 'N/A',
        updatedDate: p.updatedDate ? moment(p.updatedDate).format('L') : 'N/A',
        createdBy: p.createdBy?.userName || 'No User',
        updatedBy: p.updatedBy?.userName || 'No User'
      }));

      setCategories(tableData);
    } catch (error) {
      console.error('Error fetching data:', error);
      setCategories([]);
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
    const { name, value } = e.target;
    setUserData((prev) => ({
      ...prev,
      [name]: value
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: null
    }));
  };

  const handleAddCategory = () => {
    setEditMode(false);
    setUserData({
      categoryName: '',
      description: '',
    });
    setOpen(true);
  };

  const handleEdit = async (categoryId) => {
    setEditMode(true);
    setOpen(true);
    try {
      const res = await getMcqCategoryById(headers, categoryId);
      const det = res.data;
      if (det && det.categoryId) {
        setCategoryId(det.categoryId);
        setUserData({
          categoryName: det.categoryName || '',
          description: det.description || '',
        });
      }
    } catch (error) {
      console.error('Error fetching category details:', error);
    }
  };

 const handleSave = async (event) => {
  event.preventDefault();

  const formErrors = validateForm();
  setErrors(formErrors);

  if (Object.keys(formErrors).length === 0) {
    const payload = {
      categoryName: userdata.categoryName,
      description: userdata.description,
    };

    try {
      let res;

      if (editMode) {
        payload.categoryId = categoryId;
        payload.updatedBy = { userId: user.userId };
        console.log('Updating category with payload:', payload);
        res = await updatedMcqCategory(payload, headers);
      } else {
        payload.createdBy = { userId: user.userId };
        console.log('Creating category with payload:', payload);
        res = await postMcqCategoryData(payload, headers);
      }

      // ✅ Only close and refresh if update was successful
      if (res && res.data && res.data.responseCode === 200) {
        setOpen(false);
        setRefreshTrigger((prev) => !prev);
      }
    } catch (error) {
      console.error('Error while saving category:', error);
    }
  }
};


  const handleDelete = async (categoryId) => {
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
        await deleteMcqCategory(headers, categoryId);
        setRefreshTrigger(!refreshTrigger);
        Swal.fire('Deleted!', 'Category has been deleted.', 'success');
      } catch (error) {
        console.error('Error deleting category:', error);
        Swal.fire('Error', 'Failed to delete category', 'error');
      }
    }
  };

  return (
    <MainCard
      title={
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>MCQ Category</span>
          <Button
            variant="contained"
            sx={{ display: 'flex', alignItems: 'center', fontSize: '15px', backgroundColor: "#00afb5", color: 'white' }}
            onClick={handleAddCategory}
          >
            Add
            <AddIcon sx={{ color: '#fff' }} />
          </Button>
        </Box>
      }
    >
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer sx={{ maxHeight: 440 }}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                {columns.map((column) => (
                  <TableCell key={column.id} align={column.align} style={{ minWidth: column.minWidth, fontWeight: 600, fontSize: 15 }}>
                    {column.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {categories.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
                <TableRow hover role="checkbox" tabIndex={-1} key={row.categoryId}>
                  {columns.map((column) => (
                    <TableCell key={column.id} align={column.align}>
                      {column.id === 'description' ? (
                        <Box sx={{ maxWidth: 200, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={row.description}>
                          {row.description}
                        </Box>
                      ) : column.id === 'actions' ? (
                        <>
                          <IconButton onClick={() => handleEdit(row.categoryId)} style={{ color: '#00afb5' }}>
                            <Edit />
                          </IconButton>
                          <IconButton onClick={() => handleDelete(row.categoryId)} color="error">
                            <DeleteForever />
                          </IconButton>
                        </>
                      ) : (
                        row[column.id]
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
          count={categories.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
        />
      </Paper>
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="md">
        <DialogTitle sx={{ fontSize: '16px' }}>{editMode ? 'Edit Category' : 'Add Category'}</DialogTitle>
        <Box component="form" noValidate sx={{ p: 3 }} onSubmit={handleSave}>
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
          <DialogActions>
            <Button type="submit" variant="contained" sx={{ backgroundColor: '#00afb5', color: 'white' }}>
              {editMode ? 'Update' : 'Add'}
            </Button>
            <Button onClick={() => setOpen(false)} sx={{ color: "#00afb5" }}>Cancel</Button>
          </DialogActions>
        </Box>
      </Dialog>
    </MainCard>
  );
};

export default McqCategory;
