import * as React from 'react';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Grid,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogTitle,
  TextField,
  IconButton
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import MainCard from 'ui-component/cards/MainCard';
import { gridSpacing } from 'store/constant';
import moment from 'moment';
import AddIcon from '@mui/icons-material/Add';
import { DeleteForever, Edit } from '@mui/icons-material';
import {
  fetchPaperCategories,
  fetchPaperCategoryById
} from 'views/API/PaperCategoryApi'; // 👈 your paper category APIs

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

const Category = () => {
  const theme = useTheme();
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [categories, setCategories] = React.useState([]);
  const [open, setOpen] = React.useState(false);
  const [editMode, setEditMode] = React.useState(false);
  const [categoryId, setCategoryId] = React.useState(null);
  const [formData, setFormData] = React.useState({
    categoryName: '',
    description: ''
  });
  const [errors, setErrors] = React.useState({});
  const [refreshTrigger, setRefreshTrigger] = React.useState(false);

  const user = JSON.parse(sessionStorage.getItem('user'));
  const headers = {
    'Content-type': 'application/json',
    Authorization: 'Bearer ' + user.accessToken
  };

  const fetchData = async () => {
    try {
      const res = await fetchPaperCategories(headers);
      const data = res.data.content || [];
      const formatted = data.map((item) => ({
        categoryId: item.categoryId,
        categoryName: item.categoryName,
        description: item.description,
        insertedDate: moment(item.insertedDate).format('L'),
        updatedDate: moment(item.updatedDate).format('L'),
        createdBy: item.createdBy?.userName || 'No User',
        updatedBy: item.updatedBy?.userName || 'No User'
      }));
      setCategories(formatted);
    } catch (error) {
      console.error('Error fetching paper categories:', error);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, [refreshTrigger]);

  const validate = () => {
    const newErrors = {};
    if (!formData.categoryName?.trim()) newErrors.categoryName = 'Enter the category name';
    if (!formData.description?.trim()) newErrors.description = 'Enter the description';
    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
      createdBy: { userId: user.userId }
    });
    setErrors((prev) => ({ ...prev, [e.target.name]: null }));
  };

  const handleAdd = () => {
    setEditMode(false);
    setFormData({ categoryName: '', description: '' });
    setOpen(true);
  };

  const handleEdit = async (id) => {
    setEditMode(true);
    setOpen(true);
    try {
      const res = await fetchPaperCategoryById(id, headers);
      const det = res.data;
      setCategoryId(det.categoryId);
      setFormData({
        categoryName: det.categoryName,
        description: det.description
      });
    } catch (error) {
      console.error('Error fetching category by ID:', error);
    }
  };

  const handleClose = () => {
    setOpen(false);
    setErrors({});
  };

  return (
    <MainCard
      title={
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Paper Category</span>
          <Button variant="contained" color="primary" onClick={handleAdd}>
            Add <AddIcon sx={{ color: '#fff' }} />
          </Button>
        </Box>
      }
    >
      <Grid container spacing={gridSpacing}></Grid>
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer sx={{ maxHeight: 440 }}>
          <Table stickyHeader aria-label="paper category table">
            <TableHead>
              <TableRow>
                {columns.map((col) => (
                  <TableCell key={col.id} align={col.align} style={{ minWidth: col.minWidth, fontWeight: 600, fontSize: 15 }}>
                    {col.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {categories.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
                <TableRow hover key={row.categoryId}>
                  {columns.map((col) => (
                    <TableCell key={col.id} align={col.align}>
                      {col.id === 'actions' ? (
                        <>
                          <IconButton onClick={() => handleEdit(row.categoryId)} color="primary">
                            <Edit />
                          </IconButton>
                          <IconButton color="error">
                            <DeleteForever />
                          </IconButton>
                        </>
                      ) : (
                        row[col.id]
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
          onRowsPerPageChange={(e) => {
            setRowsPerPage(+e.target.value);
            setPage(0);
          }}
        />
      </Paper>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
        <DialogTitle>{editMode ? 'Edit Paper Category' : 'Add Paper Category'}</DialogTitle>
        <Box sx={{ p: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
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
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                error={!!errors.description}
                helperText={errors.description}
                multiline
                rows={3}
              />
            </Grid>
          </Grid>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button variant="contained" color="primary">
              Save
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </MainCard>
  );
};

export default Category;
