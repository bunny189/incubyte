import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { jwtDecode } from 'jwt-decode';


function AddSweet() {
  const navigate = useNavigate();

  // 🔐 Check admin role
  const token = localStorage.getItem('token');
  const role = token ? jwtDecode(token).role : null;

  if (role !== 'ADMIN') {
    navigate('/sweets');
    return null;
  }

  const [form, setForm] = useState({
    name: '',
    category: '',
    price: '',
    quantity: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.post('/sweets', {
        ...form,
        price: Number(form.price),
        quantity: Number(form.quantity),
      });
      navigate('/sweets');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add sweet');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="form-card">
        <h2>Add New Sweet</h2>

        {error && <p className="error">{error}</p>}

        <form onSubmit={submit}>
          <div>
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              placeholder="Enter sweet name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label htmlFor="category">Category</label>
            <input
              id="category"
              name="category"
              placeholder="Enter category"
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label htmlFor="price">Price</label>
            <input
              id="price"
              name="price"
              type="number"
              placeholder="Enter price"
              value={form.price}
              onChange={(e) =>
                setForm({ ...form, price: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label htmlFor="quantity">Quantity</label>
            <input
              id="quantity"
              name="quantity"
              type="number"
              placeholder="Enter quantity"
              value={form.quantity}
              onChange={(e) =>
                setForm({ ...form, quantity: e.target.value })
              }
              required
            />
          </div>

          <button disabled={loading}>
            {loading ? 'Adding...' : '➕ Add Sweet'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddSweet;
