import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import { useAuth } from '../context/AuthContext';

const API_URL = process.env.REACT_APP_BACKEND_URL + '/api';

const VIPPage = () => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);

  useEffect(() => {
    // Check if returning from Stripe
    const params = new URLSearchParams(location.search);
    const sessionId = params.get('session_id');
    const success = params.get('success');
    const cancel = params.get('cancel');

    if (success && sessionId) {
      pollPaymentStatus(sessionId);
    } else if (cancel) {
      setPaymentStatus('Ödeme iptal edildi');
    }
  }, [location]);

  const pollPaymentStatus = async (sessionId, attempts = 0) => {
    const maxAttempts = 5;
    
    if (attempts >= maxAttempts) {
      setPaymentStatus('Ödeme durumu kontrol edilemedi. Lütfen daha sonra tekrar deneyin.');
      return;
    }

    try {
      const response = await axios.get(`${API_URL}/payments/checkout/status/${sessionId}`);
      
      if (response.data.payment_status === 'paid') {
        setPaymentStatus('Ödeme başarılı! VIP üyeliğiniz aktif edildi.');
        setTimeout(() => {
          window.location.reload();
        }, 2000);
        return;
      } else if (response.data.status === 'expired') {
        setPaymentStatus('Ödeme oturumu süresi doldu. Lütfen tekrar deneyin.');
        return;
      }

      // Continue polling
      setTimeout(() => pollPaymentStatus(sessionId, attempts + 1), 2000);
    } catch (error) {
      console.error('Ödeme durumu kontrol hatası:', error);
      setPaymentStatus('Ödeme durumu kontrol edilirken hata oluştu.');
    }
  };

  const handleBuyVIP = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      const originUrl = window.location.origin;
      const response = await axios.post(`${API_URL}/payments/checkout/session`, {
        package_id: 'vip_monthly',
        origin_url: originUrl
      });

      // Redirect to Stripe checkout
      if (response.data.url) {
        window.location.href = response.data.url;
      }
    } catch (error) {
      alert('Ödeme oluşturulurken hata oluştu: ' + (error.response?.data?.detail || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: '#0a0f1b', color: 'white', minHeight: '100vh' }}>
      <Header />

      <section style={styles.hero}>
        <h1 style={styles.title}>🏪 Rozetler & VIP Üyelik</h1>
        <p style={styles.subtitle}>Forumda öne çıkın, özel içeriklere erişin!</p>
      </section>

      <div style={styles.container}>
        <div style={styles.vipBox}>
          <h2 style={{ color: '#00ffe7', marginBottom: '20px' }}>👑 VIP Üyeliğin Avantajları</h2>
          <ul style={{ listStyle: 'none', paddingLeft: 0, textAlign: 'left' }}>
            <li style={styles.listItem}>✨ Özel VIP rozetleri</li>
            <li style={styles.listItem}>🔒 Gizli VIP bölümlerine erişim</li>
            <li style={styles.listItem}>🚀 Premium hesaplara indirimli fiyatlar</li>
            <li style={styles.listItem}>💬 Öncelikli destek</li>
            <li style={styles.listItem}>🎯 Özel VIP etkinlikleri</li>
            <li style={styles.listItem}>💸 Yeni scriptler ve crackler ilk size</li>
          </ul>
          {user?.role === 'vip' || user?.role === 'admin' ? (
            <div style={styles.vipBadge}>Aktif VIP Üye</div>
          ) : (
            <button style={styles.buyButton} onClick={handleBuyVIP}>
              VIP Satın Al - 99 TL/Ay
            </button>
          )}
        </div>

        <div style={styles.badgesBox}>
          <h2 style={{ color: '#00ffe7', marginBottom: '20px' }}>🏆 Rozetler</h2>
          <div style={styles.badgeGrid}>
            <div style={styles.badge}>
              <span style={{ fontSize: '40px' }}>🥇</span>
              <p>Yıldız Üye</p>
            </div>
            <div style={styles.badge}>
              <span style={{ fontSize: '40px' }}>👑</span>
              <p>VIP Üye</p>
            </div>
            <div style={styles.badge}>
              <span style={{ fontSize: '40px' }}>🛡️</span>
              <p>Moderator</p>
            </div>
            <div style={styles.badge}>
              <span style={{ fontSize: '40px' }}>⚔️</span>
              <p>Admin</p>
            </div>
            <div style={styles.badge}>
              <span style={{ fontSize: '40px' }}>💥</span>
              <p>Crack Master</p>
            </div>
            <div style={styles.badge}>
              <span style={{ fontSize: '40px' }}>🎉</span>
              <p>Aktif Üye</p>
            </div>
          </div>
        </div>
      </div>

      <div style={styles.footer}>
        © 2025 LWO Crack Forum
      </div>
    </div>
  );
};

const styles = {
  hero: {
    textAlign: 'center',
    padding: '60px 20px',
    background: 'linear-gradient(135deg, #080c1a, #1a1f2e)',
  },
  title: {
    color: '#00ffe7',
    fontSize: '42px',
    textShadow: '0 0 15px #ff00cc',
    marginBottom: '10px',
  },
  subtitle: {
    fontSize: '18px',
    color: '#ccc',
  },
  container: {
    maxWidth: '1200px',
    margin: '40px auto',
    padding: '0 20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '40px',
  },
  vipBox: {
    background: '#1a1f2e',
    borderLeft: '5px solid #ff00cc',
    borderRadius: '15px',
    padding: '30px',
    boxShadow: '0 0 20px #00ffe7',
  },
  listItem: {
    padding: '10px',
    fontSize: '16px',
    marginBottom: '8px',
  },
  vipBadge: {
    marginTop: '20px',
    background: 'linear-gradient(45deg, #ff00cc, #3333ff)',
    padding: '15px 30px',
    borderRadius: '50px',
    fontWeight: 'bold',
    color: 'white',
    fontSize: '18px',
    textAlign: 'center',
  },
  buyButton: {
    marginTop: '20px',
    background: 'linear-gradient(45deg, #ff00cc, #3333ff)',
    padding: '15px 30px',
    borderRadius: '50px',
    fontWeight: 'bold',
    color: 'white',
    fontSize: '18px',
    border: 'none',
    cursor: 'pointer',
    width: '100%',
  },
  badgesBox: {
    background: '#1a1f2e',
    borderRadius: '15px',
    padding: '30px',
    boxShadow: '0 0 20px #00ffe7',
  },
  badgeGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '20px',
  },
  badge: {
    background: '#2a3a4f',
    padding: '20px',
    borderRadius: '10px',
    textAlign: 'center',
    transition: '0.3s',
  },
  footer: {
    background: '#0e1422',
    padding: '20px',
    textAlign: 'center',
    fontSize: '14px',
    borderTop: '2px solid #00ffe7',
    marginTop: '50px',
  },
};

export default VIPPage;
