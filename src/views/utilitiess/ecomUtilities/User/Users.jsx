// // material-ui
// import { useTheme } from '@mui/material/styles';
// import Grid from '@mui/material/Grid';

// // project imports
// import MainCard from 'ui-component/cards/MainCard';

// import { gridSpacing } from 'store/constant';

// const Users = () => {
//   const theme = useTheme();

//   return (
//     <MainCard title="Ecommerce Users">ugtrdxyfv
//       <Grid container spacing={gridSpacing}></Grid>
//     </MainCard>
//   );
// };

// export default Users;

import React, { useEffect, useState } from "react";
import { getAllUserProfiles } from "views/API/UserApi";
import {
  Table, TableHead, TableBody, TableCell, TableRow,
  TableContainer, Paper, Typography, Pagination, Box
} from "@mui/material";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(0); // backend pages are 0-based
  const [totalPages, setTotalPages] = useState(0);

  const pageSize = 5;

  useEffect(() => {
    fetchUsers(page);
  }, [page]);

  const fetchUsers = async (pageNumber) => {
    try {
      const data = await getAllUserProfiles(pageNumber, pageSize);
      setUsers(data.content);
      setTotalPages(data.totalPages);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box p={2}>
      <Typography variant="h5" gutterBottom>
        Registered Users
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>User ID</TableCell>
              <TableCell>Username</TableCell>
              <TableCell>Full Name</TableCell>
              <TableCell>Mobile</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Inserted Date</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.userId}>
                <TableCell>{user.userId}</TableCell>
                <TableCell>{user.userName}</TableCell>
                <TableCell>{user.fullName || "-"}</TableCell>
                <TableCell>{user.mobileNumber}</TableCell>
                <TableCell>{user.email || "-"}</TableCell>
                <TableCell>{user.roleDto?.roleName}</TableCell>
                <TableCell>{new Date(user.insertedDate).toLocaleDateString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* ✅ Pagination */}
      <Box mt={2} display="flex" justifyContent="center">
        <Pagination
          count={totalPages}
          page={page + 1} // MUI Pagination is 1-based
          onChange={(e, value) => setPage(value - 1)}
          color="primary"
        />
      </Box>
    </Box>
  );
}
