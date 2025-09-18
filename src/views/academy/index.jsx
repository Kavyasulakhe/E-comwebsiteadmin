import { useEffect, useState } from 'react';

// material-ui
import Grid from '@mui/material/Grid';

// project imports
import Banner from 'views/dashboard/Banner';
import AcademyCard from 'views/academy/academyCard'; 
import { gridSpacing } from 'store/constant';

// ==============================|| ACADEMY DASHBOARD ||============================== //

const Academy = () => {
  const [isLoading, setLoading] = useState(true);

  // Example data for academy cards
  const [data, setData] = useState({
    categories: 6,
    courses: 14,
    modules: 10,
    topics: 22
  });

  useEffect(() => {
    // You can fetch real data here
    setLoading(false);
  }, []);

  return (
    <Grid container spacing={gridSpacing}>
      <Grid item xs={12}>
        <Grid container spacing={gridSpacing}>
          {/* Banner */}
          <Grid item lg={12} md={12} sm={12} xs={12}>
            <Banner isLoading={isLoading} />
          </Grid>

          {/* ✅ Academy cards below the banner */}
          <Grid item lg={12} md={12} sm={12} xs={12}>
            <AcademyCard data={data} />
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default Academy;
