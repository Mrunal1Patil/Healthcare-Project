import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
      navigate('/login');
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('email');
    navigate('/login');
  };

  return (
    <>
      <Navbar />
      <div className="container mt-5 text-center">
        <h1 className="text-success">🎉 Welcome to your Dashboard!</h1>
        <p className="lead">You are successfully logged in.</p>
        <button onClick={handleLogout} className="btn btn-danger mt-3">Logout</button>
      </div>
    </>
  );
}

export default Dashboard;