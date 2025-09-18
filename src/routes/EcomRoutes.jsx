import { lazy } from 'react';
import MainLayout from 'layout/MainLayout';
import Loadable from 'ui-component/Loadable';
import Login from 'views/pages/authentication3/Login3';
import Register from 'views/pages/authentication3/Register3';
import ProtectedRoute from './ProtectedRoute';

// utilities routing
const UtilsSetPapers = Loadable(lazy(() => import('views/utilitiess/ecomUtilities/SetPaper')));
const UtilsViewPapers = Loadable(lazy(() => import('views/utilitiess/ecomUtilities/ViewSavedPaper')));
const UtilsUsers = Loadable(lazy(() => import('views/utilitiess/ecomUtilities/User/Users')));
// const UtisCustomer = Loadable(lazy(() => import('views/utilitiess/ecomUtilities/User/Customer')));
const UtilsCategory = Loadable(lazy(() => import('views/utilitiess/ecomUtilities/Masters/Category')));
// const UtilsDescription = Loadable(lazy(() => import('views/utilitiess/ecomUtilities/Masters/Description')));
const UtilsProduct = Loadable(lazy(() => import('views/utilitiess/ecomUtilities/Ecomerse/Product')));
const UtilsCustomer = Loadable(lazy(() => import('views/utilitiess/ecomUtilities/User/Customer')));
const UtilsSettings = Loadable(lazy(() => import('views/utilitiess/ecomUtilities/Settings')));

const Ecommerce = Loadable(lazy(() => import('views/ecommerce')));
// ✅ Correct path based on actual file location
const Masters = Loadable(lazy(() => import('views/utilitiess/academyUtilities/masters/Master')));



const EcomRoutes = {
  path: '/',
  children: [
    { path: '/', element: <Login /> },
    { path: '/register', element: <Register /> },
    {
      path: '/',
      element: <ProtectedRoute element={<MainLayout />} />,
      children: [
        {
          path: 'ecommerce',
          children: [
            { path: '', element: <Ecommerce /> },
            { path: 'set-papers', element: <UtilsSetPapers /> },
            { path: 'view-papers', element: <UtilsViewPapers /> },
            { path: 'users', element: <UtilsUsers /> },
           { path: 'customers', element: <UtilsCustomer /> },
            { path: 'Category', element: <UtilsCategory /> },
            // { path: 'Description', element: <UtilsDescription /> },
            { path: 'Product', element: <UtilsProduct /> },
            { path: 'settings', element: <UtilsSettings /> },
            { path: 'masters', element: <Masters /> },
          ]
        }
      ]
    }
  ]
};

export default EcomRoutes;
