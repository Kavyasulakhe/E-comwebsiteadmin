import { useEffect, useState } from 'react';

// material-ui
import Grid from '@mui/material/Grid';

// project imports
import { gridSpacing } from 'store/constant';
import Banner from 'views/dashboard/Banner';
import UpSkillsCard from 'views/upSkills/upSkillsCard'; // ✅ import your card

// ==============================|| DEFAULT DASHBOARD ||============================== //

const upSkills = () => {
  const [isLoading, setLoading] = useState(true);

  // Example data for cards
  const [data, setData] = useState({
    categories: 5,
    courses: 12,
    modules: 8,
    topics: 20
  });

  useEffect(() => {
    // You can fetch real data here and update setData
    setLoading(false);
  }, []);

  return (
    <Grid container spacing={gridSpacing}>
      <Grid item xs={12}>
        <Grid container spacing={gridSpacing}>
          <Grid item lg={12} md={12} sm={12} xs={12}>
            <Banner isLoading={isLoading} />
          </Grid>

          {/* ✅ Add UpSkillsCard below the banner */}
          <Grid item lg={12} md={12} sm={12} xs={12}>
            <UpSkillsCard data={data} />
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default upSkills;
