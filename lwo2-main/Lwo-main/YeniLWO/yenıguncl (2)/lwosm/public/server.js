const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();
const port = 3000;

// Form verilerini alabilmek için
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// HTML ve statik dosyalar
app.use(express.static('public'));

// Anasayfa
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Login sayfası
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

// Register sayfası
app.get('/register', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'register.html'));
});

// Yeni sayfa GET isteği (örnek)
app.get('/profile', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'profile.html'));
});

// Login POST
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  console.log(`Giriş yapan kullanıcı: ${username}, Şifre: ${password}`);
  res.send("Giriş başarılı (test).");
});

// Register POST
app.post('/register', (req, res) => {
  const { username, password } = req.body;
  console.log(`Yeni kayıt: ${username}, Şifre: ${password}`);
  res.send("Kayıt başarılı (test).");
});

// Yeni sayfa POST isteği (örnek)
app.post('/profile', (req, res) => {
  // Burada gelen form verisini işle
  res.send('Profile güncellendi.');
});

// Sunucuyu başlat
app.listen(port, () => {
  console.log(`Sunucu çalışıyor: http://localhost:${port}`);
});
