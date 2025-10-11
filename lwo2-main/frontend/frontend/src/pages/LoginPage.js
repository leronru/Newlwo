import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.detail || 'Giriş başarısız');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.loginContainer}>
        <h1 style={styles.title}>Giriş Yap</h1>
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="E-posta"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.inputField}
            required
          />
          <input
            type="password"
            placeholder="Şifre"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.inputField}
            required
          />
          <button type="submit" style={styles.loginButton} disabled={loading}>
            {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
          </button>
        </form>
        <div style={styles.forgotPassword}>
          <Link to="/signup" style={{ color: '#ff00cc' }}>Hesabın yok mu? Kayıt ol</Link>
        </div>
        <div style={styles.backLink}>
          <Link to="/" style={{ color: '#ff00cc' }}>Ana Sayfaya Dön</Link>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    background: '#0a0f1b',
    color: 'white',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    margin: 0,
  },
  loginContainer: {
    background: 'rgba(31, 42, 68, 0.85)',
    borderRadius: '10px',
    padding: '40px',
    width: '350px',
    boxShadow: '0 0 15px #00ffe7',
    textAlign: 'center',
    color: '#fff',
  },
  title: {
    fontSize: '24px',
    marginBottom: '20px',
    color: '#00ffe7',
  },
  inputField: {
    width: '100%',
    padding: '12px 20px',
    marginBottom: '15px',
    borderRadius: '5px',
    border: '2px solid #333',
    background: '#1a1f2e',
    color: 'white',
    fontSize: '16px',
    boxSizing: 'border-box',
  },
  loginButton: {
    width: '100%',
    padding: '12px',
    background: 'linear-gradient(45deg, #ff00cc, #3333ff)',
    border: 'none',
    borderRadius: '5px',
    color: 'white',
    fontWeight: 'bold',
    fontSize: '18px',
    cursor: 'pointer',
    transition: '0.3s',
  },
  forgotPassword: {
    marginTop: '10px',
    color: '#00ffe7',
    fontSize: '14px',
  },
  backLink: {
    marginTop: '20px',
    textAlign: 'center',
  },
  error: {
    background: '#ff00cc',
    color: 'white',
    padding: '10px',
    borderRadius: '5px',
    marginBottom: '15px',
  },
};

export default LoginPage;
