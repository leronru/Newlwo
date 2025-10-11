import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const API_URL = process.env.REACT_APP_BACKEND_URL + '/api';

const COIN_PACKAGES = [
  { id: 'coin_100', coins: 100, price: 10, name: '100 Coin' },
  { id: 'coin_500', coins: 500, price: 45, name: '500 Coin' },
  { id: 'coin_1000', coins: 1000, price: 85, name: '1000 Coin' },
  { id: 'coin_5000', coins: 5000, price: 400, name: '5000 Coin' }
];

const ProfilePage = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [searchParams] = useSearchParams();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCoinShop, setShowCoinShop] = useState(false);
  const [dailyBonusAvailable, setDailyBonusAvailable] = useState(true);
  const [bonusMessage, setBonusMessage] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    fetchUserData();
    
    // Check for coin purchase success
    const coinPurchase = searchParams.get('coin_purchase');
    if (coinPurchase === 'success') {
      alert('✅ Coin satın alımınız başarılı!');
      fetchUserData();
    }
  }, [isAuthenticated, navigate, searchParams]);

  const fetchUserData = async () => {
    try {
      const response = await axios.get(`${API_URL}/auth/me`);
      setUserData(response.data);
    } catch (error) {
      console.error('Failed to fetch user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClaimDailyBonus = async () => {
    try {
      const response = await axios.post(`${API_URL}/daily-bonus`);
      setBonusMessage(response.data.message);
      setDailyBonusAvailable(false);
      fetchUserData();
      setTimeout(() => setBonusMessage(''), 3000);
    } catch (error) {
      if (error.response?.data?.detail) {
        alert(error.response.data.detail);
      } else {
        alert('Bonus alınamadı');
      }
    }
  };

  const handleBuyCoin = async (packageId) => {
    try {
      const response = await axios.post(`${API_URL}/payments/coins/checkout`, null, {
        params: {
          package_id: packageId,
          origin_url: window.location.origin
        }
      });
      
      if (response.data.checkout_url) {
        window.location.href = response.data.checkout_url;
      }
    } catch (error) {
      console.error('Failed to create checkout:', error);
      alert('Ödeme başlatılamadı');
    }
  };

  if (loading) {
    return (
      <div style={{ background: 'linear-gradient(145deg, #0f2027, #203a43, #2c5364)', minHeight: '100vh', padding: '50px 20px' }}>
        <Header />
        <div style={{ textAlign: 'center', color: '#00ffe7', marginTop: '100px' }}>
          Yükleniyor...
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: 'linear-gradient(145deg, #0f2027, #203a43, #2c5364)', minHeight: '100vh', padding: '50px 20px' }}>
      <Header />
      <div style={styles.profileContainer}>
        <div style={styles.profileHeader}>
          <img src="https://via.placeholder.com/100" alt="Avatar" style={styles.avatar} />
          <div style={styles.profileInfo}>
            <h2 style={{ fontSize: '26px', color: '#00ffe7' }}>{userData?.username || user?.username}</h2>
            <p style={{ color: '#ccc', marginTop: '4px' }}>E-posta: {userData?.email || user?.email}</p>
            <p style={{ color: '#ccc' }}>
              Rol: {(userData?.role || user?.role) === 'admin' ? (
                <span style={styles.vipBadge}>ADMIN</span>
              ) : (userData?.role || user?.role) === 'vip' ? (
                <span style={styles.vipBadge}>VIP Üye</span>
              ) : (
                'Sıradan Kullanıcı'
              )}
            </p>
            <p style={{ color: '#00ffe7', fontSize: '18px', fontWeight: 'bold' }}>
              💰 Coin: {userData?.coins || 0}
            </p>
            <p style={{ color: '#ffaa00', fontSize: '16px', fontWeight: 'bold', marginTop: '10px' }}>
              {userData?.rank || '🆕 Çaylak'}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>{userData?.post_count || 0}</div>
            <div style={styles.statLabel}>📝 Konular</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>{userData?.comment_count || 0}</div>
            <div style={styles.statLabel}>💬 Yorumlar</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>{userData?.like_count || 0}</div>
            <div style={styles.statLabel}>❤️ Beğeniler</div>
          </div>
        </div>

        <div style={styles.cardGrid}>
          <div style={styles.card}>
            <h3 style={{ color: '#00ffe7', marginBottom: '15px' }}>Günlük Bonus</h3>
            {bonusMessage && (
              <p style={{ color: '#00ff00', marginBottom: '10px' }}>{bonusMessage}</p>
            )}
            {dailyBonusAvailable ? (
              <button 
                onClick={handleClaimDailyBonus}
                style={styles.bonusButton}
              >
                🎁 Günlük Bonus Al (50 Coin)
              </button>
            ) : (
              <p style={{ color: '#ccc' }}>Günlük bonus alındı! Yarın tekrar gel.</p>
            )}
          </div>

          <div style={styles.card}>
            <h3 style={{ color: '#00ffe7', marginBottom: '15px' }}>Coin Mağazası</h3>
            <button 
              onClick={() => setShowCoinShop(!showCoinShop)}
              style={styles.shopButton}
            >
              💎 Coin Satın Al
            </button>
            {showCoinShop && (
              <div style={styles.coinShop}>
                {COIN_PACKAGES.map(pkg => (
                  <div key={pkg.id} style={styles.coinPackage}>
                    <div style={styles.packageInfo}>
                      <span style={{ color: '#00ffe7', fontWeight: 'bold' }}>{pkg.name}</span>
                      <span style={{ color: '#ccc' }}>${pkg.price}</span>
                    </div>
                    <button 
                      onClick={() => handleBuyCoin(pkg.id)}
                      style={styles.buyButton}
                    >
                      Satın Al
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div style={styles.cardGrid}>
          <div style={styles.card}>
            <h3 style={{ color: '#00ffe7', marginBottom: '15px' }}>Durum Bilgisi</h3>
            <p style={{ color: '#ccc', fontSize: '14px' }}>Aktiflik: 2 saat önce</p>
            <p style={{ color: '#ccc', fontSize: '14px' }}>Toplam Paylaşım: 120</p>
            <p style={{ color: '#ccc', fontSize: '14px' }}>VIP: {(userData?.role || user?.role) === 'vip' || (userData?.role || user?.role) === 'admin' ? 'Evet' : 'Hayır'}</p>
          </div>

          <div style={styles.card}>
            <h3 style={{ color: '#00ffe7', marginBottom: '15px' }}>Son Paylaşımlar</h3>
            <div style={styles.post}>
              <div style={{ color: '#ff00cc', fontWeight: 'bold', marginBottom: '5px' }}>VIP içerik başlığı</div>
              <div style={{ color: '#ddd', fontSize: '14px' }}>Bu alan sadece VIP üyelere özel bir yazı içeriyor.</div>
            </div>
            <div style={styles.post}>
              <div style={{ color: '#ff00cc', fontWeight: 'bold', marginBottom: '5px' }}>Genel Paylaşım</div>
              <div style={{ color: '#ddd', fontSize: '14px' }}>Tüm kullanıcılar bu yazıyı görebilir.</div>
            </div>
          </div>
        </div>

        {((userData?.role || user?.role) === 'vip' || (userData?.role || user?.role) === 'admin') && (
          <div style={styles.vipPanel}>
            <h4 style={{ color: '#ff00cc', marginBottom: '6px' }}>VIP Panel</h4>
            <p style={{ fontSize: '13px', color: '#ccc' }}>Bu alanda özel indirimler, dosyalar ve VIP içeriklere direkt erişim yer alır.</p>
          </div>
        )}

        <div style={styles.backLink}>
          <button 
            onClick={() => navigate('/')}
            style={{ 
              background: 'none', 
              border: 'none', 
              color: '#00ffe7', 
              fontWeight: 'bold', 
              textDecoration: 'underline',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            Forum Anasayfasına Dön
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  profileContainer: {
    background: '#1e2a3a',
    borderRadius: '20px',
    padding: '40px',
    maxWidth: '900px',
    width: '100%',
    boxShadow: '0 0 25px rgba(0, 255, 231, 0.2)',
    display: 'flex',
    flexDirection: 'column',
    gap: '30px',
    margin: '0 auto',
  },
  profileHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  avatar: {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    border: '3px solid #00ffe7',
    objectFit: 'cover',
  },
  profileInfo: {
    flex: 1,
  },
  vipBadge: {
    background: 'linear-gradient(45deg, #ff00cc, #3333ff)',
    padding: '6px 12px',
    borderRadius: '8px',
    fontWeight: 'bold',
    color: 'white',
    fontSize: '14px',
  },
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
  },
  card: {
    background: '#2a3a4f',
    padding: '20px',
    borderRadius: '15px',
    transition: '0.3s',
  },
  post: {
    background: '#1d2735',
    padding: '15px',
    borderRadius: '10px',
    marginBottom: '10px',
  },
  vipPanel: {
    background: '#242f45',
    borderLeft: '4px solid #ff00cc',
    padding: '15px',
    borderRadius: '10px',
    marginTop: '10px',
  },
  backLink: {
    textAlign: 'center',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '20px',
    marginBottom: '30px',
  },
  statCard: {
    background: 'linear-gradient(135deg, #1e2a3a, #2d3e50)',
    padding: '25px',
    borderRadius: '15px',
    textAlign: 'center',
    border: '2px solid rgba(0, 255, 231, 0.2)',
    transition: '0.3s',
  },
  statNumber: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#00ffe7',
    textShadow: '0 0 10px #00ffe7',
  },
  statLabel: {
    fontSize: '14px',
    color: '#ccc',
    marginTop: '10px',
  },
  bonusButton: {
    background: 'linear-gradient(45deg, #00ffe7, #0099cc)',
    color: 'white',
    border: 'none',
    padding: '12px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '14px',
    transition: '0.3s',
  },
  shopButton: {
    background: 'linear-gradient(45deg, #ff00cc, #cc0099)',
    color: 'white',
    border: 'none',
    padding: '12px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '14px',
    transition: '0.3s',
    marginBottom: '15px',
  },
  coinShop: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  coinPackage: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: '#1d2735',
    padding: '12px',
    borderRadius: '8px',
  },
  packageInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  buyButton: {
    background: '#00ffe7',
    color: '#1e2a3a',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '12px',
  },
};

export default ProfilePage;
