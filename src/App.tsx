import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { MongoAuthProvider } from './context/MongoAuthContext';
import MainLayout from './layouts/MainLayout';
import PublicLayout from './layouts/PublicLayout';
import MongoProtectedRoute from './components/MongoProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';
import Campaigns from './pages/Campaigns';
import Events from './pages/Events';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: '/',                element: <Home /> },
      { path: '/login',           element: <Login /> },
      { path: '/register',        element: <Register /> },
      { path: '/forgot-password', element: <ForgotPassword /> },
      { path: '/reset-password',  element: <ResetPassword /> },
    ],
  },
  {
    element: <MongoProtectedRoute />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { path: '/dashboard', element: <Dashboard /> },
          { path: '/campaigns', element: <Campaigns /> },
          { path: '/events',    element: <Events /> },
          { path: '/profile',   element: <Profile /> },
          { path: '/settings',  element: <Settings /> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
]);

export default function App() {
  return (
    <MongoAuthProvider>
      <RouterProvider router={router} />
    </MongoAuthProvider>
  );
}
