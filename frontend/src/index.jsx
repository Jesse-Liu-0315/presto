import React from 'react';
import ReactDOM from 'react-dom';
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom';
import App from './App';
import Login from './page/login';
import Register from './page/register';
import './index.css';
import Dashboard from './page/dashboard';
import Edit from './page/edit';

const router = createBrowserRouter([
  {
    path: '/',
    element: < Login />,
  },
  {
    path: '/login',
    element: < Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/dashboard',
    element: <Dashboard />,
  },
  {
    path: '/app',
    element: <App />
  },
  {
    path: '/presentation/:id',
    element: <Edit />
  }
]);

ReactDOM.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
  document.getElementById('root'),
);
