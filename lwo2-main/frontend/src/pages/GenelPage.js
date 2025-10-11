import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import { useAuth } from '../context/AuthContext';
import { initializeApp, getApps } from 'firebase/app';
import { getDatabase, ref, push, onValue, set } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyCWpr-vHPt-C5BssH9y9XhJsZZEOoz1Bps",
  authDomain: "lwocracck.firebaseapp.com",
  databaseURL: "https://lwocracck-default-rtdb.firebaseio.com",
  projectId: "lwocracck",
  storageBucket: "lwocracck.firebasestorage.app",
  messagingSenderId: "207016808397",
  appId: "1:207016808397:web:3a2caffc7d8279cb46fe84"
};

// Initialize Firebase only if not already initialized
const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];
const database = getDatabase(app);

const GenelPage = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState('');
  const [onlineUsers, setOnlineUsers] = useState(0);
  const [showLogin, setShowLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [userColor, setUserColor] = useState('');

  useEffect(() => {
    if (user) {
      setUsername(user.username);
      const colors = ['#ff00cc', '#00ffe7', '#33ff33', '#ffaa00', '#aa00ff', '#00aaff'];
      setUserColor(colors[Math.floor(Math.random() * colors.length)]);
      setShowLogin(false);

      // Add user to online list
      const userRef = ref(database, `onlineUsers/${user.username}`);
      set(userRef, {
        name: user.username,
        color: userColor,
        joinedAt: Date.now()
      });

      // Listen for messages
      const messagesRef = ref(database, 'messages');
      onValue(messagesRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const messagesArray = Object.values(data);
          setMessages(messagesArray);
        }
      });

      // Listen for online users
      const onlineRef = ref(database, 'onlineUsers');
      onValue(onlineRef, (snapshot) => {
        setOnlineUsers(snapshot.size);
      });
    }
  }, [user]);

  const sendMessage = () => {
    if (messageInput.trim() && username) {
      const messagesRef = ref(database, 'messages');
      push(messagesRef, {
        user: username,
        text: messageInput,
        timestamp: Date.now(),
        color: userColor
      });
      setMessageInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  if (!user) {
    return (
      <div style={{ background: '#0a0f1b', color: 'white', minHeight: '100vh' }}>
        <Header />
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <h1>Genel Sohbete Katıl</h1>
          <p style={{ marginTop: '20px' }}>Sohbet odasına giriş yapmak için lütfen giriş yapın.</p>
          <button onClick={() => window.location.href = '/login'} style={styles.loginButton}>
            Giriş Yap
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#0a0f1b', color: 'white', minHeight: '100vh' }}>
      <Header />
      
      <div style={styles.content}>
        <h1 style={{ fontSize: '36px', marginBottom: '20px' }}>Hoş Geldiniz!</h1>
        <p style={{ fontSize: '18px', marginBottom: '30px' }}>
          LWO Forum'a hoş geldiniz! Burada arkadaşlarınızla sohbet edebilir, eğlenceli zaman geçirebilirsiniz.
        </p>
      </div>

      <div style={styles.chatContainer}>
        <div style={{ color: '#00ff00', fontSize: '14px', marginBottom: '10px' }}>
          Çevrimiçi: {onlineUsers} kişi
        </div>
        <div style={styles.chatBox}>
          {messages.map((msg, index) => (
            <div key={index} style={styles.message}>
              <span style={{ ...styles.userInfo, color: msg.color }}>{msg.user}:</span> {msg.text}
              <span style={styles.messageTime}> - {new Date(msg.timestamp).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          ))}
        </div>
        <input
          type="text"
          value={messageInput}
          onChange={(e) => setMessageInput(e.target.value)}
          onKeyPress={handleKeyPress}
          style={styles.messageInput}
          placeholder="Mesajınızı yazın..."
        />
        <button onClick={sendMessage} style={styles.sendButton}>
          Gönder
        </button>
      </div>
    </div>
  );
};

const styles = {
  content: {
    padding: '30px 15px',
    textAlign: 'center',
  },
  chatContainer: {
    marginTop: '50px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
  },
  chatBox: {
    width: '95%',
    maxWidth: '500px',
    height: '400px',
    background: '#1a1f2e',
    borderRadius: '10px',
    padding: '10px',
    overflowY: 'auto',
    marginBottom: '10px',
    boxShadow: '0 0 10px #00ffe7',
  },
  message: {
    marginBottom: '15px',
    color: 'white',
    padding: '8px',
    borderRadius: '5px',
    background: 'rgba(255, 255, 255, 0.1)',
  },
  userInfo: {
    fontWeight: 'bold',
  },
  messageTime: {
    fontSize: '12px',
    color: '#777',
  },
  messageInput: {
    width: '95%',
    maxWidth: '500px',
    padding: '10px',
    borderRadius: '5px',
    backgroundColor: '#1a1f2e',
    border: 'none',
    color: 'white',
    boxShadow: '0 0 10px #00ffe7',
  },
  sendButton: {
    background: 'linear-gradient(45deg, #ff00cc, #3333ff)',
    padding: '10px 20px',
    color: 'white',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: '0.3s',
  },
  loginButton: {
    marginTop: '20px',
    background: 'linear-gradient(45deg, #ff00cc, #3333ff)',
    padding: '12px 30px',
    color: 'white',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '18px',
  },
};

export default GenelPage;
