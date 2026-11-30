import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

export default function Home() {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('10:00 AM - 12:00 PM');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/services').then((res) => setServices(res.data)).catch(console.error);
  }, []);

  const handleBook = async (e) => {
    e.preventDefault();
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    if (!userInfo) return navigate('/login');

    try {
      await API.post('/bookings', { service: selectedService._id, date, timeSlot, address, notes });
      alert('Booking Created Successfully!');
      setSelectedService(null);
      navigate('/my-bookings');
    } catch (err) {
      alert(err.response?.data?.message || 'Booking failed');
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Available Home Services</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {services.map((s) => (
          <div key={s._id} className="bg-white p-5 rounded-lg shadow border flex flex-col justify-between">
            <div>
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">{s.category}</span>
              <h2 className="text-xl font-bold mt-2">{s.title}</h2>
              <p className="text-gray-600 text-sm mt-1">{s.description}</p>
            </div>
            <div className="mt-4 flex justify-between items-center">
              <span className="text-lg font-bold text-green-600">Rs. {s.price}</span>
              <button onClick={() => setSelectedService(s)}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedService && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-lg max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">Book: {selectedService.title}</h3>
            <form onSubmit={handleBook} className="space-y-3">
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
                className="w-full border p-2 rounded" required />
              <select value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full border p-2 rounded">
                <option>10:00 AM - 12:00 PM</option>
                <option>02:00 PM - 04:00 PM</option>
                <option>05:00 PM - 07:00 PM</option>
              </select>
              <input type="text" placeholder="Complete Address" value={address}
                onChange={(e) => setAddress(e.target.value)} className="w-full border p-2 rounded" required />
              <textarea placeholder="Notes (Optional)" value={notes}
                onChange={(e) => setNotes(e.target.value)} className="w-full border p-2 rounded" />
              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setSelectedService(null)}
                  className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Confirm Booking</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
