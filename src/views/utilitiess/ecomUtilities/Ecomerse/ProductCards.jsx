import React from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  TablePagination,
} from "@mui/material";

const ProductCards = ({
  products,
  page,
  rowsPerPage,
  onEdit,
  onDelete,
  setPage,
  setRowsPerPage,
}) => {
  const paginatedProducts = products.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box>
      <Grid container spacing={2}>
        {paginatedProducts.map((prod) => (
          <Grid item xs={12} sm={6} md={4} key={prod.productId}>
            <Card
              sx={{
                border: "1px solid #ddd",
                borderRadius: 2,
                transition: "0.3s",
                height: 550, // fixed card height
                display: "flex",
                flexDirection: "column",
                "&:hover": { boxShadow: 6, transform: "translateY(-4px)" },
              }}
            >
              <CardContent
                sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}
              >
                {/* Image */}
                {prod.productPicPath ? (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      height: 150,
                      mb: 2,
                      borderRadius: 2,
                      overflow: "hidden",
                      backgroundColor: "none",
                    }}
                  >
                    <Box
                      component="img"
                      src={prod.productPicPath}
                      alt={prod.productName}
                      sx={{
                        maxWidth: "100%",
                        maxHeight: "100%",
                        objectFit: "contain",
                        display: "block",
                      }}
                    />
                  </Box>
                ) : (
                  <Typography variant="body2" color="error" align="center">
                    No Image
                  </Typography>
                )}

                {/* Product Info */}
                <Typography
                  variant="h6"
                  align="center"
                  sx={{ fontWeight: "bold" }}
                >
                  {prod.productName}
                </Typography>
                {/* <Typography variant="body2" align="center" sx={{ mb: 1 }}>
                  {prod.specification}
                </Typography> */}
                <Typography
  variant="body2"
  align="center"
  sx={{
    mb: 1,
    display: "-webkit-box",
    WebkitLineClamp: 2, // ✅ show max 2 lines
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    textOverflow: "ellipsis",
  }}
>
  {prod.specification
    ? prod.specification.split(" ").slice(0, 10).join(" ") +
      (prod.specification.split(" ").length > 10 ? " ..." : "")
    : ""}
</Typography>

                <Typography align="center" sx={{ mb: 1 }}>
                  <strong>MRP:</strong> ₹{prod.productMrp} &nbsp; | &nbsp;
                  <strong>Price:</strong> ₹{prod.sellingcost}
                </Typography>

                {prod.discount > 0 && (
                  <Typography
                    variant="body2"
                    align="center"
                    color="success.main"
                  >
                    {prod.discount}% OFF
                  </Typography>
                )}

                <Typography align="center" sx={{ mb: 1 }}>
                  <strong>GST:</strong> {prod.gst}%, <strong>CGST:</strong>{" "}
                  {prod.cgst}%, <strong>SGST:</strong> {prod.sgst}%
                </Typography>
                <Typography align="center" sx={{ mb: 1 }}>
                  <strong>Category:</strong> {prod.categoryName}
                </Typography>

                {/* Buttons at bottom */}
                <Box sx={{ mt: "auto" }}>
                  <Grid container spacing={1} justifyContent="center">
                    <Grid item>
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => onEdit(prod)}
                      >
                        ViewMore
                      </Button>
                    </Grid>
                    <Grid item>
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => onEdit(prod)}
                      >
                        Edit
                      </Button>
                    </Grid>
                    <Grid item>
                      <Button
                        size="small"
                        color="error"
                        variant="outlined"
                        onClick={() => onDelete(prod.productId)}
                      >
                        Delete
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Pagination Controls */}
      <TablePagination
        component="div"
        rowsPerPageOptions={[10, 25]}
        count={products.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(+e.target.value);
          setPage(0);
        }}
      />
    </Box>
  );
};

export default ProductCards;
