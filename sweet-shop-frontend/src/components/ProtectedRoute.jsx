import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

function ProtectedRoute({ children }) {
  const navigate = useNavigate();
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    const handleTokenChange = () => {
      setToken(localStorage.getItem('token'));
    };

    window.addEventListener('tokenChange', handleTokenChange);

    return () => window.removeEventListener('tokenChange', handleTokenChange);
  }, []);

  useEffect(() => {
    if (!token) {
      navigate('/login', { replace: true });
    } else {
      try {
        jwtDecode(token);
      } catch (err) {
        localStorage.removeItem('token');
        setToken(null);
        navigate('/login', { replace: true });
      }
    }
  }, [token, navigate]);

  if (!token) return null;

  return children;
}

export default ProtectedRoute;
