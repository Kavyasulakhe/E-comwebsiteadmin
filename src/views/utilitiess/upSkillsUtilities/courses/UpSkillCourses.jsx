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
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  IconButton
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { DeleteForever, Edit } from '@mui/icons-material';
import MainCard from 'ui-component/cards/MainCard';
import { useState, useEffect } from 'react';
import moment from 'moment';
import YouTube from 'react-youtube';
import Swal from 'sweetalert2';

import {
  fetchUpSkillsCategories,
  fetchUpSkillsCourses,
  createUpskillCourse,
  updateUpskillCourse,
  deleteUpskillCourseById
} from 'views/API/UpskillsCategoryApi';

const extractYouTubeId = (url) => {
  if (!url) return '';
  const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.match(regex);
  return match ? match[1] : '';
};

const columns = [
  { id: 'courseId', label: 'ID' },
  { id: 'courseName', label: 'Name' },
  { id: 'description', label: 'Description' },
  { id: 'discount', label: 'Discount' },
  { id: 'handlingFee', label: 'Handling Fee' },
  { id: 'sellingPrice', label: 'Selling Price' },
  { id: 'subscriptionDays', label: 'Subscription Days' },
  { id: 'trailPeriod', label: 'Trail Period' },
  { id: 'categoryName', label: 'Category Name' },
  { id: 'videoUrl', label: 'Video URL' },
  { id: 'createdBy', label: 'Created By' },
  { id: 'updatedBy', label: 'Updated By' },
  { id: 'insertedDate', label: 'Inserted Date' },
  { id: 'updatedDate', label: 'Updated Date' },
  { id: 'actions', label: 'Actions' }
];

const UpSkillCourses = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [userdata, setUserData] = useState({
    courseId: 0,
    courseName: '',
    description: '',
    discount: '',
    handlingFee: '',
    sellingPrice: '',
    subscriptionDays: '',
    trailPeriod: '',
    videoUrl: '',
    categoryId: ''
  });
  const [errors, setErrors] = useState({});
  const [refreshTrigger, setRefreshTrigger] = useState(false);

  const user = JSON.parse(sessionStorage.getItem('user'));
  const headers = {
    'Content-type': 'application/json',
    Authorization: 'Bearer ' + user.accessToken
  };

  useEffect(() => {
    fetchAllData();
  }, [refreshTrigger]);

  const fetchAllData = async () => {
    await Promise.all([fetchCategories(), fetchCourses()]);
  };

  const fetchCourses = async () => {
    try {
      const res = await fetchUpSkillsCourses(headers);
      const data = res.data.content || [];
      const tableData = data.map((item) => ({
        courseId: item.courseId,
        courseName: item.courseName,
        description: item.description,
        discount: item.discount,
        handlingFee: item.handlingFee,
        sellingPrice: item.sellingPrice,
        subscriptionDays: item.subscriptionDays,
        trailPeriod: item.trailPeriod,
        categoryName: item.upskillCategoryDtoList?.categoryName || 'No Category',
        videoUrl: item.videoUrl,
        createdBy: item.createdBy?.userName || '',
        updatedBy: item.updatedBy?.userName || '',
        insertedDate: moment(item.insertedDate).format('L'),
        updatedDate: moment(item.updatedDate).format('L')
      }));
      setCourses(tableData);
    } catch (error) {
      console.error('Error fetching courses:', error);
      Swal.fire('Error', 'Failed to fetch courses.', 'error');
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetchUpSkillsCategories(headers);
      const fetched = res.data.content || [];
      const sorted = fetched.sort((a, b) => a.categoryName.localeCompare(b.categoryName));
      setCategories(sorted);
    } catch (error) {
      console.error('Error fetching categories:', error);
      Swal.fire('Error', 'Failed to fetch categories.', 'error');
    }
  };

  const handleAddCourse = () => {
    setEditMode(false);
    setUserData({
      courseId: 0,
      courseName: '',
      description: '',
      discount: '',
      handlingFee: '',
      sellingPrice: '',
      subscriptionDays: '',
      trailPeriod: '',
      videoUrl: '',
      categoryId: ''
    });
    setErrors({});
    setOpen(true);
  };

  const handleEditCourse = (course) => {
    setEditMode(true);
    const selectedCourse = courses.find((c) => c.courseId === course.courseId);
    const selectedCategory = categories.find((c) => c.categoryName === course.categoryName);
    setUserData({
      courseId: selectedCourse.courseId,
      courseName: selectedCourse.courseName,
      description: selectedCourse.description,
      discount: selectedCourse.discount,
      handlingFee: selectedCourse.handlingFee,
      sellingPrice: selectedCourse.sellingPrice,
      subscriptionDays: selectedCourse.subscriptionDays,
      trailPeriod: selectedCourse.trailPeriod,
      videoUrl: selectedCourse.videoUrl,
      categoryId: selectedCategory?.categoryId || ''
    });
    setOpen(true);
  };

  const handleDeleteCourse = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      try {
        await deleteUpskillCourseById(headers, id);
        Swal.fire('Deleted!', 'Course has been deleted.', 'success');
        setRefreshTrigger((prev) => !prev);
      } catch (err) {
        console.error('Error deleting:', err);
        Swal.fire('Error', err?.response?.data?.message || 'Deletion failed.', 'error');
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!userdata.courseName.trim()) newErrors.courseName = 'Enter name';
    if (!userdata.description.trim()) newErrors.description = 'Enter description';
    if (!userdata.videoUrl.trim()) newErrors.videoUrl = 'Enter video URL';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    const now = new Date().toISOString();
    const selectedCat = categories.find((c) => c.categoryId === userdata.categoryId) || {
      categoryId: 0,
      categoryName: ''
    };

    const payload = {
      ...userdata,
      discount: Number(userdata.discount) || 0,
      handlingFee: Number(userdata.handlingFee) || 0,
      sellingPrice: Number(userdata.sellingPrice) || 0,
      subscriptionDays: Number(userdata.subscriptionDays) || 0,
      trailPeriod: Number(userdata.trailPeriod) || 0,
      insertedDate: userdata.insertedDate || now,
      updatedDate: now,
      createdBy: user,
      updatedBy: user,
      upskillCategoryDtoList: {
        categoryId: selectedCat.categoryId,
        categoryName: selectedCat.categoryName
      }
    };

    try {
      if (editMode) {
        await updateUpskillCourse(headers, payload);
        Swal.fire('Success', 'Course updated successfully!', 'success');
      } else {
        await createUpskillCourse(headers, payload);
        Swal.fire('Success', 'Course created successfully!', 'success');
      }
      setOpen(false);
      setRefreshTrigger((prev) => !prev);
    } catch (error) {
      console.error('Submit error:', error);
      Swal.fire('Error', 'Failed to save course.', 'error');
    }
  };

  const changeHandler = (e) => {
    setUserData({ ...userdata, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  return (
    <MainCard
      title={
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <span>Upskill Courses</span>
          <Button variant="contained" onClick={handleAddCourse}>
            Add <AddIcon />
          </Button>
        </Box>
      }
    >
      <Paper>
        <TableContainer sx={{ maxHeight: 440 }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                {columns.map((col) => (
                  <TableCell key={col.id}>{col.label}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {courses.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
                <TableRow key={row.courseId}>
                  {columns.map((col) => (
                    <TableCell key={col.id}>
                      {col.id === 'actions' ? (
                        <>
                          <IconButton onClick={() => handleEditCourse(row)} color="primary">
                            <Edit />
                          </IconButton>
                          <IconButton onClick={() => handleDeleteCourse(row.courseId)} color="error">
                            <DeleteForever />
                          </IconButton>
                        </>
                      ) : col.id === 'videoUrl' ? (
                        extractYouTubeId(row.videoUrl) ? (
                          <YouTube videoId={extractYouTubeId(row.videoUrl)} opts={{ width: '250', height: '150' }} />
                        ) : (
                          'Invalid URL'
                        )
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
          rowsPerPageOptions={[10, 25]}
          component="div"
          count={courses.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(+e.target.value);
            setPage(0);
          }}
        />
      </Paper>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="md">
        <DialogTitle>{editMode ? 'Edit Course' : 'Add Course'}</DialogTitle>
        <Box component="form" onSubmit={handleSubmit} sx={{ p: 3 }}>
          <Grid container spacing={2}>
            {[
              { label: 'Course Name', name: 'courseName' },
              { label: 'Description', name: 'description', multiline: true },
              { label: 'Discount', name: 'discount' },
              { label: 'Handling Fee', name: 'handlingFee' },
              { label: 'Selling Price', name: 'sellingPrice' },
              { label: 'Subscription Days', name: 'subscriptionDays' },
              { label: 'Trail Period', name: 'trailPeriod' },
              { label: 'Video URL', name: 'videoUrl' }
            ].map((field) => (
              <Grid item xs={12} key={field.name}>
                <TextField
                  fullWidth
                  label={field.label}
                  name={field.name}
                  value={userdata[field.name]}
                  onChange={changeHandler}
                  error={!!errors[field.name]}
                  helperText={errors[field.name]}
                  multiline={field.multiline || false}
                />
              </Grid>
            ))}

            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select name="categoryId" value={userdata.categoryId} onChange={changeHandler}>
                  {categories.map((cat) => (
                    <MenuItem key={cat.categoryId} value={cat.categoryId}>
                      {cat.categoryName}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
          <DialogActions sx={{ mt: 2 }}>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained">
              {editMode ? 'Update' : 'Save'}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </MainCard>
  );
};

export default UpSkillCourses;
