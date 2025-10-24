
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import { setUser, setToken, setLoading, setError } from '../redux/userSlice';
import AuthForm from '../components/AuthForm';
import API from '../utils/api';

function Register() {
  const dispatch = useDispatch();
  const { loading, error } = useSelector(state => state.user);
  const [success, setSuccess] = useState(false);

  const handleRegister = async ({ email, password, username }) => {
    dispatch(setLoading(true));
    dispatch(setError(null));
    try {
      const res = await API.post('/auth/register', { email, password, username });
  setSuccess(true);
    } catch (err) {
      dispatch(setError(err.response?.data?.message || 'Registration failed'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  if (success) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', background: 'linear-gradient(135deg,#f5f5ff 0%,#e0e7ff 100%)' }}>
        <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 2px 16px #0001', padding: 48, textAlign: 'center', maxWidth: 400 }}>
          <h2 style={{ color: '#4f46e5', fontSize: 32, marginBottom: 18 }}>Registration Successful!</h2>
          <p style={{ fontSize: 18, color: '#333', marginBottom: 24 }}>You can now <a href="/login" style={{ color: '#4f46e5', textDecoration: 'underline', fontWeight: 600 }}>login</a> with your new account.</p>
        </div>
      </div>
    );
  }

  return <AuthForm type="register" onSubmit={handleRegister} loading={loading} error={error} />;
}

export default Register;
