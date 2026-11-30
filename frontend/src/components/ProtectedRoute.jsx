import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children, allowedRoles }) {
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  // 1. Agar user login hi nahi hai to Login page par bhejein
  if (!userInfo) {
    return <Navigate to="/login" replace />;
  }

  // 2. Agar role restrict hai aur user ka role match nahi karta to Home par bhejein
  if (allowedRoles) {
    const userRole = userInfo.isAdmin ? 'admin' : userInfo.role;
    if (!allowedRoles.includes(userRole)) {
      return <Navigate to="/" replace />;
    }
  }

  // 3. Agar sab theek hai to page dikhayein
  return children;
}
