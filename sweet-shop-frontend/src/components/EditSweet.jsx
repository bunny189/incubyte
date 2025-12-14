import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { jwtDecode } from 'jwt-decode';


function EditSweet() {
  const { id } = useParams();
  const navigate = useNavigate();

  // 🔐 Admin check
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

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // ✅ Load sweet safely
  useEffect(() => {
    const fetchSweet = async () => {
      try {
        const res = await api.get('/sweets');
        const sweet = res.data.find(
          (s) => s.id === id
        );

        if (!sweet) {
          setError('Sweet not found');
          return;
        }

        setForm({
          name: sweet.name,
          category: sweet.category,
          price: sweet.price,
          quantity: sweet.quantity,
        });
      } catch (err) {
        setError('Failed to load sweet');
      } finally {
        setLoading(false);
      }
    };

    fetchSweet();
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await api.put(`/sweets/${id}`, {
        ...form,
        price: Number(form.price),
        quantity: Number(form.quantity),
      });
      navigate('/sweets');
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    }
  };

  if (loading) return <div className="container"><p className="loading">Loading sweet details...</p></div>;

  return (
    <div className="container">
      <div className="form-card">
        <h2>Edit Sweet</h2>

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="edit-name">Sweet Name</label>
            <input
              id="edit-name"
              name="name"
              placeholder="Enter sweet name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="edit-category">Category</label>
            <input
              id="edit-category"
              name="category"
              placeholder="e.g., Festival, Traditional, Milk"
              value={form.category}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="edit-price">Price (₹)</label>
            <input
              id="edit-price"
              name="price"
              type="number"
              placeholder="Enter price"
              value={form.price}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="edit-quantity">Quantity</label>
            <input
              id="edit-quantity"
              name="quantity"
              type="number"
              placeholder="Enter quantity"
              value={form.quantity}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit">Update Sweet</button>
        </form>
      </div>
    </div>
  );
}

export default EditSweet;
