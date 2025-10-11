import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const API_URL = process.env.REACT_APP_BACKEND_URL + '/api';

const PostDetailPage = () => {
  const { postId } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [post, setPost] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newReply, setNewReply] = useState('');
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);

  useEffect(() => {
    fetchPost();
    fetchMessages();
  }, [postId]);

  const fetchPost = async () => {
    try {
      const response = await axios.get(`${API_URL}/posts/${postId}`);
      setPost(response.data);
      setLikeCount(response.data.like_count || 0);
      
      if (user && response.data.likes) {
        setIsLiked(response.data.likes.includes(user.id));
      }
    } catch (error) {
      console.error('Failed to fetch post:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async () => {
    try {
      const response = await axios.get(`${API_URL}/messages/${postId}`);
      setMessages(response.data);
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    }
  };

  const handleLike = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      const response = await axios.post(`${API_URL}/posts/${postId}/like`);
      setIsLiked(response.data.liked);
      setLikeCount(response.data.like_count);
    } catch (error) {
      console.error('Failed to like post:', error);
    }
  };

  const handleReply = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      await axios.post(`${API_URL}/messages`, {
        post_id: postId,
        content: newReply
      });
      setNewReply('');
      fetchMessages();
      fetchPost(); // Refresh to update reply count
    } catch (error) {
      console.error('Failed to post reply:', error);
      alert('Cevap gönderilirken hata oluştu');
    }
  };

  if (loading) {
    return (
      <div style={{ background: '#0a0f1b', color: 'white', minHeight: '100vh' }}>
        <Header />
        <div style={{ textAlign: 'center', padding: '50px' }}>Yükleniyor...</div>
      </div>
    );
  }

  if (!post) {
    return (
      <div style={{ background: '#0a0f1b', color: 'white', minHeight: '100vh' }}>
        <Header />
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <h2>Konu bulunamadı</h2>
          <button onClick={() => navigate('/forum')} style={styles.backButton}>
            Foruma Dön
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#0a0f1b', color: 'white', minHeight: '100vh' }}>
      <Header />
      
      <div style={styles.container}>
        <button onClick={() => navigate('/forum')} style={styles.backButton}>
          ← Foruma Dön
        </button>

        {/* Post Content */}
        <div style={styles.postCard} data-testid="post-detail">
          <div style={styles.postHeader}>
            <div>
              <h1 style={styles.postTitle}>{post.title}</h1>
              <div style={styles.postMeta}>
                <span>👤 {post.username}</span>
                <span>📅 {new Date(post.created_at).toLocaleDateString('tr-TR')}</span>
                <span>👁️ {post.views} görüntülenme</span>
              </div>
            </div>
            <button 
              onClick={handleLike}
              style={{
                ...styles.likeButton,
                ...(isLiked ? styles.likeButtonActive : {})
              }}
              data-testid="like-button"
            >
              {isLiked ? '❤️' : '🤍'} {likeCount}
            </button>
          </div>
          
          <div style={styles.postContent}>
            {post.content}
          </div>
        </div>

        {/* Replies Section */}
        <div style={styles.repliesSection}>
          <h2 style={styles.repliesTitle}>
            💬 Cevaplar ({messages.length})
          </h2>

          {messages.map(msg => (
            <div key={msg.id} style={styles.replyCard} data-testid={`reply-${msg.id}`}>
              <div style={styles.replyHeader}>
                <span style={styles.replyAuthor}>👤 {msg.username}</span>
                <span style={styles.replyTime}>
                  {new Date(msg.created_at).toLocaleString('tr-TR')}
                </span>
              </div>
              <div style={styles.replyContent}>{msg.content}</div>
            </div>
          ))}

          {messages.length === 0 && (
            <div style={{ textAlign: 'center', padding: '30px', color: '#888' }}>
              Henüz cevap yok. İlk cevabı siz yazın! 🚀
            </div>
          )}
        </div>

        {/* Reply Form */}
        {isAuthenticated ? (
          <form onSubmit={handleReply} style={styles.replyForm} data-testid="reply-form">
            <h3 style={{ marginBottom: '15px' }}>✍️ Cevap Yaz</h3>
            <textarea
              value={newReply}
              onChange={(e) => setNewReply(e.target.value)}
              style={styles.textarea}
              placeholder="Cevabınızı yazın..."
              rows="5"
              required
              data-testid="reply-input"
            />
            <button type="submit" style={styles.submitButton} data-testid="submit-reply-btn">
              Cevapla (+10 💰)
            </button>
          </form>
        ) : (
          <div style={styles.loginPrompt}>
            <p>Cevap yazmak için giriş yapmalısınız</p>
            <button onClick={() => navigate('/login')} style={styles.loginButton}>
              Giriş Yap
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '30px 20px',
  },
  backButton: {
    background: 'transparent',
    border: '2px solid #00ffe7',
    color: '#00ffe7',
    padding: '10px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    marginBottom: '20px',
    fontSize: '16px',
  },
  postCard: {
    background: '#1a1f2e',
    borderLeft: '5px solid #ff00cc',
    borderRadius: '15px',
    padding: '30px',
    marginBottom: '30px',
    boxShadow: '0 0 20px rgba(0, 255, 231, 0.3)',
  },
  postHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '20px',
    gap: '20px',
  },
  postTitle: {
    fontSize: '32px',
    color: '#00ffe7',
    marginBottom: '10px',
  },
  postMeta: {
    display: 'flex',
    gap: '20px',
    fontSize: '14px',
    color: '#888',
  },
  likeButton: {
    background: '#2a3f5f',
    border: '2px solid #2a3f5f',
    color: 'white',
    padding: '12px 25px',
    borderRadius: '25px',
    cursor: 'pointer',
    fontSize: '18px',
    transition: '0.3s',
    minWidth: '100px',
  },
  likeButtonActive: {
    background: 'linear-gradient(45deg, #ff00cc, #ff0066)',
    borderColor: '#ff00cc',
    boxShadow: '0 0 15px #ff00cc',
  },
  postContent: {
    fontSize: '18px',
    lineHeight: '1.8',
    color: '#ddd',
    whiteSpace: 'pre-wrap',
  },
  repliesSection: {
    marginBottom: '30px',
  },
  repliesTitle: {
    fontSize: '24px',
    color: '#00ffe7',
    marginBottom: '20px',
  },
  replyCard: {
    background: '#1a1f2e',
    borderRadius: '10px',
    padding: '20px',
    marginBottom: '15px',
  },
  replyHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '10px',
    fontSize: '14px',
  },
  replyAuthor: {
    color: '#00ffe7',
    fontWeight: 'bold',
  },
  replyTime: {
    color: '#888',
  },
  replyContent: {
    color: '#ccc',
    lineHeight: '1.6',
    whiteSpace: 'pre-wrap',
  },
  replyForm: {
    background: '#1a1f2e',
    borderRadius: '15px',
    padding: '25px',
    boxShadow: '0 0 20px rgba(0, 255, 231, 0.2)',
  },
  textarea: {
    width: '100%',
    padding: '15px',
    borderRadius: '10px',
    border: '2px solid #2a3f5f',
    background: '#0e1422',
    color: 'white',
    fontSize: '16px',
    fontFamily: 'inherit',
    marginBottom: '15px',
    resize: 'vertical',
  },
  submitButton: {
    background: 'linear-gradient(45deg, #ff00cc, #3333ff)',
    border: 'none',
    color: 'white',
    padding: '12px 30px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
  },
  loginPrompt: {
    background: '#1a1f2e',
    borderRadius: '15px',
    padding: '30px',
    textAlign: 'center',
  },
  loginButton: {
    background: 'linear-gradient(45deg, #ff00cc, #3333ff)',
    border: 'none',
    color: 'white',
    padding: '12px 30px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
    marginTop: '15px',
  },
};

export default PostDetailPage;
