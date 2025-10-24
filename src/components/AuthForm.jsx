import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';


function AuthForm({ type = 'login', onSubmit, loading, error }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ email, password, username });
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100vw',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'fixed',
      top: 0,
      left: 0,
      background: 'rgba(255,255,255,0.98)'
    }}>
      <div style={{ position: 'absolute', top: 24, left: 24 }}>
        <button
          onClick={() => navigate('/')}
          style={{
            background: 'none',
            border: 'none',
            color: '#555',
            fontSize: 18,
            cursor: 'pointer',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          &#8592; Back
        </button>
      </div>
      <form
        onSubmit={handleSubmit}
        style={{
          minWidth: 340,
          background: '#fff',
          border: '1px solid #eee',
          borderRadius: 12,
          boxShadow: '0 2px 12px #0001',
          padding: 32,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          position: 'relative',
        }}
      >
        {type === 'register' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <label style={{ marginBottom: 2 }}>Username</label>
            <input value={username} onChange={e => setUsername(e.target.value)} required style={{ padding: 8, borderRadius: 6, border: '1px solid #ccc' }} />
          </div>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <label style={{ marginBottom: 2 }}>Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required style={{ padding: 8, borderRadius: 6, border: '1px solid #ccc' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <label style={{ marginBottom: 2 }}>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required style={{ padding: 8, borderRadius: 6, border: '1px solid #ccc' }} />
        </div>
        {error && <div style={{ color: 'red', marginTop: 4 }}>{error}</div>}
        <button
          type="submit"
          disabled={loading}
          style={{
            marginTop: 12,
            padding: '10px 0',
            borderRadius: 6,
            background: '#f5f5ff',
            color: '#222',
            fontWeight: 600,
            border: 'none',
            fontSize: 18,
            cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: '0 1px 4px #0001',
          }}
        >
          {loading ? 'Loading...' : type === 'login' ? 'Login' : 'Register'}
        </button>
        <div style={{ marginTop: 18, textAlign: 'center', fontSize: 15 }}>
          {type === 'login' ? (
            <>
              Don&apos;t have an account?{' '}
              <Link to="/register" style={{ color: '#4f46e5', fontWeight: 500 }}>Register</Link>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <Link to="/login" style={{ color: '#4f46e5', fontWeight: 500 }}>Login</Link>
            </>
          )}
        </div>
      </form>
    </div>
  );
}

export default AuthForm;
