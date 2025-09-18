import React from 'react';
import { Grid, Card, CardContent, Typography, Avatar } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import CategoryIcon from '@mui/icons-material/Category';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
import { motion } from 'framer-motion';

const AcademyCard = ({ data }) => {
  const mainBlue = '#005B88';
  const white = '#FFFFFF';

  const cards = [
    {
      title: 'Academic Categories',
      value: data?.categories ?? 0,
      icon: <CategoryIcon fontSize="large" sx={{ color: white }} />
    },
    {
      title: 'Academic Courses',
      value: data?.courses ?? 0,
      icon: <SchoolIcon fontSize="large" sx={{ color: white }} />
    },
    {
      title: 'Academic Modules',
      value: data?.modules ?? 0,
      icon: <VideoLibraryIcon fontSize="large" sx={{ color: white }} />
    },
    {
      title: 'Academic Topics',
      value: data?.topics ?? 0,
      icon: <LibraryBooksIcon fontSize="large" sx={{ color: white }} />
    }
  ];

  return (
    <Grid container spacing={2}>
      {cards.map((card, index) => (
        <Grid item xs={12} sm={6} md={3} key={index}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <Card
              sx={{
                backgroundColor: white,
                color: mainBlue,
                borderRadius: 3,
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s, box-shadow 0.3s'
              }}
            >
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Avatar
                  sx={{
                    bgcolor: mainBlue,
                    width: 50,
                    height: 50,
                    mb: 2
                  }}
                >
                  {card.icon}
                </Avatar>
                <Typography variant="h5" sx={{ fontWeight: 500, textAlign: 'center' }}>
                  {card.title}
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, mt: 1 }}>
                  {card.value}
                </Typography>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      ))}
    </Grid>
  );
};

export default AcademyCard;
