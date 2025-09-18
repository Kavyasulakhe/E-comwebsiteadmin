import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Typography,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import Swal from 'sweetalert2';
import { BaseUrl } from 'BaseUrl';

const ExcelFile = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [mcqData, setMcqData] = useState([]);

  const user = JSON.parse(sessionStorage.getItem('user'));
  const headers = {
    Authorization: 'Bearer ' + user.accessToken
  };

  useEffect(() => {
    fetchMCQs();
  }, []);

  const fetchMCQs = async () => {
    try {
      const res = await fetch(`${BaseUrl}/mcqfile/v1/getAllMCQs`, {
        method: 'GET',
        headers: headers
      });

      if (res.ok) {
        const data = await res.json();
        setMcqData(data);
      } else {
        console.error('Failed to fetch MCQs');
      }
    } catch (error) {
      console.error('Error fetching MCQs:', error);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      Swal.fire('No file selected', 'Please choose a file first.', 'warning');
      return;
    }

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      setLoading(true);

      const res = await fetch(`${BaseUrl}/mcqfile/v1/uploadMCQFile`, {
        method: 'POST',
        headers: headers,
        body: formData
      });

      if (res.ok) {
        Swal.fire('Uploaded!', 'MCQ file uploaded and questions saved.', 'success');
        setSelectedFile(null);
        fetchMCQs(); // ✅ Fetch updated data after upload
      } else {
        const errorData = await res.json();
        Swal.fire('Error', errorData.message || 'Upload failed.', 'error');
      }
    } catch (error) {
      console.error('Upload error:', error);
      Swal.fire('Error', 'Something went wrong during upload.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Box
        sx={{
          border: '1px solid #ccc',
          borderRadius: 2,
          padding: 3,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          mt: 5,
          flexWrap: 'wrap',
          width: '450px',
          boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
          mx: 'auto'
        }}
      >
        <Button
          variant="contained"
          component="label"
          sx={{ backgroundColor: '#00afb5', color: 'white' }}
          startIcon={<UploadFileIcon />}
        >
          Choose File
          <input type="file" hidden accept=".csv" onChange={handleFileChange} />
        </Button>

        {selectedFile && (
          <Typography
            variant="body2"
            sx={{
              maxWidth: 150,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}
          >
            {selectedFile.name}
          </Typography>
        )}

        <Button
          variant="contained"
          sx={{ backgroundColor: '#00afb5', color: 'white' }}
          startIcon={<CloudUploadIcon />}
          onClick={handleUpload}
          disabled={loading}
        >
          {loading ? <CircularProgress size={20} sx={{ color: 'white' }} /> : 'Upload'}
        </Button>
      </Box>

      <Box sx={{ mt: 5, mx: 'auto', width: '90%' }}>
        <Typography variant="h4" sx={{ mb: 2 }}>
          MCQ Questions
        </Typography>

        <Paper>
          <TableContainer>
            <Table>
             <TableHead>
  <TableRow>
    <TableCell sx={{ fontWeight: 'bold' }}>Question</TableCell>
    <TableCell sx={{ fontWeight: 'bold' }}>Option A</TableCell>
    <TableCell sx={{ fontWeight: 'bold' }}>Option B</TableCell>
    <TableCell sx={{ fontWeight: 'bold' }}>Option C</TableCell>
    <TableCell sx={{ fontWeight: 'bold' }}>Option D</TableCell>
    <TableCell sx={{ fontWeight: 'bold' }}>Answer</TableCell>
  </TableRow>
</TableHead>

              <TableBody>
                {mcqData.map((mcq, index) => (
                  <TableRow key={index}>
                    <TableCell>{mcq.question}</TableCell>
                    <TableCell>{mcq.a}</TableCell>
                    <TableCell>{mcq.b}</TableCell>
                    <TableCell>{mcq.c}</TableCell>
                    <TableCell>{mcq.d}</TableCell>
                    <TableCell>{mcq.answer}</TableCell>
                  </TableRow>
                ))}
              </TableBody>

            </Table>
          </TableContainer>
        </Paper>
      </Box>
    </>
  );
};

export default ExcelFile;
