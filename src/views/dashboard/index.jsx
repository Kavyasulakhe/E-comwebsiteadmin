import { useEffect, useState } from 'react';

// material-ui
import Grid from '@mui/material/Grid';

// project imports
import Banner from './Banner';
import AcademyCard from 'views/academy/academyCard';
import UpSkillsCard from 'views/upSkills/upSkillsCard';
import PaperCard from 'views/paper/paperCard';

import { gridSpacing } from 'store/constant';

// ==============================|| DEFAULT DASHBOARD ||============================== //

const Dashboard = () => {
  const [isLoading, setLoading] = useState(true);

  // Example data with academic and upskills added
  const [data, setData] = useState({
    mcqCategories: 8,
    mcqStreams: 18888,
    paperCategories: 5,
    paperTopics: 18,
    academicCategories: 12,
    academicCourses: 20,
    academicModules: 25,
    academicTopics: 30,
    upskillCategories: 6,
    upskillCourses: 10,
    upskillModules: 12,
    upskillTopics: 14
  });

  useEffect(() => {
    // You can fetch your real data here if needed
    setLoading(false);
  }, []);

  return (
    <Grid container spacing={gridSpacing}>
      <Grid item xs={12}>
        <Grid container spacing={gridSpacing}>
          <Grid item lg={12} md={12} sm={12} xs={12}>
            <Banner isLoading={isLoading} />
          </Grid>

          {/* ✅ Academy cards below the banner */}
          {/* <Grid item lg={12} md={12} sm={12} xs={12}>
            <AcademyCard
              data={{
                categories: data.academicCategories,
                courses: data.academicCourses,
                modules: data.academicModules,
                topics: data.academicTopics
              }}
            />
          </Grid> */}

          {/* ✅ Paper cards below the banner */}
          {/* <Grid item lg={12} md={12} sm={12} xs={12}>
            <PaperCard data={data} />
          </Grid> */}

          {/* ✅ UpSkills cards below the banner */}
          {/* <Grid item lg={12} md={12} sm={12} xs={12}>
            <UpSkillsCard
              data={{
                categories: data.upskillCategories,
                courses: data.upskillCourses,
                modules: data.upskillModules,
                topics: data.upskillTopics
              }}
            />
          </Grid> */}
        </Grid>
      </Grid>
    </Grid>
  );
};

export default Dashboard;
