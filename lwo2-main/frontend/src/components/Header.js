import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header style={{
      background: 'linear-gradient(90deg, #0a0f1b, #1f2a44)',
      padding: '15px 30px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 999,
    }}>
      <div className="nav-buttons" style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px',
      }}>
        <button onClick={() => navigate('/')} style={styles.navButton}>Ana Sayfa</button>
        {!isAuthenticated ? (
          <>
            <button onClick={() => navigate('/login')} style={styles.navButton}>Giriş Yap</button>
            <button onClick={() => navigate('/signup')} style={styles.navButton}>Hesap Oluştur</button>
          </>
        ) : (
          <>
            <button onClick={() => navigate('/genel')} style={styles.navButton}>Genel Sohbet</button>
            <button onClick={() => navigate('/forum')} style={styles.navButton}>Forum</button>
            <button onClick={() => navigate('/leaderboard')} style={styles.navButton}>🏆 Sıralama</button>
            <div style={styles.coinDisplay} data-testid="coin-balance">
              💰 {user?.coins || 0}
            </div>
          </>
        )}
        {!isAuthenticated && (
          <button onClick={() => navigate('/forum')} style={styles.navButton}>Forum</button>
        )}
        <button onClick={() => navigate('/market')} style={styles.navButton}>Pazar Alanı</button>
        <button onClick={() => navigate('/vip')} style={styles.navButton}>Rozetler & VIP</button>
        {user?.role === 'admin' && (
          <button onClick={() => navigate('/admin')} style={styles.navButton}>Admin Panel</button>
        )}
      </div>

      {isAuthenticated && (
        <div style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
        }}>
          <div 
            style={styles.profileBox}
            onClick={() => setProfileOpen(!profileOpen)}
          >
            <span style={{ fontWeight: 'bold' }}>👤 {user?.username} ▾</span>
            {profileOpen && (
              <div style={styles.profileDropdown}>
                <Link to="/profile" style={styles.dropdownLink}>👤 Profilim</Link>
                <Link to="/ayarlar" style={styles.dropdownLink}>⚙️ Ayarlar</Link>
                <a onClick={handleLogout} style={{ ...styles.dropdownLink, cursor: 'pointer' }}>🚪 Çıkış Yap</a>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

const styles = {
  navButton: {
    padding: '8px 14px',
    fontSize: '14px',
    fontWeight: 'bold',
    background: 'linear-gradient(45deg, #ff00cc, #3333ff)',
    color: 'white',
    borderRadius: '5px',
    border: 'none',
    cursor: 'pointer',
    transition: '0.3s',
  },
  profileBox: {
    background: '#1f2a44',
    padding: '10px 20px',
    borderRadius: '25px',
    color: '#fff',
    boxShadow: '0 4px 8px rgba(0, 255, 231, 0.4)',
    cursor: 'pointer',
    position: 'relative',
    width: '160px',
    textAlign: 'center',
    fontSize: '16px',
    transition: 'all 0.3s ease',
  },
  profileDropdown: {
    display: 'block',
    position: 'absolute',
    top: '45px',
    right: 0,
    background: '#0e1422',
    border: '1px solid #00ffe7',
    borderRadius: '5px',
    padding: '10px',
    zIndex: 1000,
    minWidth: '160px',
  },
  dropdownLink: {
    color: 'white',
    textDecoration: 'none',
    display: 'block',
    marginBottom: '8px',
  },
  coinDisplay: {
    background: 'rgba(0, 255, 231, 0.2)',
    padding: '8px 16px',
    borderRadius: '20px',
    color: '#00ffe7',
    fontWeight: 'bold',
    fontSize: '14px',
    border: '2px solid #00ffe7',
    boxShadow: '0 0 10px rgba(0, 255, 231, 0.3)',
  }
};

export default Header;
