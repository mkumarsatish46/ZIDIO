
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import { setUser, setToken, setLoading, setError } from '../redux/userSlice';
import AuthForm from '../components/AuthForm';
import API from '../utils/api';

function Login() {
  const dispatch = useDispatch();
  const { loading, error } = useSelector(state => state.user);
  const [success, setSuccess] = useState(false);

  const handleLogin = async ({ email, password }) => {
    dispatch(setLoading(true));
    dispatch(setError(null));
    try {
      const res = await API.post('/auth/login', { email, password });
      dispatch(setUser(res.data.user));
      dispatch(setToken(res.data.accessToken));
      setSuccess(true);
    } catch (err) {
      dispatch(setError(err.response?.data?.message || 'Login failed'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  if (success) {
    return <div>Login successful! Redirecting...</div>;
  }

  return <AuthForm type="login" onSubmit={handleLogin} loading={loading} error={error} />;
}

export default Login;
