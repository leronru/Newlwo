import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import { useAuth } from '../context/AuthContext';

const API_URL = process.env.REACT_APP_BACKEND_URL + '/api';

const AdminPanel = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stats, setStats] = useState({ total_users: 0, total_posts: 0, total_messages: 0 });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchStats();
    fetchUsers();
  }, [user, navigate]);

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/admin/stats`);
      setStats(response.data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${API_URL}/users`);
      setUsers(response.data);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  };

  const upgradeToVIP = async (userId) => {
    try {
      await axios.post(`${API_URL}/admin/users/${userId}/upgrade-vip`);
      alert('Kullanıcı VIP\'e yükseltildi!');
      fetchUsers();
    } catch (error) {
      alert('Hata: ' + error.response?.data?.detail);
    }
  };

  if (loading) {
    return <div style={{ background: '#0a0f1b', color: 'white', minHeight: '100vh', padding: '50px', textAlign: 'center' }}>Yükleniyor...</div>;
  }

  return (
    <div style={{ background: '#121212', color: 'white', minHeight: '100vh' }}>
      <Header />
      
      <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ color: '#ffcc00', marginBottom: '30px', fontSize: '32px' }}>🛠️ Admin Kontrol Paneli</h1>

        <div style={styles.statsContainer}>
          <div style={styles.statBox}>
            <h3 style={{ color: '#00ffe7' }}>👥 Toplam Üye</h3>
            <p style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.total_users}</p>
          </div>
          <div style={styles.statBox}>
            <h3 style={{ color: '#00ffe7' }}>📄 Toplam Konu</h3>
            <p style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.total_posts}</p>
          </div>
          <div style={styles.statBox}>
            <h3 style={{ color: '#00ffe7' }}>💬 Toplam Mesaj</h3>
            <p style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.total_messages}</p>
          </div>
        </div>

        <div style={styles.usersSection}>
          <h2 style={{ color: '#ffcc00', marginBottom: '20px' }}>📋 Kullanıcı Yönetimi</h2>
          <div style={styles.usersList}>
            {users.map((u) => (
              <div key={u.id} style={styles.userCard}>
                <div>
                  <h3 style={{ color: '#00ffe7' }}>{u.username}</h3>
                  <p style={{ fontSize: '14px', color: '#ccc' }}>{u.email}</p>
                  <span style={{
                    background: u.role === 'admin' ? '#ff3366' : u.role === 'vip' ? '#ff00cc' : '#666',
                    padding: '4px 10px',
                    borderRadius: '5px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                  }}>
                    {u.role.toUpperCase()}
                  </span>
                </div>
                {u.role === 'user' && (
                  <button 
                    onClick={() => upgradeToVIP(u.id)} 
                    style={styles.upgradeButton}
                  >
                    VIP'e Yükselt
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  statsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '40px',
  },
  statBox: {
    background: '#1f1f2e',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 0 15px rgba(0, 255, 231, 0.3)',
    textAlign: 'center',
  },
  usersSection: {
    background: '#1f1f2e',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 0 15px rgba(0, 255, 231, 0.3)',
  },
  usersList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  userCard: {
    background: '#2a2a3e',
    padding: '20px',
    borderRadius: '8px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  upgradeButton: {
    background: 'linear-gradient(45deg, #ff00cc, #3333ff)',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '5px',
    color: 'white',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
};

export default AdminPanel;
