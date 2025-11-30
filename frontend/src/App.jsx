import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { useAuthStore } from "./store/useAuthStore.js";
import { useThemeStore } from "./store/useThemeStore.js";

import SignUpPage from "./pages/SignUpPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import Layout from "./components/Layout.jsx";
import ForgotPasswordPage from "./pages/ForgotPasswordPage.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import VideoWatchPage from "./pages/VideoWatchPage.jsx";
import LikedVideoPage from "./pages/LikedVideoPage.jsx";
import WatchHistoryPage from "./pages/WatchHistoryPage.jsx";
import MyContentPage from "./pages/MyContentPage.jsx";
import SearchPage from "./pages/SearchPage.jsx";
import ChannelPage from "./pages/ChannelPage.jsx";
import TweetPage from "./pages/TweetPage.jsx";

const App = () => {
  const { isLoggedIn, checkAuth } = useAuthStore();
  const { theme } = useThemeStore();

  useEffect(() => {
    if (isLoggedIn) {
      checkAuth();
    }
  }, [isLoggedIn, checkAuth]);

  // useEffect(() => {
  //   checkAuth();
  // }, [isLoggedIn, checkAuth]);

  // if (isCheckingAuth) {
  //   return (
  //     <div className="flex items-center justify-center h-screen">
  //       <Loader className="size-10 animate-spin" />
  //     </div>
  //   );
  // }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased selection:bg-primary selection:text-primary-foreground">
      <Routes> 
        <Route
          path="/signup"
          element={!isLoggedIn ? <SignUpPage /> : <Navigate to="/" />}
        />
        <Route
          path="/login"
          element={!isLoggedIn ? <LoginPage /> : <Navigate to="/" />}
        />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        <Route path="/reset-password/:token" element={<ResetPassword />} />

        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="/watch/:videoId" element={<VideoWatchPage />} />
          <Route path="/liked-videos" element={<LikedVideoPage />} />
          <Route path="/watch-history" element={<WatchHistoryPage />} />
          <Route path="/channel-content" element={<MyContentPage />} />
          
          {/* New Routes */}
          <Route path="/search" element={<SearchPage />} />
          <Route path="/channel/:username" element={<ChannelPage />} />
          <Route path="/tweets" element={<TweetPage />} />
        </Route>
      </Routes>

      <Toaster />
    </div>
  );
};

export default App;
