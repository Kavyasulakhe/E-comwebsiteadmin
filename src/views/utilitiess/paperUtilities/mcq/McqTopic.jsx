import * as React from 'react';
import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogTitle,
    TextField,
    Container,
    IconButton,
    Grid,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TablePagination,
    TableRow
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { DeleteForever, Edit } from '@mui/icons-material';
import MainCard from 'ui-component/cards/MainCard';
import { gridSpacing } from 'store/constant';
import { useState, useEffect } from 'react';
import moment from 'moment';
import Swal from 'sweetalert2';
import {
    createMCQTopic,
    getAllMCQTopics,
    getMCQTopicById,
    updateMCQTopic,
    deleteMCQTopicById
} from 'views/API/SetPaperAPi';

const columns = [
    { id: 'topicId', label: 'ID' },
    { id: 'topicName', label: 'Name', minWidth: 100 },
    { id: 'description', label: 'Description', minWidth: 100 },
    { id: 'streamId', label: 'Stream ID', align: 'right' },
    { id: 'createdBy', label: 'Created By', align: 'right' },
    { id: 'updatedBy', label: 'Updated By', align: 'right' },
    { id: 'insertedDate', label: 'Inserted Date', align: 'right' },
    { id: 'updatedDate', label: 'Updated Date', align: 'right' },
    { id: 'actions', label: 'Actions', align: 'right' }
];

const McqTopic = () => {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [topics, setTopics] = useState([]);
    const [open, setOpen] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [userdata, setUserData] = useState({
        topicName: '',
        description: '',
        streamId: ''
    });
    const [errors, setErrors] = useState({});
    const [refreshTrigger, setRefreshTrigger] = useState(false);
    const [topicId, setTopicId] = useState(null);

    const user = JSON.parse(sessionStorage.getItem('user'));
    const headers = {
        'Content-type': 'application/json',
        Authorization: 'Bearer ' + user.accessToken
    };

    const FetchData = async () => {
        try {
            const res = await getAllMCQTopics(headers);
            const fetchedData = res || [];
            const tableData = fetchedData.map((p) => ({
                topicId: p.topicId || 'N/A',
                topicName: p.topicName || 'No Name',
                description: p.description || 'No Description',
                streamId: p.streamId || 'N/A',
                insertedDate: p.insertedDate ? moment(p.insertedDate).format('L') : 'N/A',
                updatedDate: p.updatedDate ? moment(p.updatedDate).format('L') : 'N/A',
                createdBy: p.createdBy?.userName || 'No User',
                updatedBy: p.updatedBy?.userName || 'No User'
            }));
            setTopics(tableData);
        } catch (error) {
            console.error('Error fetching topics:', error);
            setTopics([]);
        }
    };

    useEffect(() => {
        FetchData();
    }, [refreshTrigger]);

    const validateForm = () => {
        const newErrors = {};
        if (!userdata.topicName || userdata.topicName.trim() === '') {
            newErrors.topicName = 'Enter the topic name';
        }
        if (!userdata.description || userdata.description.trim() === '') {
            newErrors.description = 'Enter the description';
        }
        if (!userdata.streamId || userdata.streamId.trim() === '') {
            newErrors.streamId = 'Enter the stream ID';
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
        setUserData({ topicName: '', description: '', streamId: '' });
        setOpen(true);
    };

    const handleEdit = async (topicId) => {
        setEditMode(true);
        setOpen(true);
        try {
            const res = await getMCQTopicById(headers, topicId);
            const det = res;
            if (det && det.topicId) {
                setTopicId(det.topicId);
                setUserData({
                    topicName: det.topicName || '',
                    description: det.description || '',
                    streamId: det.streamId ? det.streamId.toString() : ''
                });
            } else {
                console.error('Topic data missing');
            }
        } catch (error) {
            console.error('Error fetching topic details:', error);
        }
    };

    const handleSave = async (event) => {
        event.preventDefault();
        const formErrors = validateForm();
        setErrors(formErrors);

        if (Object.keys(formErrors).length === 0) {
            try {
                const payload = {
                    topicName: userdata.topicName,
                    description: userdata.description,
                    streamId: parseInt(userdata.streamId, 10)
                };

                if (editMode) {
                    if (!topicId) {
                        console.error('Topic ID missing');
                        return;
                    }
                    payload.topicId = topicId;
                    payload.updatedBy = { userId: user.userId };
                    await updateMCQTopic(headers, payload);
                } else {
                    payload.createdBy = { userId: user.userId };
                    payload.updatedBy = { userId: user.userId }; // Optional: for consistency
                    await createMCQTopic(headers, payload);
                }

                setOpen(false);
                setRefreshTrigger((prev) => !prev);
            } catch (error) {
                console.error('Error while saving topic:', error);
            }
        }
    };

    const handleDelete = async (topicId) => {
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
                await deleteMCQTopicById(headers, topicId);
                setRefreshTrigger(!refreshTrigger);
            } catch (error) {
                console.error('Error deleting topic:', error);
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
                    <span>MCQ Topic</span>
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
                            {topics.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
                                <TableRow hover role="checkbox" tabIndex={-1} key={row.topicId}>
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
                                                    <IconButton onClick={() => handleEdit(row.topicId)} style={{ color: '#00afb5' }}>
                                                        <Edit />
                                                    </IconButton>
                                                    <IconButton onClick={() => handleDelete(row.topicId)} color="error">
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
                    count={topics.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </Paper>

            <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="md">
                <DialogTitle sx={{ fontSize: '16px' }}>{editMode ? 'Edit Topic' : 'Add Topic'}</DialogTitle>
                <Box component="form" noValidate sx={{ p: 3 }} onSubmit={handleSave}>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Topic Name"
                                name="topicName"
                                value={userdata.topicName}
                                onChange={changeHandler}
                                error={!!errors.topicName}
                                helperText={errors.topicName}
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
                            <TextField
                                fullWidth
                                label="Stream ID"
                                name="streamId"
                                value={userdata.streamId}
                                onChange={changeHandler}
                                error={!!errors.streamId}
                                helperText={errors.streamId}
                            />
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

export default McqTopic;
