import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiClient, setInMemoryToken } from '../api/apiClient';

const Navbar = () => {
  const navigate = useNavigate();
  const { accessToken, logout } = useAuth();

  const handleLogout = async () => {
    try{
      await apiClient.post('/auth/logout');
    }catch{

    }finally{
      logout(); // clears context
      setInMemoryToken(null);
      navigate('/login');
    }
    
  };

  return (
    <nav className="bg-gray-800 text-white p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between">
        <Link to={!accessToken ? `/` : `/dashboard`} className="font-bold text-xl">Task Tracker</Link>
        <div className="space-x-4">
          {!accessToken ? (
            <>
              <Link to="/login" className="hover:text-gray-300">Login</Link>
              <Link to="/register" className="hover:text-gray-300">Register</Link>
            </>
          ) : (
            <>
              <Link to="/dashboard" className="hover:text-gray-300">Dashboard</Link>
              <button onClick={handleLogout} className="hover:text-gray-300">Logout</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;