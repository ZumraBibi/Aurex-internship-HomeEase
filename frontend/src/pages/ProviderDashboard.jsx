import { useState, useEffect } from 'react';
import API from '../api/axios';

export default function ProviderDashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  // Saari bookings load karne ka function
  const fetchBookings = async () => {
    try {
      const { data } = await API.get('/bookings');
      setBookings(data);
    } catch (error) {
      console.error('Bookings load karne mein masla:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userInfo) fetchBookings();
  }, []);

  // Booking ka status update karne ka function (Accept / Complete)
  const handleStatusUpdate = async (id, status) => {
    try {
      await API.put(`/bookings/${id}`, { status });
      fetchBookings(); // List ko refresh karein
    } catch (error) {
      alert('Status update nahi ho saka');
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <h1 className="text-2xl font-bold text-blue-600">Service Provider Dashboard</h1>
        <p className="text-gray-600">Khush Amdeed, {userInfo?.name || 'Provider'}!</p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Available & Assigned Jobs</h2>

        {loading ? (
          <p className="text-gray-500">Loading bookings...</p>
        ) : bookings.length === 0 ? (
          <p className="text-gray-500">Abhi tak koi kaam (booking) maujood nahi hai.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="p-3">Customer</th>
                  <th className="p-3">Service</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking._id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{booking.user?.name || 'Customer'}</td>
                    <td className="p-3 font-medium">{booking.service?.name || 'Service'}</td>
                    <td className="p-3">{new Date(booking.date).toLocaleDateString()}</td>
                    <td className="p-3">
                      <span className="px-2 py-1 text-xs font-semibold rounded bg-blue-100 text-blue-800">
                        {booking.status}
                      </span>
                    </td>
                    <td className="p-3 space-x-2">
                      {booking.status === 'Pending' && (
                        <button
                          onClick={() => handleStatusUpdate(booking._id, 'Confirmed')}
                          className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                        >
                          Accept Job
                        </button>
                      )}
                      {booking.status === 'Confirmed' && (
                        <button
                          onClick={() => handleStatusUpdate(booking._id, 'Completed')}
                          className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                        >
                          Mark Completed
                        </button>
                      )}
                    </td>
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
