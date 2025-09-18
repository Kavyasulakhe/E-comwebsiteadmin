import React from 'react';
import { Grid, Typography } from '@mui/material';
import AcademyCategory from './Category';
import CourseDetails from '../CourseDetails'; // make sure this exists and is imported

const Master = () => {
  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <Typography variant="h2">Masters</Typography>
      </Grid>

      <Grid item xs={12} md={6}>
        <AcademyCategory />
      </Grid>
      <Grid item xs={12} md={6}>
        <CourseDetails />
      </Grid>
    </Grid>
  );
};

export default Master;
