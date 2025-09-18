

// import React, { useEffect, useState } from "react";
// import {
//   Box,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Typography,
//   TablePagination,
//   CircularProgress,
// } from "@mui/material";
// import {
//   getAllCustomersByPagination,
//   getCustomerByCustomerId,
// } from "views/API/CustomerApi";

// export default function Customer() {
//   const [customers, setCustomers] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(5);
//   const [totalElements, setTotalElements] = useState(0);
//   const [selectedCustomer, setSelectedCustomer] = useState(null);

//   // ✅ Fetch paginated customers
//   // const fetchCustomers = async () => {
//   //   setLoading(true);
//   //   try {
//   //     // page is 0-based in frontend, your API expects same -> ✅ correct
//   //     const data = await getAllCustomersByPagination(page, rowsPerPage);
//   //     setCustomers(data.content || []);
//   //     setTotalElements(data.totalElements || 0);
//   //   } catch (err) {
//   //     console.error("Error loading customers:", err);
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };
//   const fetchCustomers = async () => {
//   setLoading(true);
//   try {
//     // page + 1 because backend expects 1-based index
//     const data = await getAllCustomersByPagination(page + 1, rowsPerPage);
//     setCustomers(data.content || []);
//     setTotalElements(data.totalElements || 0);
//   } catch (err) {
//     console.error("Error loading customers:", err);
//   } finally {
//     setLoading(false);
//   }
// };

//   // ✅ Fetch single customer when row is clicked
//   const handleRowClick = async (id) => {
//     try {
//       const data = await getCustomerByCustomerId(id);
//       setSelectedCustomer(data);
//     } catch (err) {
//       console.error("Failed to fetch user info:", err);
//     }
//   };

//   // ✅ Initial + on page/rowsPerPage change
//   useEffect(() => {
//     fetchCustomers();
//     // eslint-disable-next-line
//   }, [page, rowsPerPage]);


//   return (
//     <Box p={3}>
//       <Typography variant="h5" gutterBottom>
//         Customers List
//       </Typography>

//       {loading ? (
//         <CircularProgress />
//       ) : (
//         <Paper>
//           <TableContainer>
//             <Table>
//               <TableHead sx={{ bgcolor: "#f5f5f5" }}>
//                 <TableRow>
//                   <TableCell>ID</TableCell>
//                   <TableCell>Full Name</TableCell>
//                   <TableCell>Username</TableCell>
//                   <TableCell>Email</TableCell>
//                   <TableCell>Mobile</TableCell>
//                   <TableCell>Active</TableCell>
//                   <TableCell>Inserted Date</TableCell>
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {customers.map((c) => (
//                   <TableRow
//                     key={c.customerId}
//                     hover
//                     sx={{ cursor: "pointer" }}
//                     onClick={() => handleRowClick(c.customerId)}
//                   >
//                     <TableCell>{c.customerId}</TableCell>
//                     <TableCell>{c.fullName}</TableCell>
//                     <TableCell>{c.userName}</TableCell>
//                     <TableCell>{c.email}</TableCell>
//                     <TableCell>{c.mobileNumber}</TableCell>
//                     <TableCell>{c.active ? "Yes" : "No"}</TableCell>
//                     <TableCell>
//                       {new Date(c.insertedDate).toLocaleString()}
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           </TableContainer>

//           <TablePagination
//             component="div"
//             count={totalElements}
//             page={page}
//             onPageChange={(e, newPage) => setPage(newPage)}
//             rowsPerPage={rowsPerPage}
//             onRowsPerPageChange={(e) => {
//               setRowsPerPage(parseInt(e.target.value, 10));
//               setPage(0);
//             }}
//           />
//         </Paper>
//       )}

//       {selectedCustomer && (
//         <Box mt={3} p={2} border="1px solid #ddd" borderRadius={2}>
//           <Typography variant="h6">Selected User</Typography>
//           <Typography>ID: {selectedCustomer.customerId}</Typography>
//           <Typography>Name: {selectedCustomer.fullName}</Typography>
//           <Typography>Email: {selectedCustomer.email}</Typography>
//           <Typography>Mobile: {selectedCustomer.mobileNumber}</Typography>
//           <Typography>
//             Active: {selectedCustomer.active ? "Yes" : "No"}
//           </Typography>
//           <Typography>
//             Inserted: {new Date(selectedCustomer.insertedDate).toLocaleString()}
//           </Typography>
//         </Box>
//       )}
//     </Box>
//   );
// }



import React, { useEffect, useState } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  TablePagination,
  CircularProgress,
} from "@mui/material";
import {
  getAllCustomersByPagination,
  getCustomerByCustomerId,
} from "views/API/CustomerApi";

export default function Customer() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [totalElements, setTotalElements] = useState(0);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  // ✅ Fetch paginated customers
  // const fetchCustomers = async () => {
  //   setLoading(true);
  //   try {
  //     // page is 0-based in frontend, your API expects same -> ✅ correct
  //     const data = await getAllCustomersByPagination(page, rowsPerPage);
  //     setCustomers(data.content || []);
  //     setTotalElements(data.totalElements || 0);
  //   } catch (err) {
  //     console.error("Error loading customers:", err);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const fetchCustomers = async () => {
  setLoading(true);
  try {
    // page + 1 because backend expects 1-based index
    const data = await getAllCustomersByPagination(page + 1, rowsPerPage);
    setCustomers(data.content || []);
    setTotalElements(data.totalElements || 0);
  } catch (err) {
    console.error("Error loading customers:", err);
  } finally {
    setLoading(false);
  }
};

  // ✅ Fetch single customer when row is clicked
  const handleRowClick = async (id) => {
    try {
      const data = await getCustomerByCustomerId(id);
      setSelectedCustomer(data);
    } catch (err) {
      console.error("Failed to fetch user info:", err);
    }
  };

  // ✅ Initial + on page/rowsPerPage change
  useEffect(() => {
    fetchCustomers();
    // eslint-disable-next-line
  }, [page, rowsPerPage]);


  return (
    <Box p={3}>
      <Typography variant="h5" gutterBottom>
        Customers List
      </Typography>

      {loading ? (
        <CircularProgress />
      ) : (
        <Paper>
          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: "#f5f5f5" }}>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Full Name</TableCell>
                  <TableCell>Username</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Mobile</TableCell>
                  <TableCell>Active</TableCell>
                  <TableCell>Inserted Date</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {customers.map((c) => (
                  <TableRow
                    key={c.customerId}
                    hover
                    sx={{  cursor: "pointer",
    bgcolor:
      selectedCustomer?.customerId === c.customerId ? "darkblue" : "inherit",
    color:
      selectedCustomer?.customerId === c.customerId ? "white" : "inherit",
    "&:hover": {
      bgcolor:
        selectedCustomer?.customerId === c.customerId
          ? "darkblue"
          : "#f0f0f0",
    }, }}
                    onClick={() => handleRowClick(c.customerId)}
                  >
                    <TableCell>{c.customerId}</TableCell>
                    <TableCell>{c.fullName}</TableCell>
                    <TableCell>{c.userName}</TableCell>
                    <TableCell>{c.email}</TableCell>
                    <TableCell>{c.mobileNumber}</TableCell>
                    <TableCell>{c.active ? "Yes" : "No"}</TableCell>
                    <TableCell>
                      {new Date(c.insertedDate).toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <TablePagination
            component="div"
            count={totalElements}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
          />
        </Paper>
      )}

      {selectedCustomer && (
        <Box mt={3} p={2} border="1px solid #ddd" borderRadius={2}>
          <Typography variant="h6">Selected User</Typography>
          <Typography>ID: {selectedCustomer.customerId}</Typography>
          <Typography>Name: {selectedCustomer.fullName}</Typography>
          <Typography>Email: {selectedCustomer.email}</Typography>
          <Typography>Mobile: {selectedCustomer.mobileNumber}</Typography>
          <Typography>
            Active: {selectedCustomer.active ? "Yes" : "No"}
          </Typography>
          <Typography>
            Inserted: {new Date(selectedCustomer.insertedDate).toLocaleString()}
          </Typography>
        </Box>
      )}
    </Box>
  );
}
