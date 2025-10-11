import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import axios from 'axios';

const API_URL = process.env.REACT_APP_BACKEND_URL + '/api';

const LeaderboardPage = () => {
  const [leaderboard, setLeaderboard] = useState({
    top_coins: [],
    top_likes: [],
    top_posts: []
  });
  const [activeTab, setActiveTab] = useState('coins');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const response = await axios.get(`${API_URL}/leaderboard`);
      setLeaderboard(response.data);
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMedalIcon = (index) => {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return `${index + 1}.`;
  };

  const renderLeaderboard = (users, type) => {
    if (users.length === 0) {
      return <div style={{ textAlign: 'center', padding: '30px', color: '#888' }}>Henüz veri yok</div>;
    }

    return users.map((user, index) => (
      <div key={user.id} style={styles.userCard} data-testid={`leaderboard-user-${index}`}>
        <div style={styles.userRank}>
          <span style={styles.medal}>{getMedalIcon(index)}</span>
          <span style={styles.userRankBadge}>{user.rank}</span>
        </div>
        <div style={styles.userInfo}>
          <div style={styles.username}>{user.username}</div>
          <div style={styles.userStats}>
            {type === 'coins' && <span>💰 {user.coins} coin</span>}
            {type === 'likes' && <span>❤️ {user.like_count} beğeni</span>}
            {type === 'posts' && <span>📝 {user.post_count} konu</span>}
          </div>
        </div>
        <div style={styles.userScore}>
          {type === 'coins' && `${user.coins} 💰`}
          {type === 'likes' && `${user.like_count} ❤️`}
          {type === 'posts' && `${user.post_count} 📝`}
        </div>
      </div>
    ));
  };

  return (
    <div style={{ background: '#0a0f1b', color: 'white', minHeight: '100vh' }}>
      <Header />
      
      <div style={styles.container}>
        <h1 style={styles.title}>🏆 Liderlik Tablosu</h1>
        <p style={styles.subtitle}>Topluluğumuzun en aktif üyeleri</p>

        {/* Tabs */}
        <div style={styles.tabs}>
          <button
            onClick={() => setActiveTab('coins')}
            style={{
              ...styles.tab,
              ...(activeTab === 'coins' ? styles.activeTab : {})
            }}
            data-testid="coins-tab"
          >
            💰 Coin Liderleri
          </button>
          <button
            onClick={() => setActiveTab('likes')}
            style={{
              ...styles.tab,
              ...(activeTab === 'likes' ? styles.activeTab : {})
            }}
            data-testid="likes-tab"
          >
            ❤️ En Beğenilenler
          </button>
          <button
            onClick={() => setActiveTab('posts')}
            style={{
              ...styles.tab,
              ...(activeTab === 'posts' ? styles.activeTab : {})
            }}
            data-testid="posts-tab"
          >
            📝 En Aktif Yazarlar
          </button>
        </div>

        {/* Leaderboard Content */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '50px' }}>Yükleniyor...</div>
        ) : (
          <div style={styles.leaderboardContainer}>
            {activeTab === 'coins' && renderLeaderboard(leaderboard.top_coins, 'coins')}
            {activeTab === 'likes' && renderLeaderboard(leaderboard.top_likes, 'likes')}
            {activeTab === 'posts' && renderLeaderboard(leaderboard.top_posts, 'posts')}
          </div>
        )}

        {/* Info Box */}
        <div style={styles.infoBox}>
          <h3>📊 Nasıl Puan Kazanılır?</h3>
          <ul style={{ lineHeight: '2' }}>
            <li>✨ Her yeni konu açtığınızda: <strong>+20 coin</strong></li>
            <li>💬 Her cevap yazdığınızda: <strong>+10 coin</strong></li>
            <li>❤️ Konunuz beğeni aldığında: <strong>+5 coin</strong></li>
            <li>🎁 Günlük giriş bonusu: <strong>+50 coin</strong></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '30px 20px',
  },
  title: {
    fontSize: '42px',
    color: '#00ffe7',
    textAlign: 'center',
    textShadow: '0 0 20px #00ffe7',
    marginBottom: '10px',
  },
  subtitle: {
    textAlign: 'center',
    color: '#888',
    fontSize: '18px',
    marginBottom: '40px',
  },
  tabs: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    marginBottom: '40px',
    flexWrap: 'wrap',
  },
  tab: {
    padding: '15px 30px',
    borderRadius: '10px',
    border: '2px solid #2a3f5f',
    background: '#1a1f2e',
    color: 'white',
    cursor: 'pointer',
    fontSize: '16px',
    transition: '0.3s',
  },
  activeTab: {
    borderColor: '#00ffe7',
    background: 'rgba(0, 255, 231, 0.1)',
    boxShadow: '0 0 15px #00ffe7',
  },
  leaderboardContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  userCard: {
    background: '#1a1f2e',
    borderRadius: '15px',
    padding: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    transition: '0.3s',
    boxShadow: '0 0 10px rgba(0, 255, 231, 0.2)',
  },
  userRank: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    minWidth: '80px',
  },
  medal: {
    fontSize: '36px',
    marginBottom: '5px',
  },
  userRankBadge: {
    fontSize: '14px',
    padding: '5px 10px',
    borderRadius: '15px',
    background: 'rgba(255, 0, 204, 0.2)',
    color: '#ff00cc',
    fontWeight: 'bold',
  },
  userInfo: {
    flex: 1,
  },
  username: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#00ffe7',
    marginBottom: '5px',
  },
  userStats: {
    fontSize: '14px',
    color: '#888',
  },
  userScore: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#ffaa00',
    minWidth: '120px',
    textAlign: 'right',
  },
  infoBox: {
    marginTop: '50px',
    background: 'linear-gradient(135deg, #1a1f2e, #2a3f5f)',
    borderRadius: '15px',
    padding: '30px',
    borderLeft: '5px solid #00ffe7',
  },
};

export default LeaderboardPage;
