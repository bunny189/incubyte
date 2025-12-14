import { Routes, Route, Navigate } from 'react-router-dom';
import Auth from './components/Auth';
import SweetList from './components/SweetList';
import AddSweet from './components/AddSweet';
import EditSweet from './components/EditSweet';
import ProtectedRoute from './components/ProtectedRoute';
import { jwtDecode } from 'jwt-decode';
import { useEffect, useState } from 'react';

function App() {
  const [isAuth, setIsAuth] = useState(false);

  const checkAuth = () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setIsAuth(false);
      return;
    }
    try {
      jwtDecode(token);
      setIsAuth(true);
    } catch (err) {
      localStorage.removeItem('token');
      setIsAuth(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    const handleTokenChange = () => {
      checkAuth();
    };

    window.addEventListener('tokenChange', handleTokenChange);

    return () => window.removeEventListener('tokenChange', handleTokenChange);
  }, []);

  return (
    <Routes>
      {/* Login */}
      <Route
        path="/login"
        element={isAuth ? <Navigate to="/sweets" replace /> : <Auth />}
      />

      {/* Sweets List */}
      <Route
        path="/sweets"
        element={
          <ProtectedRoute>
            <SweetList />
          </ProtectedRoute>
        }
      />

      {/* Add Sweet (Admin) */}
      <Route
        path="/sweets/add"
        element={
          <ProtectedRoute>
            <AddSweet />
          </ProtectedRoute>
        }
      />

      {/* Edit Sweet (Admin) */}
      <Route
        path="/sweets/edit/:id"
        element={
          <ProtectedRoute>
            <EditSweet />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route
        path="*"
        element={<Navigate to={isAuth ? '/sweets' : '/login'} replace />}
      />
    </Routes>
  );
}

export default App;
