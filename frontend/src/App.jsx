import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css';
import { createBrowserRouter, RouterProvider, Navigate, useLocation} from 'react-router-dom';
import Layout from './components/Layout';
import Book from './pages/BookManagement';
import BookDetails from './pages/BookDetails'; 
import Cart from './pages/Cart';
import Login from './pages/Login';
import Admin from './pages/Admin';
import Register from './components/Register';
import { useAuth } from './context/AuthContext';
import AdminRoute from './components/AdminRoute';
import Profile from './pages/Profile';
import Checkout from './pages/Checkout';
import OrderHistory from './pages/OrderHistory'; 
import OrderSuccess from './pages/OrderSuccess'; 
import Dashboard from './pages/Dashboard';
import ManageBooks from './pages/ManageBooks';
import AddBook from './pages/AddBook';
import EditBook from './pages/Editbook';
import AdminOrdersPage from './pages/AdminOrdersPage';
import ManageOrder from './components/ManageOrder';
import Homepage from './pages/Homepage';
import UserReviews from './pages/UserReviews';
import DeliveredSalesPage from './pages/DeliveredSalesPage';
import UserRoute from './components/UserRoute';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const token = localStorage.getItem('token');

  if (!isAuthenticated && !token) {
    return <Navigate to="/login" state={{ from: location.pathname }} />;
  }
  return children;
};

const RoleBasedRedirect = () => {
  const { isAuthenticated, isAdmin } = useAuth();
  const token = localStorage.getItem('token');

  if (!isAuthenticated && !token) {
    return <Homepage />;
  }

  return isAdmin ? <Navigate to="/admin" /> : <Navigate to="/books" />;
};

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <RoleBasedRedirect />,
    },
    {
      path: "/",
      element: <Layout />,
      children: [
        
        {
          path: "books",
          element: (
            <UserRoute>
              <Book />
            </UserRoute>
          ),
        },
        {
          path: "cart",
          element: (
            <UserRoute>
              <Cart />
            </UserRoute>
          ),
        },
        {
          path: "profile",
          element: (
            <UserRoute>
              <Profile />
            </UserRoute>
          ),
        },

        {
          path: "login",
          element: <Login />,
        },
        {
          path: "register",
          element: <Register />,
        },
        {
          path: "books/:bookId",
          element: <BookDetails />,
        },
        {
          path: "checkout",
          element: (
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          ),
        },
        {
          path: "orders",
          element: (
            <ProtectedRoute>
              <OrderHistory />
            </ProtectedRoute>
          ),
        },
        {
          path: "order-success",
          element: (
            <ProtectedRoute>
              <OrderSuccess />
            </ProtectedRoute>
          ),
        },
        {
          path: "reviews",
          element: (
            <ProtectedRoute>
              <UserReviews />
            </ProtectedRoute>
          ),
        },
      ],
    },
    {
      path: "/admin",
      element: (
        <AdminRoute>
          <Admin />
        </AdminRoute>
      ),
      children: [
        { index: true, element: <Navigate to="dashboard" replace /> },
        { path: 'dashboard', element: <Dashboard /> },
        { path: 'dashboard/manage-books', element: <ManageBooks /> },
        { path: 'dashboard/add-book', element: <AddBook /> },
        { path: 'dashboard/edit-book/:id', element: <EditBook /> },
        { path: 'orders', element: <AdminOrdersPage /> },
        { path: 'dashboard/manage-order/:orderId', element: <ManageOrder /> },
        { path: 'delivered-sales', element: <DeliveredSalesPage />}  
      ],


    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
