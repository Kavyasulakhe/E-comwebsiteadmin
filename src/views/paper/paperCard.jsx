import React from 'react';
import { Grid, Card, CardContent, Typography, Avatar } from '@mui/material';
import { motion } from 'framer-motion';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import StreamIcon from '@mui/icons-material/Stream';
import DescriptionIcon from '@mui/icons-material/Description';
import TopicIcon from '@mui/icons-material/Topic';

const PaperCard = ({ data }) => {
  const mainBlue = '#005B88';
  const white = '#FFFFFF';

  const cards = [
    {
      title: 'MCQ Categories',
      value: data?.mcqCategories ?? 0,
      icon: <FormatListBulletedIcon fontSize="large" />
    },
    {
      title: 'MCQ Streams',
      value: data?.mcqStreams ?? 0,
      icon: <StreamIcon fontSize="large" />
    },
    {
      title: 'Question Paper Categories',
      value: data?.paperCategories ?? 0,
      icon: <DescriptionIcon fontSize="large" />
    },
    {
      title: 'Question Paper Topics',
      value: data?.paperTopics ?? 0,
      icon: <TopicIcon fontSize="large" />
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
                    color: white,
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

export default PaperCard;
