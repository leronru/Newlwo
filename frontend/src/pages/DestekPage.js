import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';

const DestekPage = () => {
  const navigate = useNavigate();

  const supportTopics = [
    {
      id: 1,
      icon: '🎮',
      title: 'Oyun Crack Sorunları',
      description: 'İndirdiğiniz oyun açılmıyor mu? Kurulumda hata mı veriyor? Buradan destek alın.',
      action: () => navigate('/genel')
    },
    {
      id: 2,
      icon: '💻',
      title: 'Program Kurulum Sorunları',
      description: 'Crackli programları yüklerken sorun mu yaşıyorsun? Yardım burada.',
      action: () => navigate('/genel')
    },
    {
      id: 3,
      icon: '🔐',
      title: 'Giriş / Kayıt Problemleri',
      description: 'Hesabına giriş yapamıyor ya da kayıt olamıyor musun? Sorununu bildir.',
      action: () => navigate('/genel')
    },
    {
      id: 4,
      icon: '☁️',
      title: 'İndirme Linki Hataları',
      description: 'Bozuk link mi var? Eksik dosya mı indirdin? Bildir, düzeltelim.',
      action: () => navigate('/genel')
    },
    {
      id: 5,
      icon: '💡',
      title: 'Öneri & Geri Bildirim',
      description: 'Forum hakkında önerin mi var? Yeni özellik mi istersin? Bize yaz.',
      action: () => navigate('/genel'),
      fullWidth: true
    }
  ];

  return (
    <div style={styles.container}>
      <Header />
      
      <div style={styles.content}>
        <div style={styles.header}>
          <h1 style={styles.title}>🎧 Yardım & Destek</h1>
          <p style={styles.subtitle}>Teknik sorunlarınızı bizimle paylaşın, birlikte çözelim.</p>
        </div>

        <div style={styles.grid}>
          {supportTopics.map((topic) => (
            <div 
              key={topic.id} 
              style={{
                ...styles.supportBox,
                gridColumn: topic.fullWidth ? '1 / -1' : 'auto'
              }}
            >
              <h5 style={styles.supportTitle}>
                <span style={{ fontSize: '28px', marginRight: '10px' }}>{topic.icon}</span>
                {topic.title}
              </h5>
              <p style={styles.supportDescription}>{topic.description}</p>
              <button 
                style={styles.supportBtn}
                onClick={topic.action}
              >
                Destek Al
              </button>
            </div>
          ))}
        </div>
      </div>

      <footer style={styles.footer}>
        <p>&copy; 2025 LWO Crack Forum - Yardım ve destek birimi</p>
      </footer>
    </div>
  );
};

const styles = {
  container: {
    background: '#0c101d',
    color: '#fff',
    minHeight: '100vh',
  },
  content: {
    padding: '40px 20px',
  },
  header: {
    textAlign: 'center',
    padding: '40px 0',
    marginBottom: '40px',
  },
  title: {
    color: '#00f9e0',
    fontSize: '42px',
    textShadow: '0 0 10px #00f9e0',
    marginBottom: '10px',
  },
  subtitle: {
    color: '#ccc',
    fontSize: '18px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '25px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  supportBox: {
    background: 'linear-gradient(135deg, #1c1f2b, #2c2f3c)',
    borderLeft: '5px solid #ff00cc',
    borderRadius: '15px',
    padding: '25px',
    transition: '0.3s',
    boxShadow: '0 0 10px rgba(255, 0, 204, 0.27)',
    cursor: 'pointer',
  },
  supportTitle: {
    color: '#ff00cc',
    fontSize: '20px',
    fontWeight: 'bold',
    marginBottom: '15px',
    display: 'flex',
    alignItems: 'center',
  },
  supportDescription: {
    color: '#ccc',
    fontSize: '15px',
    marginBottom: '20px',
    lineHeight: '1.6',
  },
  supportBtn: {
    background: 'linear-gradient(to right, #00ffe7, #ff00cc)',
    color: '#000',
    border: 'none',
    padding: '10px 25px',
    borderRadius: '5px',
    fontWeight: 'bold',
    cursor: 'pointer',
    fontSize: '14px',
    transition: '0.3s',
  },
  footer: {
    textAlign: 'center',
    padding: '30px',
    color: '#888',
    borderTop: '1px solid #1f2a44',
    marginTop: '50px',
  },
};

export default DestekPage;
