/**
 * ═══════════════════════════════════════════════════════════
 * WORKFLOWS IN THIS FILE:
 *
 *  1. ROUTING FLOW: Step 1/4 → App() - Initialize providers (Theme, Auth, Router, Notification)
 *  2. ROUTING FLOW: Step 2/4 → AppRoutes() - Route protection, lazy loading, component rendering
 *  3. ROUTING FLOW: Step 3/4 → ProtectedRoute - Auth check, redirect to login if unauthenticated
 *  4. ROUTING FLOW: Step 4/4 → PublicRoute - Redirect to feed if authenticated
 *  5. STATE FLOW → Context providers wrap app for global state management
 * ═══════════════════════════════════════════════════════════
 */

import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { NotificationProvider } from './context/NotificationContext';
import { Box } from '@mui/material';

// Eagerly loaded pages (needed immediately)
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';

// Lazy loaded pages (loaded on demand)
const Feed = lazy(() => import('./pages/Feed'));
const Explore = lazy(() => import('./pages/Explore'));
const Reels = lazy(() => import('./pages/Reels'));
const Profile = lazy(() => import('./pages/Profile'));
const CreatePost = lazy(() => import('./pages/CreatePost'));
const CreateReel = lazy(() => import('./pages/CreateReel'));
const FactCheckDashboard = lazy(() => import('./pages/FactCheckDashboard'));
const Analytics = lazy(() => import('./pages/Analytics'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const PlatformStats = lazy(() => import('./pages/PlatformStats'));

// Components
import Navbar from './components/Navbar';
import {
  ProcessingTracker,
  LoadingScreen,
  SkeletonFeed,
  SkeletonExplore,
  SkeletonProfile,
  SkeletonReels,
  SkeletonAnalyticsDashboard,
  SkeletonFactCheckDashboard,
  SkeletonCreateContent,
} from './components/feedback';
import InstallPWA from './components/InstallPWA';

// ─── ROUTING FLOW: Step 3/4 ─── Check authentication, redirect to login if unauthenticated
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return null;
  }

  return isAuthenticated ? children : <Navigate to="/login" />;
};

// ─── ROUTING FLOW: Step 4/4 ─── Redirect authenticated users to feed, show public pages for guests
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return null;
  }

  return !isAuthenticated ? children : <Navigate to="/feed" />;
};

const ContentWrapper = ({ children, hasNavbar, hasBottomNav }) => (
  <Box
    component="main"
    sx={{
      minHeight: '100vh',
      bgcolor: 'background.default',
      pt: {
        xs: hasNavbar ? 'calc(var(--app-mobile-top-offset, 0px) + env(safe-area-inset-top))' : 0,
        lg: 0,
      },
      pb: {
        xs: hasBottomNav ? 'calc(var(--app-mobile-bottom-offset, 0px) + env(safe-area-inset-bottom))' : 0,
        md: 0,
      },
      transition: 'padding 0.2s ease',
    }}
  >
    {children}
  </Box>
);

function AppRoutes() {
  // ─── ROUTING FLOW: Step 2/4 ─── Define routes, lazy load components, render with route protection
  const location = useLocation();
  const { loading, isAuthenticated } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  const noNavRoutes = ['/', '/login', '/register', '/stats'];
  const showNavbar = !noNavRoutes.includes(location.pathname);

  return (
    <>
      {showNavbar && <Navbar />}

      <ContentWrapper hasNavbar={showNavbar} hasBottomNav={showNavbar && isAuthenticated}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          <Route
            path="/register"
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            }
          />
          <Route path="/privacy" element={
            <Suspense fallback={<LoadingScreen />}>
              <PrivacyPolicy />
            </Suspense>
          } />
          <Route path="/stats" element={
            <Suspense fallback={<LoadingScreen />}>
              <PlatformStats />
            </Suspense>
          } />

          {/* Protected Routes with Pixel-Perfect Skeletons */}
          <Route
            path="/feed"
            element={
              <ProtectedRoute>
                <Suspense fallback={<SkeletonFeed />}>
                  <Feed />
                </Suspense>
              </ProtectedRoute>
            }
          />
          <Route
            path="/explore"
            element={
              <ProtectedRoute>
                <Suspense fallback={<SkeletonExplore />}>
                  <Explore />
                </Suspense>
              </ProtectedRoute>
            }
          />
          <Route
            path="/reels"
            element={
              <ProtectedRoute>
                <Suspense fallback={<SkeletonReels />}>
                  <Reels />
                </Suspense>
              </ProtectedRoute>
            }
          />
          <Route
            path="/create/post"
            element={
              <ProtectedRoute>
                <Suspense fallback={<SkeletonCreateContent />}>
                  <CreatePost />
                </Suspense>
              </ProtectedRoute>
            }
          />
          <Route
            path="/create/reel"
            element={
              <ProtectedRoute>
                <Suspense fallback={<SkeletonCreateContent />}>
                  <CreateReel />
                </Suspense>
              </ProtectedRoute>
            }
          />
          <Route
            path="/fact-check/:type/:id"
            element={
              <ProtectedRoute>
                <Suspense fallback={<SkeletonFactCheckDashboard />}>
                  <FactCheckDashboard />
                </Suspense>
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile/:username"
            element={
              <ProtectedRoute>
                <Suspense fallback={<SkeletonProfile />}>
                  <Profile />
                </Suspense>
              </ProtectedRoute>
            }
          />
          <Route
            path="/analytics"
            element={
              <ProtectedRoute>
                <Suspense fallback={<SkeletonAnalyticsDashboard />}>
                  <Analytics />
                </Suspense>
              </ProtectedRoute>
            }
          />
        </Routes>
      </ContentWrapper>
    </>
  );
}

function App() {
  // ─── ROUTING FLOW: Step 1/4 ─── Initialize context providers (Theme → Auth → Router → Notification)
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <NotificationProvider>
            <AppRoutes />

            <ProcessingTracker />
            <InstallPWA />
          </NotificationProvider>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;