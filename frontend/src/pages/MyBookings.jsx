import { useEffect, useState } from 'react';
import API from '../api/axios';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    API.get('/bookings/my').then((res) => setBookings(res.data)).catch(console.error);
  }, []);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">My Bookings</h1>
      <div className="space-y-4">
        {bookings.map((b) => (
          <div key={b._id} className="bg-white p-5 rounded-lg shadow border flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold">{b.service?.title}</h2>
              <p className="text-sm text-gray-600">Date: {b.date} | Time: {b.timeSlot}</p>
              <p className="text-sm text-gray-600">Address: {b.address}</p>
            </div>
            <span className={`px-3 py-1 rounded font-semibold text-sm ${
              b.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
            }`}>
              {b.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
