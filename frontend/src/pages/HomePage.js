import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const API_URL = process.env.REACT_APP_BACKEND_URL + '/api';

const HomePage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stats, setStats] = useState({
    total_users: 0,
    total_posts: 0,
    total_messages: 0,
    online_users: [],
    latest_posts: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
    // Update user activity if logged in
    if (user) {
      updateUserActivity();
    }
    // Refresh stats every 30 seconds
    const interval = setInterval(fetchStats, 30000);
    return () => clearInterval(interval);
  }, [user]);

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/stats/home`);
      setStats(response.data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateUserActivity = async () => {
    try {
      await axios.post(`${API_URL}/users/update-activity`);
    } catch (error) {
      console.error('Failed to update activity:', error);
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      general: '💬',
      crack: '🔐',
      support: '🛠️',
      vip: '⭐',
      market: '🛒'
    };
    return icons[category] || '📌';
  };

  const getCategoryName = (category) => {
    const names = {
      general: 'GENEL',
      crack: 'CRACK',
      support: 'DESTEK',
      vip: 'VIP',
      market: 'MARKET'
    };
    return names[category] || category.toUpperCase();
  };

  return (
    <div style={{ background: '#0a0f1b', color: 'white', minHeight: '100vh' }}>
      <Header />

      <section style={styles.hero}>
        <div>
          <h1 style={styles.heroTitle}>LWO Crack Forumumuza Hoşgeldiniz</h1>
          <p style={styles.heroText}>Her konuda en iyi içerikleri burada bulabilirsiniz! Hadi, tartışmalara katılın.</p>
        </div>
      </section>

      <div style={styles.categoryContainer}>
        <div style={styles.categoryBox}>
          <h3>Genel Sohbet</h3>
          <p>Toplulukla gündelik muhabbetler, tanışma ve geyik.</p>
          <button onClick={() => navigate('/genel')} style={styles.categoryButton}>Git</button>
        </div>
        <div style={styles.categoryBox}>
          <h3>Crack Paylaşımları</h3>
          <p>Program, script, oyun ve özel crack dosyaları.</p>
          <button onClick={() => navigate('/cracker')} style={styles.categoryButton}>Git</button>
        </div>
        <div style={styles.categoryBox}>
          <h3>Yardım & Destek</h3>
          <p>Teknik sorunlarınızı paylaşın, çözüm bulalım.</p>
          <button onClick={() => navigate('/destek')} style={styles.categoryButton}>Git</button>
        </div>
        <div style={styles.categoryBox}>
          <h3>VIP & Premium</h3>
          <p>Özel içerikler ve üst seviye kullanıcı erişimi.</p>
          <button onClick={() => navigate('/vip')} style={styles.categoryButton}>Git</button>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <input 
          type="text" 
          placeholder="🔍 Ne arıyorsun?" 
          style={styles.searchInput}
        />
      </div>

      <div style={styles.statsBox}>
        <p>
          👥 Toplam Üye: <strong>{loading ? '...' : stats.total_users}</strong> | 
          📄 Konular: <strong>{loading ? '...' : stats.total_posts}</strong> | 
          💬 Mesajlar: <strong>{loading ? '...' : stats.total_messages}</strong>
        </p>
      </div>

      <div style={styles.onlineBox}>
        <h3 style={{ color: '#00ffe7', marginBottom: '10px' }}>🟢 Şu Anda Çevrimiçi ({stats.online_users.length})</h3>
        <p>
          {loading ? 'Yükleniyor...' : 
           stats.online_users.length > 0 ? stats.online_users.join(', ') : 'Kimse çevrimiçi değil'}
        </p>
      </div>

      <div style={styles.topicsBox}>
        <h3 style={{ color: '#00ffe7', marginBottom: '15px' }}>🔥 Son Konular</h3>
        {loading ? (
          <p style={{ color: 'white' }}>Yükleniyor...</p>
        ) : stats.latest_posts.length > 0 ? (
          <ul style={{ listStyle: 'none', paddingLeft: 0, color: 'white', fontSize: '15px' }}>
            {stats.latest_posts.map((post) => (
              <li key={post.id} style={{ marginBottom: '10px' }}>
                {getCategoryIcon(post.category)} <strong>[{getCategoryName(post.category)}]</strong>{' '}
                <a href={`/genel`} style={{ color: '#00ffe7' }}>{post.title}</a>
                <span style={{ color: '#888', fontSize: '13px', marginLeft: '10px' }}>
                  - {post.username}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <div>
            <ul style={{ listStyle: 'none', paddingLeft: 0, color: 'white', fontSize: '15px' }}>
              <li>📌 <strong>[TELEGRAM]</strong> <a href="https://t.me/waldosohbet" style={{ color: '#00ffe7' }}>Telegram paylaşımlarımız + Sohbet</a></li>
              <li>🧠 <strong>[TELEGRAM]</strong> <a href="https://t.me/hacktool_v1chat" style={{ color: '#00ffe7' }}>Tool kanalımıza davetlisiniz!!!</a></li>
            </ul>
          </div>
        )}
      </div>

      <div style={styles.footer}>
        Tüm Hakları Saklıdır © 2025 <a href="#" style={{ color: '#00ffe7' }}>LWO Forum</a>
      </div>
    </div>
  );
};

const styles = {
  hero: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '60vh',
    background: 'linear-gradient(135deg, rgba(2,0,36,1) 0%, rgba(9,9,121,1) 35%, rgba(0,212,255,1) 100%)',
    textAlign: 'center',
    padding: '40px',
  },
  heroTitle: {
    fontSize: '50px',
    fontWeight: 700,
    color: '#00ffe7',
    textShadow: '0 0 10px #ff00cc, 0 0 20px #ff00cc',
    animation: 'pulse 2s infinite',
  },
  heroText: {
    fontSize: '18px',
    color: '#fff',
    marginTop: '10px',
  },
  categoryContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '30px',
    marginTop: '30px',
  },
  categoryBox: {
    background: '#1a1f2e',
    borderLeft: '5px solid #ff00cc',
    borderRadius: '10px',
    padding: '25px',
    width: '280px',
    boxShadow: '0 0 15px #00ffe7',
    transition: '0.3s',
    textAlign: 'center',
  },
  categoryButton: {
    marginTop: '20px',
    background: 'linear-gradient(45deg, #ff00cc, #3333ff)',
    border: 'none',
    borderRadius: '5px',
    color: 'white',
    fontWeight: 'bold',
    cursor: 'pointer',
    padding: '12px 25px',
    fontSize: '16px',
    transition: '0.3s',
  },
  searchInput: {
    padding: '12px',
    width: '300px',
    borderRadius: '5px',
    border: 'none',
    background: '#1a1f2e',
    color: 'white',
    boxShadow: '0 0 10px #00ffe7',
  },
  statsBox: {
    marginTop: '30px',
    textAlign: 'center',
    color: '#00ffe7',
    fontSize: '16px',
  },
  onlineBox: {
    margin: '30px auto',
    width: '80%',
    background: '#1f2a44',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 0 10px #00ffe7',
    color: 'white',
    textAlign: 'center',
  },
  topicsBox: {
    margin: '40px auto',
    width: '80%',
    background: '#1a1f2e',
    padding: '25px',
    borderRadius: '10px',
    boxShadow: '0 0 15px #00ffe7',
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

export default HomePage;
