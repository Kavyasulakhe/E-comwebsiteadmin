import { lazy } from 'react';
import MainLayout from 'layout/MainLayout';
import Loadable from 'ui-component/Loadable';
import Login from 'views/pages/authentication3/Login3';
import Register from 'views/pages/authentication3/Register3';
import ProtectedRoute from './ProtectedRoute';

// Lazy-loaded paper utilities
const Papers = Loadable(lazy(() => import('views/paper')));
const UtilsPayments = Loadable(lazy(() => import('views/utilitiess/paperUtilities/Payments')));
const UtilsUsers = Loadable(lazy(() => import('views/utilitiess/paperUtilities/Users')));
const UtilsSettings = Loadable(lazy(() => import('views/utilitiess/paperUtilities/Settings')));

// MCQ
const UtilsMcqCategory = Loadable(lazy(() => import('views/utilitiess/paperUtilities/mcq/McqCategory')));
const UtilsMcqStream = Loadable(lazy(() => import('views/utilitiess/paperUtilities/mcq/McqStreams')));
const UtilsMcqTopic = Loadable(lazy(() => import('views/utilitiess/paperUtilities/mcq/McqTopic')));
const UtilsExcelFile = Loadable(lazy(() => import('views/utilitiess/paperUtilities/mcq/ExcelFile')));

// QuestionPapers
const QuestionPaperCategory = Loadable(lazy(() => import('views/utilitiess/paperUtilities/questionPapers/QuestionPaperCategory')));
const SubjectStream = Loadable(lazy(() => import('views/utilitiess/paperUtilities/questionPapers/SubjectStream')));
const QuestionPaperTopic = Loadable(lazy(() => import('views/utilitiess/paperUtilities/questionPapers/QuestionPaperTopic')));

const PapersRoutes = {
  path: '/',
  children: [
    { path: '/', element: <Login /> },
    { path: '/register', element: <Register /> },
    {
      path: '/',
      element: <ProtectedRoute element={<MainLayout />} />,
      children: [
        {
          path: 'papers',
          children: [
            { path: '', element: <Papers /> },
            { path: 'payments', element: <UtilsPayments /> },
            { path: 'users', element: <UtilsUsers /> },
            { path: 'settings', element: <UtilsSettings /> },

            // MCQ
            { path: 'mcq-category', element: <UtilsMcqCategory /> },
            { path: 'mcq-stream', element: <UtilsMcqStream /> },
            { path: 'mcq-topic', element: <UtilsMcqTopic /> },
            { path: 'excelfile', element: <UtilsExcelFile /> },

            // Question Papers
            { path: 'question-paper-category', element: <QuestionPaperCategory /> },
            { path: 'subject-stream', element: <SubjectStream /> },
            { path: 'question-paper-topic', element: <QuestionPaperTopic /> }
          ]
        }
      ]
    }
  ]
};

export default PapersRoutes;
