import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from './context/AuthContext';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ProfilePage from './pages/ProfilePage';
import MarketPage from './pages/MarketPage';
import PremiumPage from './pages/PremiumPage';
import GenelPage from './pages/GenelPage';
import VIPPage from './pages/VIPPage';
import AdminPanel from './pages/AdminPanel';
import ForumPage from './pages/ForumPage';
import PostDetailPage from './pages/PostDetailPage';
import LeaderboardPage from './pages/LeaderboardPage';

function App() {
  return (
    <AuthProvider>
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/market" element={<MarketPage />} />
            <Route path="/premium" element={<PremiumPage />} />
            <Route path="/genel" element={<GenelPage />} />
            <Route path="/vip" element={<VIPPage />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/forum" element={<ForumPage />} />
            <Route path="/post/:postId" element={<PostDetailPage />} />
            <Route path="/leaderboard" element={<LeaderboardPage />} />
            <Route path="/cracker" element={<ForumPage />} />
            <Route path="/destek" element={<ForumPage />} />
            <Route path="/ayarlar" element={<ProfilePage />} />
          </Routes>
        </BrowserRouter>
      </div>
    </AuthProvider>
  );
}

export default App;
