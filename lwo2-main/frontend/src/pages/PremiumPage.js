import React from 'react';
import Header from '../components/Header';

const products = [
  {
    name: 'Netflix',
    description: 'Sınırsız film ve dizi keyfi, çeşitli paket seçenekleri.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
    telegramLink: 'https://t.me/mytelf?text=Merhaba%2C%20Netflix%20premium%20hesap%20satın%20almak%20istiyorum.'
  },
  {
    name: 'Spotify',
    description: 'Reklamsız müzik dinleme ve çevrimiçi dışı kullanım.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg',
    telegramLink: 'https://t.me/mytelf?text=Merhaba%2C%20Spotify%20premium%20hesap%20satın%20almak%20istiyorum.'
  },
  {
    name: 'NordVPN',
    description: 'Güvenli ve hızlı VPN bağlantısı, çoklu cihaz desteği.',
    image: 'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/nordvpn.svg',
    telegramLink: 'https://t.me/mytelf?text=Merhaba%2C%20NordVPN%20premium%20hesap%20satın%20almak%20istiyorum.'
  },
  {
    name: 'YouTube Premium',
    description: 'Reklamsız video izleme ve çevrimiçi dışı içerik.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg',
    telegramLink: 'https://t.me/mytelf?text=Merhaba%2C%20YouTube%20Premium%20satın%20almak%20istiyorum.'
  },
  {
    name: 'Disney+',
    description: 'Sevilen film ve diziler, özel içerikler.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Disney%2B_logo.svg',
    telegramLink: 'https://t.me/mytelf?text=Merhaba%2C%20Disney%2B%20premium%20hesap%20satın%20almak%20istiyorum.'
  },
  {
    name: 'Adobe CC',
    description: 'Photoshop, Premiere Pro ve daha fazlası.',
    image: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/adobecreativecloud.svg',
    telegramLink: 'https://t.me/mytelf?text=Merhaba%2C%20Adobe%20Creative%20Cloud%20premium%20hesap%20satın%20almak%20istiyorum.'
  },
];

const PremiumPage = () => {
  return (
    <div style={{ background: '#0a0f1b', color: 'white', minHeight: '100vh' }}>
      <Header />

      <section style={styles.marketHero}>
        <h1 style={styles.title}>🔐 Premium Hesaplar</h1>
        <p style={styles.subtitle}>Spotify, Netflix, NordVPN gibi popüler hesaplar uygun fiyatlarla.</p>
      </section>

      <main style={styles.marketContainer}>
        {products.map((product, index) => (
          <article key={index} style={styles.marketBox}>
            <img src={product.image} alt={product.name} style={styles.productImage} />
            <strong style={{ fontSize: '21px', color: '#00ffe7', marginBottom: '12px', textShadow: '0 0 5px #ff00cc' }}>{product.name}</strong>
            <p style={{ fontSize: '15px', color: '#ddd', marginBottom: '22px', minHeight: '55px' }}>{product.description}</p>
            <button 
              onClick={() => window.open(product.telegramLink, '_blank')} 
              style={styles.marketButton}
            >
              Satın Al
            </button>
          </article>
        ))}
      </main>
    </div>
  );
};

const styles = {
  marketHero: {
    textAlign: 'center',
    padding: '60px 20px 20px',
    background: 'linear-gradient(135deg, #080c1a, #1a1f2e)',
    boxShadow: 'inset 0 0 80px #00ffe7',
  },
  title: {
    color: '#00ffe7',
    fontSize: '38px',
    textShadow: '0 0 15px #ff00cc',
    marginBottom: '10px',
  },
  subtitle: {
    fontSize: '18px',
    color: '#ccc',
  },
  marketContainer: {
    maxWidth: '1200px',
    margin: '40px auto',
    padding: '0 20px',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '28px',
    justifyContent: 'center',
  },
  marketBox: {
    background: '#1a1f2e',
    borderLeft: '5px solid #ff00cc',
    borderRadius: '12px',
    padding: '25px 20px',
    width: '300px',
    boxShadow: '0 0 15px #00ffe7',
    transition: '0.3s ease',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  productImage: {
    width: '85px',
    marginBottom: '15px',
    filter: 'drop-shadow(0 0 5px #00ffe7)',
  },
  marketButton: {
    background: 'linear-gradient(45deg, #ff00cc, #3333ff)',
    border: 'none',
    padding: '12px 26px',
    borderRadius: '50px',
    fontWeight: 700,
    color: 'white',
    cursor: 'pointer',
    transition: '0.3s ease',
    width: '140px',
  },
};

export default PremiumPage;
