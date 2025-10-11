import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';

const MarketPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ background: '#0a0f1b', color: 'white', minHeight: '100vh' }}>
      <Header />

      <section style={styles.marketHero}>
        <h1 style={styles.title}>🛍️ LWO Pazar Alanı</h1>
        <p style={styles.subtitle}>Script, lisans, hesap ve yazılımlarınızı alıp satabileceğiniz güvenli alan.</p>
      </section>

      <div style={styles.marketContainer}>
        <div style={styles.marketBox}>
          <h3 style={{ color: '#00ffe7', fontSize: '20px', marginBottom: '10px' }}>💻 Script Satışları</h3>
          <p style={{ color: '#ddd', fontSize: '15px', marginBottom: '20px' }}>Hazır botlar, panel scriptleri ve özel kodlar burada.</p>
          <button onClick={() => navigate('/premium')} style={styles.marketButton}>İncele</button>
        </div>

        <div style={styles.marketBox}>
          <h3 style={{ color: '#00ffe7', fontSize: '20px', marginBottom: '10px' }}>🔐 Premium Hesaplar</h3>
          <p style={{ color: '#ddd', fontSize: '15px', marginBottom: '20px' }}>Spotify, Netflix, NordVPN gibi hesaplar uygun fiyatlarla.</p>
          <button onClick={() => navigate('/premium')} style={styles.marketButton}>İncele</button>
        </div>

        <div style={styles.marketBox}>
          <h3 style={{ color: '#00ffe7', fontSize: '20px', marginBottom: '10px' }}>📦 Yazılım Lisansları</h3>
          <p style={{ color: '#ddd', fontSize: '15px', marginBottom: '20px' }}>Windows, Office, antivirüs yazılımları lisanslı şekilde.</p>
          <button onClick={() => navigate('/premium')} style={styles.marketButton}>İncele</button>
        </div>

        <div style={styles.marketBox}>
          <h3 style={{ color: '#00ffe7', fontSize: '20px', marginBottom: '10px' }}>🎮 Oyun & Steam</h3>
          <p style={{ color: '#ddd', fontSize: '15px', marginBottom: '20px' }}>Steam, Epic, Origin hesapları ve oyun lisansları burada.</p>
          <button onClick={() => navigate('/premium')} style={styles.marketButton}>İncele</button>
        </div>

        <div style={styles.marketBox}>
          <h3 style={{ color: '#00ffe7', fontSize: '20px', marginBottom: '10px' }}>💰 Para İle Takas</h3>
          <p style={{ color: '#ddd', fontSize: '15px', marginBottom: '20px' }}>Kripto, gift kart ve diğer ödeme yöntemleriyle alışveriş.</p>
          <button onClick={() => navigate('/premium')} style={styles.marketButton}>İncele</button>
        </div>

        <div style={styles.marketBox}>
          <h3 style={{ color: '#00ffe7', fontSize: '20px', marginBottom: '10px' }}>📊 Güvenli Satıcılar</h3>
          <p style={{ color: '#ddd', fontSize: '15px', marginBottom: '20px' }}>Sertifikalı satıcılar ve güvenli alışveriş profilleri.</p>
          <button onClick={() => navigate('/premium')} style={styles.marketButton}>İncele</button>
        </div>
      </div>

      <div style={styles.footer}>
        <p>© 2025 LWO Crack Forum | <a href="/" style={{ color: '#00ffe7' }}>Ana Sayfa</a> | <a href="/vip" style={{ color: '#00ffe7' }}>Rozetler & VIP</a></p>
      </div>
    </div>
  );
};

const styles = {
  marketHero: {
    textAlign: 'center',
    padding: '60px 20px 20px',
    background: 'linear-gradient(135deg, #080c1a, #1a1f2e)',
  },
  title: {
    color: '#00ffe7',
    fontSize: '36px',
    textShadow: '0 0 10px #ff00cc',
    marginBottom: '10px',
  },
  subtitle: {
    fontSize: '18px',
    color: '#ccc',
  },
  marketContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '30px',
    margin: '40px auto',
    maxWidth: '1200px',
    padding: '0 20px',
  },
  marketBox: {
    background: '#1a1f2e',
    borderLeft: '5px solid #ff00cc',
    borderRadius: '10px',
    padding: '25px',
    width: '300px',
    boxShadow: '0 0 15px #00ffe7',
    transition: '0.3s',
    textAlign: 'center',
  },
  marketButton: {
    background: 'linear-gradient(45deg, #ff00cc, #3333ff)',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '5px',
    fontWeight: 'bold',
    cursor: 'pointer',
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

export default MarketPage;
