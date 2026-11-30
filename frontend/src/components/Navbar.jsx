
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <Link to="/" className="text-2xl font-bold tracking-wide">HomeEase</Link>
      <div className="flex items-center gap-5">
        <Link to="/" className="hover:underline">Services</Link>
        {userInfo ? (
          <>
            <Link to="/my-bookings" className="hover:underline">My Bookings</Link>
            {userInfo.role === 'provider' && (
              <Link to="/provider" className="bg-green-400 text-black px-3 py-1 rounded font-semibold">
                Provider Panel
              </Link>
            )}
            {(userInfo.role === 'admin' || userInfo.isAdmin) && (
              <Link to="/admin" className="bg-yellow-400 text-black px-3 py-1 rounded font-semibold">
                Admin Panel
              </Link>
            )}
            <span className="text-sm bg-blue-800 px-3 py-1 rounded">Hi, {userInfo.name}</span>
            <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:underline">Login</Link>
            <Link to="/register" className="bg-white text-blue-600 px-3 py-1 rounded font-semibold">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
