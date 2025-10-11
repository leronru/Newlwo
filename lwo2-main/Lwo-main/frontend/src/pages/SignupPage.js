import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SignupPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Şifreler eşleşmiyor');
      return;
    }

    if (formData.password.length < 6) {
      setError('Şifre en az 6 karakter olmalıdır');
      return;
    }

    setLoading(true);
    try {
      await register(formData.email, formData.username, formData.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.detail || 'Kayıt başarısız');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.loginContainer}>
        <h1 style={styles.title}>Kayıt Ol</h1>
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Kullanıcı Adı"
            value={formData.username}
            onChange={handleChange}
            style={styles.inputField}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="E-posta"
            value={formData.email}
            onChange={handleChange}
            style={styles.inputField}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Şifre"
            value={formData.password}
            onChange={handleChange}
            style={styles.inputField}
            required
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Şifre Tekrar"
            value={formData.confirmPassword}
            onChange={handleChange}
            style={styles.inputField}
            required
          />
          <button type="submit" style={styles.loginButton} disabled={loading}>
            {loading ? 'Kayıt yapılıyor...' : 'Kayıt Ol'}
          </button>
        </form>
        <div style={styles.backLink}>
          <Link to="/login" style={{ color: '#ff00cc' }}>Zaten hesabın var mı?</Link>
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
    minHeight: '100vh',
    margin: 0,
  },
  loginContainer: {
    background: '#1f2a44',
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
  backLink: {
    marginTop: '20px',
    color: '#00ffe7',
  },
  error: {
    background: '#ff00cc',
    color: 'white',
    padding: '10px',
    borderRadius: '5px',
    marginBottom: '15px',
  },
};

export default SignupPage;
