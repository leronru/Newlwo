import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';

const CrackPage = () => {
  const navigate = useNavigate();

  const cracks = [
    {
      id: 1,
      icon: '🔓',
      title: 'GTA V Premium Crack',
      description: 'Rockstar Launcher entegresiyle çalışır, çevrimdışı modda test edilmiştir.',
      downloadLink: '#'
    },
    {
      id: 2,
      icon: '🧠',
      title: 'Cyberpunk 2077 Crack',
      description: '1.63 sürümüne uygundur, Steam bağımsız dosya yapısı ile gelir.',
      downloadLink: '#'
    },
    {
      id: 3,
      icon: '💥',
      title: 'Red Dead Redemption 2 Crack',
      description: 'RGL fix ile birlikte gelir. 144 FPS optimizasyonu yapılmıştır.',
      downloadLink: '#'
    },
    {
      id: 4,
      icon: '🎮',
      title: 'Hogwarts Legacy Crack',
      description: 'Denuvo koruması kaldırıldı. Türkçe yama destekli sürüm.',
      downloadLink: '#'
    },
    {
      id: 5,
      icon: '🏎️',
      title: 'Forza Horizon 5 Crack',
      description: 'DirectX 12 uyumlu, online olmayan mod aktif. DLC\'ler ekli.',
      downloadLink: '#'
    },
    {
      id: 6,
      icon: '🚀',
      title: 'Starfield Crack',
      description: 'Crack dosyaları Steam sürümüne uygundur. Update 3 dahil.',
      downloadLink: '#'
    }
  ];

  return (
    <div style={styles.container}>
      <Header />
      
      <div style={styles.content}>
        <div style={styles.header}>
          <h1 style={styles.title}>🎮 Crack Paylaşımları</h1>
          <p style={styles.subtitle}>Güncel oyunlar ve özel kırılmış yazılımlar burada!</p>
        </div>

        <div style={styles.grid}>
          {cracks.map((crack) => (
            <div key={crack.id} style={styles.crackBox}>
              <h5 style={styles.crackTitle}>{crack.icon} {crack.title}</h5>
              <p style={styles.crackDescription}>{crack.description}</p>
              <button 
                style={styles.downloadBtn}
                onClick={() => alert('İndirme linki aktif edilecek!')}
              >
                İndir
              </button>
            </div>
          ))}
        </div>
      </div>

      <footer style={styles.footer}>
        <p>&copy; 2025 LWO Crack Forum - Tüm hakları saklıdır.</p>
      </footer>
    </div>
  );
};

const styles = {
  container: {
    background: '#0a0f1b',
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
    color: '#00ffe7',
    fontSize: '42px',
    textShadow: '0 0 10px #00ffe7',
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
  crackBox: {
    background: 'linear-gradient(135deg, #1c1f2b, #2a2f3b)',
    border: '1px solid #00ffe7',
    borderRadius: '15px',
    padding: '25px',
    transition: 'all 0.3s ease',
    boxShadow: '0 0 20px rgba(0, 255, 231, 0.27)',
    cursor: 'pointer',
  },
  crackTitle: {
    color: '#ff00cc',
    fontSize: '20px',
    marginBottom: '15px',
    fontWeight: 'bold',
  },
  crackDescription: {
    color: '#ccc',
    fontSize: '15px',
    marginBottom: '20px',
    lineHeight: '1.6',
  },
  downloadBtn: {
    background: 'linear-gradient(45deg, #ff00cc, #3333ff)',
    border: 'none',
    color: 'white',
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

export default CrackPage;
