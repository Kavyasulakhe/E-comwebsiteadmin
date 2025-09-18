import React from 'react';
import { Grid, Card, CardContent, Typography, Button } from '@mui/material';

const CategoryCards = ({ categories, page, rowsPerPage, onEdit, onDelete }) => {
  return (
    <Grid container spacing={2}>
      {categories
        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
        .map((cat) => (
          <Grid item xs={12} sm={6} md={4} key={cat.categoryId}>
            <Card
              sx={{
                border: '1px solid #ddd',
                borderRadius: 2,
                transition: '0.3s',
                '&:hover': { boxShadow: 6, transform: 'translateY(-4px)' },
              }}
            >
              <CardContent>
                {cat.picPath ? (
                  <img
                    src={cat.picPath}
                    alt={cat.picName || 'Category'}
                    style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '8px' }}
                  />
                ) : (
                  <Typography variant="body2" color="error">
                    No Image
                  </Typography>
                )}

                <Typography variant="h6" align="center" sx={{ mt: 2, fontWeight: 'bold' }}>
                  {cat.categoryName}
                </Typography>
                <Typography variant="body2" align="center" sx={{ mb: 2, color: 'text.secondary' }}>
                  {cat.description}
                </Typography>

                <Grid container spacing={1} justifyContent="center">
                     <Grid item>
                    <Button size="small" variant="outlined" onClick={() => onEdit(cat.categoryId)}>
                    ViewMore
                    </Button>
                  </Grid>
                  <Grid item>
                    <Button size="small" variant="outlined" onClick={() => onEdit(cat.categoryId)}>
                      Edit
                    </Button>
                  </Grid>
                  <Grid item>
                    <Button size="small" color="error" variant="outlined" onClick={() => onDelete(cat.categoryId)}>
                      Delete
                    </Button>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        ))}
    </Grid>
  );
};

export default CategoryCards;