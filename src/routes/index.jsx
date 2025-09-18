import { createBrowserRouter } from 'react-router-dom';

// route modules
import MainRoutes from './MainRoutes';
import EcomRoutes from './EcomRoutes';
import AcademyRoutes from './AcademyRoutes';
import UpskillsRoutes from './UpSkillsRoutes';
import PapersRoutes from  './PapersRoutes'


// ==============================|| ROUTING RENDER ||============================== //

const router = createBrowserRouter([
  MainRoutes,
  AcademyRoutes,
  UpskillsRoutes,
  EcomRoutes,
  PapersRoutes



]);

export default router;
