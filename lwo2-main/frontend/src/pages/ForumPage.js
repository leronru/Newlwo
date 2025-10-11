import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const API_URL = process.env.REACT_APP_BACKEND_URL + '/api';

const ForumPage = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', content: '', category: 'general' });

  const categories = [
    { value: 'general', label: '💬 Genel', color: '#00ffe7' },
    { value: 'crack', label: '🔓 Crack', color: '#ff00cc' },
    { value: 'support', label: '❓ Destek', color: '#33ff33' },
    { value: 'vip', label: '👑 VIP', color: '#ffaa00' },
    { value: 'market', label: '🛒 Market', color: '#aa00ff' }
  ];

  useEffect(() => {
    fetchPosts();
  }, [selectedCategory]);

  const fetchPosts = async () => {
    try {
      const url = selectedCategory 
        ? `${API_URL}/posts?category=${selectedCategory}`
        : `${API_URL}/posts`;
      const response = await axios.get(url);
      setPosts(response.data);
    } catch (error) {
      console.error('Failed to fetch posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      await axios.post(`${API_URL}/posts`, newPost);
      setShowCreateModal(false);
      setNewPost({ title: '', content: '', category: 'general' });
      fetchPosts();
    } catch (error) {
      console.error('Failed to create post:', error);
      alert('Konu oluşturulurken hata oluştu');
    }
  };

  return (
    <div style={{ background: '#0a0f1b', color: 'white', minHeight: '100vh' }}>
      <Header />
      
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>🎮 Forum Konuları</h1>
          {isAuthenticated && (
            <button 
              onClick={() => setShowCreateModal(true)} 
              style={styles.createButton}
              data-testid="create-topic-btn"
            >
              ➕ Yeni Konu Aç
            </button>
          )}
        </div>

        {/* Category Filter */}
        <div style={styles.categoryFilter}>
          <button 
            onClick={() => setSelectedCategory(null)}
            style={{
              ...styles.filterButton,
              ...(selectedCategory === null ? styles.activeFilter : {})
            }}
          >
            Tümü
          </button>
          {categories.map(cat => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              style={{
                ...styles.filterButton,
                ...(selectedCategory === cat.value ? { ...styles.activeFilter, borderColor: cat.color } : {})
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Posts List */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '50px' }}>Yükleniyor...</div>
        ) : (
          <div style={styles.postsList}>
            {posts.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '50px' }}>
                Henüz konu bulunmuyor. İlk konuyu siz açın! 🚀
              </div>
            ) : (
              posts.map(post => (
                <div 
                  key={post.id} 
                  style={styles.postCard}
                  onClick={() => navigate(`/post/${post.id}`)}
                  data-testid={`post-${post.id}`}
                >
                  <div style={styles.postHeader}>
                    <h3 style={styles.postTitle}>{post.title}</h3>
                    <span style={styles.postCategory}>
                      {categories.find(c => c.value === post.category)?.label || post.category}
                    </span>
                  </div>
                  <p style={styles.postContent}>
                    {post.content.substring(0, 150)}
                    {post.content.length > 150 ? '...' : ''}
                  </p>
                  <div style={styles.postFooter}>
                    <span>👤 {post.username}</span>
                    <span>👁️ {post.views}</span>
                    <span>💬 {post.replies_count}</span>
                    <span>❤️ {post.like_count || 0}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Create Post Modal */}
      {showCreateModal && (
        <div style={styles.modalOverlay} onClick={() => setShowCreateModal(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()} data-testid="create-topic-modal">
            <h2 style={{ marginBottom: '20px' }}>📝 Yeni Konu Oluştur</h2>
            <form onSubmit={handleCreatePost}>
              <div style={styles.formGroup}>
                <label>Başlık</label>
                <input
                  type="text"
                  value={newPost.title}
                  onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                  style={styles.input}
                  placeholder="Konu başlığı..."
                  required
                  data-testid="topic-title-input"
                />
              </div>
              <div style={styles.formGroup}>
                <label>Kategori</label>
                <select
                  value={newPost.category}
                  onChange={(e) => setNewPost({...newPost, category: e.target.value})}
                  style={styles.select}
                  data-testid="topic-category-select"
                >
                  {categories.map(cat => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
              </div>
              <div style={styles.formGroup}>
                <label>İçerik</label>
                <textarea
                  value={newPost.content}
                  onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                  style={styles.textarea}
                  placeholder="Konunuzun detaylarını yazın..."
                  rows="6"
                  required
                  data-testid="topic-content-input"
                />
              </div>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button 
                  type="button" 
                  onClick={() => setShowCreateModal(false)}
                  style={styles.cancelButton}
                >
                  İptal
                </button>
                <button 
                  type="submit" 
                  style={styles.submitButton}
                  data-testid="submit-topic-btn"
                >
                  Oluştur (+20 💰)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '30px 20px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    flexWrap: 'wrap',
    gap: '20px',
  },
  title: {
    fontSize: '36px',
    color: '#00ffe7',
    textShadow: '0 0 10px #00ffe7',
  },
  createButton: {
    background: 'linear-gradient(45deg, #ff00cc, #3333ff)',
    padding: '12px 30px',
    borderRadius: '8px',
    border: 'none',
    color: 'white',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: '0.3s',
  },
  categoryFilter: {
    display: 'flex',
    gap: '10px',
    marginBottom: '30px',
    flexWrap: 'wrap',
  },
  filterButton: {
    padding: '10px 20px',
    borderRadius: '20px',
    border: '2px solid #1a1f2e',
    background: '#1a1f2e',
    color: 'white',
    cursor: 'pointer',
    transition: '0.3s',
  },
  activeFilter: {
    borderColor: '#00ffe7',
    background: 'rgba(0, 255, 231, 0.1)',
    boxShadow: '0 0 10px #00ffe7',
  },
  postsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  postCard: {
    background: '#1a1f2e',
    borderLeft: '5px solid #ff00cc',
    borderRadius: '10px',
    padding: '25px',
    cursor: 'pointer',
    transition: '0.3s',
    boxShadow: '0 0 15px rgba(0, 255, 231, 0.2)',
  },
  postHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px',
    gap: '10px',
  },
  postTitle: {
    fontSize: '22px',
    color: '#00ffe7',
    margin: 0,
  },
  postCategory: {
    padding: '5px 15px',
    borderRadius: '15px',
    background: 'rgba(255, 0, 204, 0.2)',
    fontSize: '14px',
  },
  postContent: {
    color: '#ccc',
    lineHeight: '1.6',
    marginBottom: '15px',
  },
  postFooter: {
    display: 'flex',
    gap: '20px',
    fontSize: '14px',
    color: '#888',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.8)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modal: {
    background: '#1a1f2e',
    borderRadius: '15px',
    padding: '30px',
    maxWidth: '600px',
    width: '90%',
    maxHeight: '90vh',
    overflowY: 'auto',
    boxShadow: '0 0 30px #00ffe7',
  },
  formGroup: {
    marginBottom: '20px',
  },
  input: {
    width: '100%',
    padding: '12px',
    borderRadius: '8px',
    border: '2px solid #2a3f5f',
    background: '#0e1422',
    color: 'white',
    fontSize: '16px',
    marginTop: '8px',
  },
  select: {
    width: '100%',
    padding: '12px',
    borderRadius: '8px',
    border: '2px solid #2a3f5f',
    background: '#0e1422',
    color: 'white',
    fontSize: '16px',
    marginTop: '8px',
  },
  textarea: {
    width: '100%',
    padding: '12px',
    borderRadius: '8px',
    border: '2px solid #2a3f5f',
    background: '#0e1422',
    color: 'white',
    fontSize: '16px',
    marginTop: '8px',
    fontFamily: 'inherit',
    resize: 'vertical',
  },
  cancelButton: {
    padding: '10px 25px',
    borderRadius: '8px',
    border: '2px solid #666',
    background: 'transparent',
    color: 'white',
    cursor: 'pointer',
  },
  submitButton: {
    padding: '10px 25px',
    borderRadius: '8px',
    border: 'none',
    background: 'linear-gradient(45deg, #ff00cc, #3333ff)',
    color: 'white',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
};

export default ForumPage;
