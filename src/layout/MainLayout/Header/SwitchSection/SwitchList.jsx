// import PropTypes from 'prop-types';
// import { useTheme } from '@mui/material/styles';
// import List from '@mui/material/List';
// import ListItem from '@mui/material/ListItem';
// import ListItemText from '@mui/material/ListItemText';
// import Divider from '@mui/material/Divider';
// import Box from '@mui/material/Box';
// import { useNavigate } from 'react-router-dom';

// const ListItemWrapper = ({ children }) => {
//   return (
//     <Box
//       sx={{
//         p: 1,
//         borderBottom: '1px solid',
//         borderColor: 'divider',
//         cursor: 'pointer',
//         '&:hover': {
//           bgcolor: 'primary.light'
//         }
//       }}
//     >
//       {children}
//     </Box>
//   );
// };

// ListItemWrapper.propTypes = {
//   children: PropTypes.node
// };

// const SwitchList = ({ setSelectedSwitch, setOpen }) => {
//   const theme = useTheme();
//   const navigate = useNavigate();

//   const handleMcq = () => {
//     setSelectedSwitch('Dashboard');
//     navigate('/dashboard');
//     setOpen(false);
//   };

//   // const handleproduct = () => {
//   //   setSelectedSwitch('Manage My Product');
//   //   navigate('/dashboard');
//   //   setOpen(false);
//   // };
//   const handleEcom = () => {
//     setSelectedSwitch('Ecommerce');
//     navigate('/ecommerce');
//     setOpen(false);
//   };

//   const handleAcademy = () => {
//     setSelectedSwitch('Academic');
//     navigate('/academy');
//     setOpen(false);
//   };

//   const handleUpSkills = () => {
//     setSelectedSwitch('Upskills');
//     navigate('/upSkills');
//     setOpen(false);
//   };

//   const handlePaper = () => {
//     setSelectedSwitch('Papers');
//     navigate('/papers');
//     setOpen(false);
//   };

//   return (
//     <List
//       sx={{
//         width: '100%',
//         maxWidth: 330,
//         py: 0,
//         borderRadius: '10px',
//         [theme.breakpoints.down('md')]: {
//           maxWidth: 300
//         },
//         '& .MuiListItemSecondaryAction-root': {
//           top: 22
//         },
//         '& .MuiDivider-root': {
//           my: 0
//         },
//         '& .list-container': {
//           pl: 7
//         }
//       }}
//     >
//       <ListItemWrapper>
//         <ListItem alignItems="center" onClick={handleMcq}>
//           <ListItemText primary="Dashboard" />
//         </ListItem>
//       </ListItemWrapper>
//       <Divider />
//       <ListItemWrapper>
//         <ListItem alignItems="center" onClick={handleEcom}>
//           <ListItemText primary="Ecommerce" />
//         </ListItem>
//       </ListItemWrapper>
//       <Divider />
//       <ListItemWrapper>
//         <ListItem alignItems="center" onClick={handlePaper}>
//           <ListItemText primary="Papers" />
//         </ListItem>
//       </ListItemWrapper>
//       <Divider />
//       <ListItemWrapper>
//         <ListItem alignItems="center" onClick={handleAcademy}>
//           <ListItemText primary="Academic" />
//         </ListItem>
//       </ListItemWrapper>
//       <Divider />
//       <ListItemWrapper>
//         <ListItem alignItems="center" onClick={handleUpSkills}>
//           <ListItemText primary="Upskills" />
//         </ListItem>
//       </ListItemWrapper>
//       <Divider />
//       {/* <ListItemWrapper>
//         <ListItem alignItems="center">
//           <ListItemText primary="Research" />
//         </ListItem>
//       </ListItemWrapper> */}
//       {/* <Divider /> */}
//       {/* <ListItemWrapper>
//         <ListItem alignItems="center">
//           <ListItemText primary="Ecommerce" />
//         </ListItem>
//       </ListItemWrapper> */}
//       {/* <Divider />
//       <ListItemWrapper>
//         <ListItem alignItems="center" onClick={handleproduct}>
//           <ListItemText primary="Manage My Product" />
//         </ListItem>
//       </ListItemWrapper>
//       <Divider /> */}
//       {/* <ListItemWrapper>
//         <ListItem alignItems="center">
//           <ListItemText primary="Services" />
//         </ListItem>
//       </ListItemWrapper>
//       <Divider /> */}
//       <ListItemWrapper>
//         <ListItem alignItems="center">
//           <ListItemText primary="Document" />
//         </ListItem>
//       </ListItemWrapper>
//     </List>
//   );
// };

// SwitchList.propTypes = {
//   setSelectedSwitch: PropTypes.func.isRequired,
//   setOpen: PropTypes.func.isRequired
// };

// export default SwitchList;

// import React, { useState } from 'react';
// import PropTypes from 'prop-types';
// import { useTheme } from '@mui/material/styles';
// import { useNavigate } from 'react-router-dom';
// import {
//   List,
//   ListItem,
//   ListItemText,
//   Divider,
//   Box,
//   Collapse
// } from '@mui/material';
// import { ExpandLess, ExpandMore } from '@mui/icons-material';

// const ListItemWrapper = ({ children }) => (
//   <Box
//     sx={{
//       p: 1,
//       borderBottom: '1px solid',
//       borderColor: 'divider',
//       cursor: 'pointer',
//       '&:hover': {
//         bgcolor: 'primary.light'
//       }
//     }}
//   >
//     {children}
//   </Box>
// );

// ListItemWrapper.propTypes = {
//   children: PropTypes.node
// };

// const SwitchList = ({ setSelectedSwitch, setOpen }) => {
//   const theme = useTheme();
//   const navigate = useNavigate();
//   const [ecomOpen, setEcomOpen] = useState(false);

//   const toggleEcomSubmenu = () => setEcomOpen(!ecomOpen);

//   const handleNavigate = (label, path) => {
//     setSelectedSwitch(label);
//     navigate(path);
//     setOpen(false);
//   };

//   return (
//     <List
//       sx={{
//         width: '100%',
//         maxWidth: 330,
//         py: 0,
//         borderRadius: '10px',
//         [theme.breakpoints.down('md')]: {
//           maxWidth: 300
//         },
//         '& .MuiListItemSecondaryAction-root': {
//           top: 22
//         },
//         '& .MuiDivider-root': {
//           my: 0
//         },
//         '& .list-container': {
//           pl: 7
//         }
//       }}
//     >
//       <ListItemWrapper>
//         <ListItem onClick={() => handleNavigate('Dashboard', '/dashboard')}>
//           <ListItemText primary="Dashboard" />
//         </ListItem>
//       </ListItemWrapper>
//       <Divider />

//       <ListItemWrapper>
//         <ListItem onClick={toggleEcomSubmenu}>
//           <ListItemText primary="Ecommerce" />
//           {ecomOpen ? <ExpandLess /> : <ExpandMore />}
//         </ListItem>
//         <Collapse in={ecomOpen} timeout="auto" unmountOnExit>
//           <List component="div" disablePadding>
//             <ListItem sx={{ pl: 4 }} onClick={() => handleNavigate('Masters', '/ecommerce/masters')}>
//               <ListItemText primary="Masters" />
//             </ListItem>
//             <ListItem sx={{ pl: 4 }} onClick={() => handleNavigate('Ecommerce Home', '/ecommerce')}>
//               <ListItemText primary="Ecommerce Home" />
//             </ListItem>
//           </List>
//         </Collapse>
//       </ListItemWrapper>
//       <Divider />

//       <ListItemWrapper>
//         <ListItem onClick={() => handleNavigate('Papers', '/papers')}>
//           <ListItemText primary="Papers" />
//         </ListItem>
//       </ListItemWrapper>
//       <Divider />

//       <ListItemWrapper>
//         <ListItem onClick={() => handleNavigate('Academic', '/academy')}>
//           <ListItemText primary="Academic" />
//         </ListItem>
//       </ListItemWrapper>
//       <Divider />

//       <ListItemWrapper>
//         <ListItem onClick={() => handleNavigate('Upskills', '/upSkills')}>
//           <ListItemText primary="Upskills" />
//         </ListItem>
//       </ListItemWrapper>
//       <Divider />

//       <ListItemWrapper>
//         <ListItem>
//           <ListItemText primary="Document" />
//         </ListItem>
//       </ListItemWrapper>
//     </List>
//   );
// };

// SwitchList.propTypes = {
//   setSelectedSwitch: PropTypes.func.isRequired,
//   setOpen: PropTypes.func.isRequired
// };

// export default SwitchList;

//new changes
import React from 'react';
import PropTypes from 'prop-types';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import {
  List,
  ListItem,
  ListItemText,
  Divider,
  Box
} from '@mui/material';

const ListItemWrapper = ({ children }) => (
  <Box
    sx={{
      p: 1,
      borderBottom: '1px solid',
      borderColor: 'divider',
      cursor: 'pointer',
      '&:hover': {
        bgcolor: 'primary.light'
      }
    }}
  >
    {children}
  </Box>
);

ListItemWrapper.propTypes = {
  children: PropTypes.node
};

const SwitchList = ({ setSelectedSwitch, setOpen }) => {
  const theme = useTheme();
  const navigate = useNavigate();

  const handleNavigate = (label, path) => {
    setSelectedSwitch(label);
    navigate(path);
    setOpen(false);
  };

  return (
    <List
      sx={{
        width: '100%',
        maxWidth: 330,
        py: 0,
        borderRadius: '10px',
        [theme.breakpoints.down('md')]: {
          maxWidth: 300
        },
        '& .MuiListItemSecondaryAction-root': {
          top: 22
        },
        '& .MuiDivider-root': {
          my: 0
        },
        '& .list-container': {
          pl: 7
        }
      }}
    >
      <ListItemWrapper>
        <ListItem onClick={() => handleNavigate('Dashboard', '/dashboard')}>
          <ListItemText primary="Dashboard" />
        </ListItem>
      </ListItemWrapper>
      <Divider />

      <ListItemWrapper>
        <ListItem onClick={() => handleNavigate('Ecommerce', '/ecommerce')}>
          <ListItemText primary="Ecommerce" />
        </ListItem>
      </ListItemWrapper>
      <Divider />

      {/* <ListItemWrapper>
        <ListItem onClick={() => handleNavigate('Papers', '/papers')}>
          <ListItemText primary="Papers" />
        </ListItem>
      </ListItemWrapper>
      <Divider /> */}

      {/* <ListItemWrapper>
        <ListItem onClick={() => handleNavigate('Academic', '/academy')}>
          <ListItemText primary="Academic" />
        </ListItem>
      </ListItemWrapper>
      <Divider /> */}

      {/* <ListItemWrapper>
        <ListItem onClick={() => handleNavigate('Upskills', '/upSkills')}>
          <ListItemText primary="Upskills" />
        </ListItem>
      </ListItemWrapper>
      <Divider /> */}

      {/* <ListItemWrapper>
        <ListItem>
          <ListItemText primary="Document" />
        </ListItem>
      </ListItemWrapper> */}
    </List>
  );
};

SwitchList.propTypes = {
  setSelectedSwitch: PropTypes.func.isRequired,
  setOpen: PropTypes.func.isRequired
};

export default SwitchList;
