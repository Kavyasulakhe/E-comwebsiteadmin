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
    FormControl,
    InputLabel,
    Select,
    MenuItem,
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
    createMCQStream,
    deleteMCQStreamById,
    getAllMCQStreams,
    getMCQStreamById,
    updateMCQStream,
    fetchMcqCategory,
    getAllMCQStreamFullDetails,
} from 'views/API/SetPaperAPi';

const columns = [
    { id: 'streamId', label: 'ID' },
    { id: 'streamName', label: 'Stream Name', minWidth: 100 },
    { id: 'description', label: 'Description', minWidth: 100 },
    { id: 'categoryName', label: 'Category', minWidth: 100 }, // ✅ Added column
    { id: 'createdBy', label: 'Created By', align: 'right' },
    { id: 'updatedBy', label: 'Updated By', align: 'right' },
    { id: 'insertedDate', label: 'Inserted Date', align: 'right' },
    { id: 'updatedDate', label: 'Updated Date', align: 'right' },
    { id: 'actions', label: 'Actions', align: 'right' }
];

const McqStream = () => {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [streams, setStreams] = useState([]);
    const [open, setOpen] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [userdata, setUserData] = useState({
        streamName: '',
        description: '',
        mCQCategory: ''
    });
    const [errors, setErrors] = useState({});
    const [refreshTrigger, setRefreshTrigger] = useState(false);
    const [streamId, setStreamId] = useState(null);
    const [categories, setCategories] = useState([]);

    const user = JSON.parse(sessionStorage.getItem('user'));
    const headers = {
        'Content-type': 'application/json',
        Authorization: 'Bearer ' + user.accessToken
    };

    const FetchStreams = async () => {
        try {
            const res = await getAllMCQStreamFullDetails(headers);

            const tableData = res.map((p) => ({
                streamId: p.streamId || 'N/A',
                streamName: p.streamName || 'No Name',
                description: p.description || 'No Description',
                categoryName: p.mCQCategory?.categoryName || 'No Category', // ✅ Added field
                insertedDate: p.insertedDate ? moment(p.insertedDate).format('L') : 'N/A',
                updatedDate: p.updatedDate ? moment(p.updatedDate).format('L') : 'N/A',
                createdBy: p.createdBy?.userName || 'No User',
                updatedBy: p.updatedBy?.userName || 'No User'
            }));
            setStreams(tableData);
        } catch (error) {
            console.error('Error fetching full MCQ stream details:', error);
            setStreams([]);
        }
    };

    const FetchCategories = async () => {
        try {
            const res = await fetchMcqCategory(headers);
            setCategories(res.content || []);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    useEffect(() => {
        FetchStreams();
        FetchCategories();
    }, [refreshTrigger]);

    const validateForm = () => {
        const newErrors = {};
        if (!userdata.streamName || userdata.streamName.trim() === '') {
            newErrors.streamName = 'Enter stream name';
        }
        if (!userdata.description || userdata.description.trim() === '') {
            newErrors.description = 'Enter description';
        }
        if (!userdata.mCQCategory) {
            newErrors.mCQCategory = 'Select category';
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

    const handleAdd = () => {
        setEditMode(false);
        setUserData({
            streamName: '',
            description: '',
            mCQCategory: ''
        });
        setOpen(true);
    };

    const handleEdit = async (id) => {
        setEditMode(true);
        setOpen(true);
        try {
            const res = await getMCQStreamById(headers, id);
            setStreamId(res.streamId);
            setUserData({
                streamName: res.streamName || '',
                description: res.description || '',
                mCQCategory: res.mCQCategory?.categoryId || ''
            });
        } catch (error) {
            console.error('Error fetching stream details:', error);
        }
    };

    const handleSave = async (event) => {
        event.preventDefault();
        const formErrors = validateForm();
        setErrors(formErrors);

        if (Object.keys(formErrors).length === 0) {
            const payload = {
                streamName: userdata.streamName,
                description: userdata.description,
                mCQCategory: { categoryId: userdata.mCQCategory }
            };
            if (editMode) {
                payload.streamId = streamId;
                payload.updatedBy = { userId: user.userId };
                await updateMCQStream(headers, payload);
            } else {
                payload.createdBy = { userId: user.userId };
                await createMCQStream(headers, payload);
            }
            setOpen(false);
            setRefreshTrigger(!refreshTrigger);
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
                await deleteMCQStreamById(headers, id);
                setRefreshTrigger(!refreshTrigger);
            } catch (error) {
                console.error('Error deleting stream:', error);
            }
        }
    };

    const handleChangePage = (event, newPage) => setPage(newPage);
    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(+event.target.value);
        setPage(0);
    };

    return (
        <MainCard
            title={
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>MCQ Stream</span>
                    <Button
                        variant="contained"
                        sx={{ display: 'flex', alignItems: 'center', fontSize: '15px', backgroundColor: "#00afb5", color: 'white' }}
                        onClick={handleAdd}
                    >
                        Add
                        <AddIcon sx={{ color: '#fff' }} />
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
                                    <TableCell key={column.id} align={column.align} style={{ minWidth: column.minWidth, fontWeight: 600, fontSize: 15 }}>
                                        {column.label}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {streams.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
                                <TableRow hover key={row.streamId}>
                                    {columns.map((column) => (
                                        <TableCell key={column.id} align={column.align}>
                                            {column.id === 'description' ? (
                                                <Box
                                                    sx={{
                                                        maxWidth: 200,
                                                        whiteSpace: 'nowrap',
                                                        overflow: 'hidden',
                                                        textOverflow: 'ellipsis'
                                                    }}
                                                    title={row.description}
                                                >
                                                    {row.description}
                                                </Box>
                                            ) : column.id === 'actions' ? (
                                                <>
                                                    <IconButton onClick={() => handleEdit(row.streamId)} style={{ color: '#00afb5' }}>
                                                        <Edit />
                                                    </IconButton>
                                                    <IconButton onClick={() => handleDelete(row.streamId)} color="error">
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
                    count={streams.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </Paper>

            <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="md">
                <DialogTitle sx={{ fontSize: '16px' }}>{editMode ? 'Edit Stream' : 'Add Stream'}</DialogTitle>
                <Box component="form" noValidate sx={{ p: 3 }} onSubmit={handleSave}>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Stream Name"
                                name="streamName"
                                value={userdata.streamName}
                                onChange={changeHandler}
                                error={!!errors.streamName}
                                helperText={errors.streamName}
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
                        <Grid item xs={12}>
                            <FormControl fullWidth error={!!errors.mCQCategory}>
                                <InputLabel>Category</InputLabel>
                                <Select
                                    name="mCQCategory"
                                    value={userdata.mCQCategory}
                                    label="Category"
                                    onChange={changeHandler}
                                >
                                    {categories.map((cat) => (
                                        <MenuItem key={cat.categoryId} value={cat.categoryId}>
                                            {cat.categoryName}
                                        </MenuItem>
                                    ))}
                                </Select>
                                {errors.mCQCategory && (
                                    <Box sx={{ color: 'red', mt: 1 }}>{errors.mCQCategory}</Box>
                                )}
                            </FormControl>
                        </Grid>
                    </Grid>
                    <DialogActions>
                        <Button type="submit" variant="contained" style={{ backgroundColor: '#00afb5', color: 'white' }}>
                            {editMode ? 'Edit' : 'Add'}
                        </Button>
                        <Button onClick={() => setOpen(false)} style={{ color: "#00afb5" }}>Cancel</Button>
                    </DialogActions>
                </Box>
            </Dialog>
        </MainCard>
    );
};

export default McqStream;
