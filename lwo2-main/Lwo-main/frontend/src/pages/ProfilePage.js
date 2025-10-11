import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';

const ProfilePage = () => {
  const { user } = useAuth();

  return (
    <div style={{ background: 'linear-gradient(145deg, #0f2027, #203a43, #2c5364)', minHeight: '100vh', padding: '50px 20px' }}>
      <Header />
      <div style={styles.profileContainer}>
        <div style={styles.profileHeader}>
          <img src="https://via.placeholder.com/100" alt="Avatar" style={styles.avatar} />
          <div style={styles.profileInfo}>
            <h2 style={{ fontSize: '26px', color: '#00ffe7' }}>{user?.username}</h2>
            <p style={{ color: '#ccc', marginTop: '4px' }}>E-posta: {user?.email}</p>
            <p style={{ color: '#ccc' }}>
              Rol: {user?.role === 'admin' ? (
                <span style={styles.vipBadge}>ADMIN</span>
              ) : user?.role === 'vip' ? (
                <span style={styles.vipBadge}>VIP Üye</span>
              ) : (
                'Sıradan Kullanıcı'
              )}
            </p>
          </div>
        </div>

        <div style={styles.cardGrid}>
          <div style={styles.card}>
            <h3 style={{ color: '#00ffe7', marginBottom: '15px' }}>Durum Bilgisi</h3>
            <p style={{ color: '#ccc', fontSize: '14px' }}>Aktiflik: 2 saat önce</p>
            <p style={{ color: '#ccc', fontSize: '14px' }}>Toplam Paylaşım: 120</p>
            <p style={{ color: '#ccc', fontSize: '14px' }}>VIP: {user?.role === 'vip' || user?.role === 'admin' ? 'Evet' : 'Hayır'}</p>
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

        {(user?.role === 'vip' || user?.role === 'admin') && (
          <div style={styles.vipPanel}>
            <h4 style={{ color: '#ff00cc', marginBottom: '6px' }}>VIP Panel</h4>
            <p style={{ fontSize: '13px', color: '#ccc' }}>Bu alanda özel indirimler, dosyalar ve VIP içeriklere direkt erişim yer alır.</p>
          </div>
        )}

        <div style={styles.backLink}>
          <Link to="/" style={{ color: '#00ffe7', fontWeight: 'bold', textDecoration: 'none' }}>Forum Anasayfasına Dön</Link>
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
};

export default ProfilePage;
