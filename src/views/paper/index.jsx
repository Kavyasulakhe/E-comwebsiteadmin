import { useEffect, useState } from 'react';

// material-ui
import Grid from '@mui/material/Grid';

// project imports
import Banner from 'views/dashboard/Banner';
import PaperCard from 'views/paper/paperCard'; 
import { gridSpacing } from 'store/constant';

// ==============================|| ACADEMY DASHBOARD ||============================== //

const Academy = () => {
  const [isLoading, setLoading] = useState(true);

  // Example data for paper cards
  const [data, setData] = useState({
    mcqCategories: 8,
    mcqStreams: 15,
    paperCategories: 5,
    paperTopics: 18
  });

  useEffect(() => {
    // If needed, fetch real data here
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

          {/* ✅ Paper cards below banner */}
          <Grid item lg={12} md={12} sm={12} xs={12}>
            <PaperCard data={data} />
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default Academy;
