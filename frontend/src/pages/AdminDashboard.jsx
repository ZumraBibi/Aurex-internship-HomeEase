import { useState, useEffect } from 'react';
import API from '../api/axios';

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
    image: '',
  });

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await API.get('/bookings');
        setBookings(data);
      } catch (error) {
        console.error('Bookings load nahi huin:', error);
      }
    };
    if (userInfo) fetchBookings();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddService = async (e) => {
    e.preventDefault();
    try {
      await API.post('/services', {
        ...formData,
        price: Number(formData.price),
      });

      setMessage('✅ Nayi service kamyabi se add ho gayi!');
      setFormData({ name: '', category: '', price: '', description: '', image: '' });
    } catch (error) {
      setMessage('❌ Error: Service add nahi ho saki.');
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Admin Dashboard</h1>

      {/* Add New Service Form */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4 text-blue-600">Add New Service</h2>

        {message && (
          <p className="mb-4 p-3 rounded bg-gray-100 font-medium text-gray-800">{message}</p>
        )}

        <form onSubmit={handleAddService} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Service Name (e.g., AC Repair)"
            value={formData.name}
            onChange={handleChange}
            required
            className="border p-2.5 rounded focus:outline-blue-500"
          />

          <input
            type="text"
            name="category"
            placeholder="Category (e.g., Electrical, Plumbing)"
            value={formData.category}
            onChange={handleChange}
            required
            className="border p-2.5 rounded focus:outline-blue-500"
          />

          <input
            type="number"
            name="price"
            placeholder="Price (PKR)"
            value={formData.price}
            onChange={handleChange}
            required
            className="border p-2.5 rounded focus:outline-blue-500"
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL (Optional)"
            value={formData.image}
            onChange={handleChange}
            className="border p-2.5 rounded focus:outline-blue-500"
          />

          <textarea
            name="description"
            placeholder="Service Description"
            value={formData.description}
            onChange={handleChange}
            required
            rows="3"
            className="border p-2.5 rounded md:col-span-2 focus:outline-blue-500"
          ></textarea>

          <button
            type="submit"
            className="bg-blue-600 text-white font-semibold py-2.5 px-6 rounded hover:bg-blue-700 md:col-span-2 transition"
          >
            + Add Service
          </button>
        </form>
      </div>

      {/* All Bookings List */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">All Customer Bookings</h2>
        {bookings.length === 0 ? (
          <p className="text-gray-500">Abhi tak koi booking nahi hai.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="p-3">Customer</th>
                  <th className="p-3">Service</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b._id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{b.user?.name || 'User'}</td>
                    <td className="p-3">{b.service?.name || 'Service'}</td>
                    <td className="p-3">{new Date(b.date).toLocaleDateString()}</td>
                    <td className="p-3 font-medium">{b.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
