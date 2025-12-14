import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { jwtDecode } from 'jwt-decode';


function SweetList() {
  const [sweets, setSweets] = useState([]);
  const navigate = useNavigate();

  // ✅ Safe role extraction
  const token = localStorage.getItem('token');
  const role = token ? jwtDecode(token).role : null;
  const isAdmin = role === 'ADMIN';

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    window.dispatchEvent(new Event('tokenChange'));
    navigate('/login');
  };

  // ✅ Load sweets
  const loadSweets = async () => {
    try {
      const res = await api.get('/sweets');
      setSweets(res.data);
    } catch (err) {
      // handled globally by axios interceptor
    }
  };

  // ✅ Purchase
  const purchaseSweet = async (id) => {
    await api.post(`/sweets/${id}/purchase`);
    loadSweets();
  };

  // ✅ Delete (Admin)
  const deleteSweet = async (id) => {
    await api.delete(`/sweets/${id}`);
    loadSweets();
  };

  // ✅ Restock (Admin)
  const restockSweet = async (id) => {
    const quantity = prompt('Enter quantity to restock:', '10');
    if (quantity && !isNaN(quantity) && Number(quantity) > 0) {
      await api.post(`/sweets/${id}/restock`, { quantity: Number(quantity) });
      loadSweets();
    }
  };

  useEffect(() => {
    loadSweets();
  }, []);

  return (
    <div className="container">
      <header>
        <h1>Sweet Shop Inventory</h1>

        <div>
          {isAdmin && (
            <button onClick={() => navigate('/sweets/add')}>
              Add Sweet
            </button>
          )}
          <button className="secondary" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <div className="sweets-grid">
        {sweets.map((s) => (
          <div key={s.id} className="sweet-card">
            <div className="sweet-header">
              <h3>{s.name}</h3>
              <span className="category-badge">{s.category}</span>
            </div>
            <div className="sweet-details">
              <p><strong>Price:</strong> ₹{s.price}</p>
              <p><strong>Quantity:</strong> {s.quantity}</p>
            </div>
            <div className="sweet-actions">
              {isAdmin ? (
                <>
                  <button onClick={() => navigate(`/sweets/edit/${s.id}`)}>
                    Edit
                  </button>
                  <button className="danger" onClick={() => deleteSweet(s.id)}>
                    Delete
                  </button>
                  <button onClick={() => restockSweet(s.id)}>
                    Restock
                  </button>
                </>
              ) : (
                <button
                  disabled={s.quantity === 0}
                  onClick={() => purchaseSweet(s.id)}
                >
                  {s.quantity === 0 ? 'Out of Stock' : 'Purchase'}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SweetList;
