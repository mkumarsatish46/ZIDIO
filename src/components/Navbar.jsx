import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/userSlice';

function Navbar() {
  const { user } = useSelector(state => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <nav style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>
      <Link to="/" style={{ marginRight: 16 }}>Home</Link>
      {user && <Link to="/editor" style={{ marginRight: 16 }}>Write</Link>}
      {user && <Link to="/myposts" style={{ marginRight: 16 }}>My Posts</Link>}
      {user && <Link to="/settings" style={{ marginRight: 16 }}>Settings</Link>}
      {user && user.role === 'admin' && <Link to="/admin" style={{ marginRight: 16 }}>Admin</Link>}
      {!user && <Link to="/login" style={{ marginRight: 16 }}>Login</Link>}
      {!user && <Link to="/register">Register</Link>}
      {user && <button onClick={handleLogout} style={{ marginLeft: 16 }}>Logout</button>}
    </nav>
  );
}

export default Navbar;
