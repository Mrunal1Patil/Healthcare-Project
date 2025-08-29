import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem('isLoggedIn');
  const email = localStorage.getItem('email');

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('email');
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light px-4 shadow-sm">
      <Link to="/" className="navbar-brand">Healthcare App</Link>
      <div className="ms-auto">
        {isLoggedIn ? (
          <div className="d-flex align-items-center gap-3">
            <span className="text-muted small">Welcome, {email}</span>
            <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <Link to="/login" className="btn btn-outline-primary btn-sm">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;