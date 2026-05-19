import { createBrowserRouter } from 'react-router-dom';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from '../pages/Dashboard'; 
import ProjectDetailsPage from '../pages/ProjectDetails/ProjectDetailsPage';
import App from '../App'; 
import ProtectedRoute from './ProtectedRoute'; 

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Login /> }, // redirect to login
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      {
        element: <ProtectedRoute />, 
        children: [
          { path: 'dashboard', element: <Dashboard /> },
          { path: 'projects/:projectId', element: <ProjectDetailsPage /> },
        ],
      },
    ],
  },
]);