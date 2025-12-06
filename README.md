# D.E.M.N - AI-Powered Social Media Platform

> **"Share Your Truth. We'll Handle the Facts."**

A modern, AI-powered social media platform built with **Vite 6**, **React 19**, and **Material-UI (MUI) v7**. D.E.M.N features real-time AI fact verification, short-form video content (Reels), user analytics, and a fully responsive Progressive Web App (PWA) experience.

---

## 📋 Table of Contents

- [Tech Stack](#-tech-stack)
- [Features](#-features)
- [Project Structure](#-project-structure)
- [Architecture](#-architecture)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [API Reference](#-api-reference)
- [Component Library](#-component-library)
- [Custom Hooks](#-custom-hooks)
- [Context Providers](#-context-providers)
- [Theming](#-theming)
- [Development Guidelines](#-development-guidelines)
- [PWA Support](#-pwa-support)
- [Deployment](#-deployment)

---

## 🚀 Tech Stack

| Category | Technology | Version |
|----------|------------|---------|
| **Build Tool** | [Vite](https://vitejs.dev/) | 6.0.7 |
| **Framework** | [React](https://react.dev/) | 19.2.0 |
| **UI Library** | [Material-UI (MUI)](https://mui.com/) | 7.3.5 |
| **Charting** | [@mui/x-charts](https://mui.com/x/react-charts/) | 8.18.0 |
| **CSS Engine** | [Emotion](https://emotion.sh/) | 11.14.x |
| **Routing** | [React Router](https://reactrouter.com/) | 6.30.1 |
| **Server State** | [TanStack Query](https://tanstack.com/query) | 5.62.16 |
| **HTTP Client** | [Axios](https://axios-http.com/) | 1.13.2 |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) | 12.23.24 |
| **Forms** | [React Hook Form](https://react-hook-form.com/) | 7.66.0 |
| **Markdown** | [React Markdown](https://remarkjs.github.io/react-markdown/) | 10.1.0 |
| **PWA** | [Vite PWA Plugin](https://vite-pwa-org.netlify.app/) | 0.21.1 |
| **Linting** | [Biome](https://biomejs.dev/) | 2.3.8 |

---

## ✨ Features

### Core Features
- ✅ **Posts & Reels** - Create, view, and interact with image posts and short-form video content
- ✅ **AI Fact-Checking** - Real-time AI-powered content verification with detailed reports
- ✅ **Social Features** - Follow/unfollow users, like, comment, and explore content
- ✅ **User Profiles** - Customizable profiles with profile pictures, bio, and content galleries
- ✅ **Notifications** - Real-time notification system with queuing and mobile-optimized display
- ✅ **User Analytics** - Personal analytics dashboard with engagement metrics and growth charts
- ✅ **Platform Statistics** - Public statistics page showing platform-wide metrics

### Technical Features
- ✅ **100% CSS-in-JS** - All styling uses MUI's `sx` prop and `styled()` API (zero CSS files)
- ✅ **Dark/Light Mode** - Full theme support with automatic token switching
- ✅ **Responsive Design** - Mobile-first approach with MUI breakpoints
- ✅ **PWA Support** - Installable app with offline capabilities and push notifications
- ✅ **JWT Authentication** - Secure token-based auth with automatic refresh
- ✅ **Lazy Loading** - Route-level code splitting for optimal performance
- ✅ **Image Compression** - Client-side image optimization before upload
- ✅ **SSE Processing** - Real-time upload progress with Server-Sent Events

---

## 📦 Project Structure

```
frontend/
├── public/                         # Static assets (icons, manifest)
├── scripts/                        # Build scripts (icon generation)
├── src/
│   ├── components/                 # Reusable UI components
│   │   ├── PostCard/              # Post display with modals
│   │   │   ├── index.jsx          # Main PostCard component
│   │   │   ├── CommentsModal.jsx  # Comments display modal
│   │   │   ├── DeleteConfirmModal.jsx
│   │   │   ├── FactCheckModal.jsx # AI fact-check results
│   │   │   ├── PostModal.jsx      # Full post view
│   │   │   └── PostOptionsModal.jsx
│   │   ├── feedback/              # Feedback & loading states
│   │   │   ├── EmptyState.jsx     # Empty content placeholder
│   │   │   ├── ErrorBoundary.jsx  # Error handling wrapper
│   │   │   ├── LoadingScreen.jsx  # Full-page loader
│   │   │   ├── ProcessingTracker.jsx # Upload progress tracker
│   │   │   ├── Skeleton.jsx       # Loading skeletons
│   │   │   └── Spinner.jsx        # Loading spinner
│   │   ├── mobile/                # Mobile-specific components
│   │   │   ├── MobileBottomSheet.jsx
│   │   │   └── styles/            # Mobile styling utilities
│   │   ├── AIConsentModal.jsx     # AI processing consent
│   │   ├── AuthForm.jsx           # Login/Register form
│   │   ├── CommentSection.jsx     # Comment thread component
│   │   ├── CreateContentForm.jsx  # Post/Reel creation form
│   │   ├── EditProfileModal.jsx   # Profile editing modal
│   │   ├── InstallPWA.jsx         # PWA install prompt
│   │   ├── Navbar.jsx             # Navigation (desktop + mobile)
│   │   └── NotificationBell.jsx   # Notification dropdown
│   │
│   ├── context/                    # React Context providers
│   │   ├── AuthContext.jsx        # Authentication state
│   │   ├── NotificationContext.jsx # Toast notifications
│   │   └── ThemeContext.jsx       # Dark/light mode toggle
│   │
│   ├── hooks/                      # Custom React hooks
│   │   ├── useAuthForm.js         # Auth form logic
│   │   ├── useContentUpload.js    # Upload with SSE progress
│   │   ├── useImmersiveNavToggle.js # Navbar visibility
│   │   ├── useInfiniteContent.js  # Infinite scroll pagination
│   │   ├── useLocalStorage.js     # Persisted state
│   │   └── useThemeTokens.js      # Theme accessor hook
│   │
│   ├── pages/                      # Route page components
│   │   ├── Analytics/             # User analytics dashboard
│   │   │   ├── index.jsx
│   │   │   ├── components/        # Analytics charts & cards
│   │   │   └── utils/             # Data formatting
│   │   ├── FactCheckDashboard/    # Fact-check results page
│   │   │   ├── index.jsx
│   │   │   └── components/        # Claim cards, sources
│   │   ├── PlatformStats/         # Public platform statistics
│   │   │   ├── index.jsx
│   │   │   └── components/        # Stat cards, charts
│   │   ├── Profile/               # User profile page
│   │   │   ├── index.jsx
│   │   │   └── components/        # Profile sections
│   │   ├── Reels/                 # Short-form video viewer
│   │   │   ├── index.jsx
│   │   │   └── components/        # Video player, controls
│   │   ├── CreatePost.jsx         # Post creation page
│   │   ├── CreateReel.jsx         # Reel creation page
│   │   ├── Explore.jsx            # Content discovery
│   │   ├── Feed.jsx               # Following feed
│   │   ├── Home.jsx               # Landing page
│   │   ├── Login.jsx              # Login page
│   │   ├── PrivacyPolicy.jsx      # Privacy policy
│   │   └── Register.jsx           # Registration page
│   │
│   ├── services/                   # API layer
│   │   ├── api.jsx                # Axios instance + all API modules
│   │   └── publicAnalytics.jsx    # Public stats API
│   │
│   ├── theme/                      # MUI theme configuration
│   │   └── muiTheme.js            # Theme definition (534 lines)
│   │
│   ├── utils/                      # Utility functions
│   │   ├── dateUtils.js           # Date formatting helpers
│   │   ├── errorHandling.js       # Error display utilities
│   │   ├── icons.jsx              # Custom icons
│   │   ├── imageCompression.js    # Client-side compression
│   │   ├── preProcessSSE.jsx      # Pre-processing SSE client
│   │   └── processingSSE.jsx      # Upload SSE client
│   │
│   ├── App.jsx                     # Root component + routing
│   ├── index.jsx                   # React entry point
│   └── serviceWorkerRegistration.jsx # PWA registration
│
├── index.html                      # HTML entry + SEO meta tags
├── package.json                    # Dependencies & scripts
├── vite.config.js                  # Vite + PWA configuration
├── biome.json                      # Linter configuration
└── vercel.json                     # Vercel deployment config
```

---

## 🏗️ Architecture

### High-Level Frontend Architecture

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                              FRONTEND ARCHITECTURE                               │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│  ENTRY LAYER                                                                     │
│  ┌──────────────┐     ┌──────────────┐                                          │
│  │  index.html  │ ──▶ │  index.jsx   │                                          │
│  └──────────────┘     └──────────────┘                                          │
└───────────────────────────────┬─────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│  APPLICATION SHELL                                                               │
│  ┌──────────────────────────────────────────────────────────────────────────┐   │
│  │                              App.jsx                                      │   │
│  │  ┌─────────────────────────────────────────────────────────────────────┐ │   │
│  │  │                      CONTEXT PROVIDERS                               │ │   │
│  │  │  ┌───────────────┐  ┌───────────────┐  ┌─────────────────────────┐  │ │   │
│  │  │  │ ThemeProvider │─▶│ AuthProvider  │─▶│ NotificationProvider    │  │ │   │
│  │  │  └───────────────┘  └───────────────┘  └─────────────────────────┘  │ │   │
│  │  └─────────────────────────────────────────────────────────────────────┘ │   │
│  │                                    │                                      │   │
│  │                         ┌──────────┴──────────┐                          │   │
│  │                         │    BrowserRouter    │                          │   │
│  │                         └─────────────────────┘                          │   │
│  └──────────────────────────────────────────────────────────────────────────┘   │
└───────────────────────────────────┬─────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│  ROUTING LAYER                                                                   │
│                          ┌─────────────────┐                                    │
│                          │    AppRoutes    │                                    │
│                          └────────┬────────┘                                    │
│                     ┌─────────────┴─────────────┐                               │
│                     ▼                           ▼                               │
│            ┌────────────────┐          ┌────────────────┐                       │
│            │ ProtectedRoute │          │  PublicRoute   │                       │
│            └────────────────┘          └────────────────┘                       │
└─────────────────┬───────────────────────────────┬───────────────────────────────┘
                  │                               │
                  ▼                               ▼
┌─────────────────────────────────┐  ┌────────────────────────────────────────────┐
│  PROTECTED PAGES                │  │  PUBLIC PAGES                              │
│  ┌───────┐ ┌─────────┐ ┌──────┐│  │  ┌──────┐ ┌───────┐ ┌──────────┐ ┌───────┐ │
│  │ Feed  │ │ Explore │ │Reels ││  │  │ Home │ │ Login │ │ Register │ │ Stats │ │
│  └───────┘ └─────────┘ └──────┘│  │  └──────┘ └───────┘ └──────────┘ └───────┘ │
│  ┌─────────┐ ┌───────────┐     │  └────────────────────────────────────────────┘
│  │ Profile │ │ Analytics │     │
│  └─────────┘ └───────────┘     │
│  ┌──────────────────┐          │
│  │ FactCheckDashboard│         │
│  └──────────────────┘          │
└─────────────────┬───────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│  SHARED COMPONENTS                                                               │
│  ┌──────────┐  ┌──────────┐  ┌────────────────┐  ┌───────────────────────────┐  │
│  │  Navbar  │  │ PostCard │  │ CommentSection │  │ CreateContentForm         │  │
│  └──────────┘  └──────────┘  └────────────────┘  └───────────────────────────┘  │
│  ┌─────────────────────────────────────────────────────────────────────────┐    │
│  │  Feedback: LoadingScreen │ Skeleton │ EmptyState │ ErrorBoundary        │    │
│  └─────────────────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────┬───────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│  SERVICE LAYER                                                                   │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐              │
│  │   API Service   │    │   SSE Clients   │    │  LocalStorage   │              │
│  │    (Axios)      │    │ (Pre/Processing)│    │  (JWT Tokens)   │              │
│  └────────┬────────┘    └────────┬────────┘    └─────────────────┘              │
└───────────┼──────────────────────┼──────────────────────────────────────────────┘
            │                      │
            ▼                      ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│  EXTERNAL                                                                        │
│                    ┌────────────────────────────────┐                           │
│                    │     Backend API (:5000)        │                           │
│                    │  /api/auth  /api/posts  etc.   │                           │
│                    └────────────────────────────────┘                           │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### State Management Architecture

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                          STATE MANAGEMENT LAYERS                                 │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│  GLOBAL STATE (React Context)                                                    │
│  ┌─────────────────────┐  ┌─────────────────────┐  ┌─────────────────────────┐  │
│  │     AuthContext     │  │    ThemeContext     │  │  NotificationContext    │  │
│  │  • user             │  │  • mode (light/dark)│  │  • showSuccess/Error    │  │
│  │  • token            │  │  • toggleDarkMode() │  │  • processUpdate        │  │
│  │  • isAuthenticated  │  │                     │  │  • SSE processing state │  │
│  │  • login/logout     │  │                     │  │                         │  │
│  └──────────┬──────────┘  └──────────┬──────────┘  └─────────────────────────┘  │
│             │                        │                                           │
│             ▼                        ▼                                           │
│  ┌──────────────────────────────────────────────────────────────────────────┐   │
│  │                      PERSISTED STATE (LocalStorage)                       │   │
│  │              • JWT tokens  • Theme preference  • User settings            │   │
│  └──────────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│  SERVER STATE (TanStack Query)                                                   │
│  ┌──────────────────────────────────────────────────────────────────────────┐   │
│  │                         React Query Cache                                 │   │
│  │     • Posts/Reels data  • User profiles  • Comments  • Analytics         │   │
│  └─────────────────────────────────────┬────────────────────────────────────┘   │
│                                        │                                         │
│                                        ▼                                         │
│  ┌──────────────────────────────────────────────────────────────────────────┐   │
│  │                            API Layer (Axios)                              │   │
│  └─────────────────────────────────────┬────────────────────────────────────┘   │
│                                        │                                         │
│                                        ▼                                         │
│  ┌──────────────────────────────────────────────────────────────────────────┐   │
│  │                              Backend API                                  │   │
│  └──────────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│  LOCAL STATE (React useState)                                                    │
│  ┌──────────────────────────────────────────────────────────────────────────┐   │
│  │                          Component State                                  │   │
│  │           • Form inputs  • UI toggles  • Modal visibility                 │   │
│  └──────────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### Application Bootstrap Flow

```
┌─────────────┐
│  index.jsx  │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   App.jsx   │
└──────┬──────┘
       │
       ▼
┌───────────────────┐
│   ThemeProvider   │
└─────────┬─────────┘
          │
          ▼
┌───────────────────┐
│   AuthProvider    │
└─────────┬─────────┘
          │
          ▼
┌───────────────────┐
│   BrowserRouter   │
└─────────┬─────────┘
          │
          ▼
┌─────────────────────────┐
│  NotificationProvider   │
└───────────┬─────────────┘
            │
            ▼
┌───────────────────┐
│     AppRoutes     │
└─────────┬─────────┘
          │
    ┌─────┴─────┐
    │           │
    ▼           ▼
┌────────┐  ┌────────────┐
│ Public │  │ Protected  │
│ Routes │  │   Routes   │
└────────┘  └──────┬─────┘
                   │
                   ▼
            ┌──────────────┐
            │ProtectedRoute│
            │   Wrapper    │
            └──────┬───────┘
                   │
                   ▼
            ┌──────────────┐
            │ Lazy-loaded  │
            │    Page      │
            └──────────────┘
```

### Authentication & Token Refresh Flow

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                        AUTHENTICATION FLOW                                       │
└─────────────────────────────────────────────────────────────────────────────────┘

    User                AuthContext              API                 LocalStorage
     │                       │                    │                       │
     │  login(credentials)   │                    │                       │
     │──────────────────────▶│                    │                       │
     │                       │  POST /auth/login  │                       │
     │                       │───────────────────▶│                       │
     │                       │                    │                       │
     │                       │  {access_token,    │                       │
     │                       │   refresh_token,   │                       │
     │                       │   user}            │                       │
     │                       │◀───────────────────│                       │
     │                       │                    │                       │
     │                       │               Store tokens                 │
     │                       │───────────────────────────────────────────▶│
     │                       │                    │                       │
     │     Authenticated     │                    │                       │
     │◀──────────────────────│                    │                       │
     │                       │                    │                       │

┌─────────────────────────────────────────────────────────────────────────────────┐
│                        TOKEN REFRESH FLOW (on 401/422)                           │
└─────────────────────────────────────────────────────────────────────────────────┘

     AuthContext              API                 LocalStorage
          │                    │                       │
          │  POST /auth/refresh│                       │
          │  {refresh_token}   │                       │
          │───────────────────▶│                       │
          │                    │                       │
          │  {access_token}    │                       │
          │◀───────────────────│                       │
          │                    │                       │
          │              Update token                  │
          │───────────────────────────────────────────▶│
          │                    │                       │
          │  Retry original    │                       │
          │  request with      │                       │
          │  new token         │                       │
          │───────────────────▶│                       │
          │                    │                       │
```

---

## 🔧 Complex Component Architectures

### Navbar Component Architecture

The Navbar is a responsive component with distinct desktop and mobile implementations:

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                              NAVBAR COMPONENT                                    │
│                               (Navbar.jsx)                                       │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────┐    ┌──────────────────────────────────────────┐
│   DESKTOP VIEW (Left Sidebar)  │    │  MOBILE VIEW (Bottom Navigation)         │
│   [Screen width ≥ 1200px]      │    │  [Screen width < 1200px]                 │
│                                 │    │                                          │
│  ┌───────────────────────────┐ │    │  ┌────────────────────────────────────┐  │
│  │     StyledNavbar          │ │    │  │        StyledMobileNav             │  │
│  │     (Fixed Left)          │ │    │  │        (Fixed Bottom)              │  │
│  │                           │ │    │  │                                    │  │
│  │  ┌─────────────────────┐  │ │    │  │  ┌──────┬──────┬──────┬──────┐    │  │
│  │  │       Logo          │  │ │    │  │  │ Home │Explore│ FAB │Reels │    │  │
│  │  └─────────────────────┘  │ │    │  │  └──────┴──────┴──┬───┴──────┘    │  │
│  │  ┌─────────────────────┐  │ │    │  │                   │               │  │
│  │  │   Navigation Items  │  │ │    │  │                   ▼               │  │
│  │  │  • Home             │  │ │    │  │           ┌──────────────┐        │  │
│  │  │  • Explore          │  │ │    │  │           │ Actions Sheet│        │  │
│  │  │  • Reels            │  │ │    │  │           │ • New Post   │        │  │
│  │  │  • Messages         │  │ │    │  │           │ • New Reel   │        │  │
│  │  │  • Notifications    │  │ │    │  │           │ • Analytics  │        │  │
│  │  │  • Profile          │  │ │    │  │           └──────────────┘        │  │
│  │  │  • Create           │  │ │    │  │                                    │  │
│  │  └─────────────────────┘  │ │    │  │  ┌────────────────────────────┐   │  │
│  │  ┌─────────────────────┐  │ │    │  │  │  Processing Indicator      │   │  │
│  │  │   User Menu         │  │ │    │  │  │  (Border Animation)        │   │  │
│  │  │  • Theme Toggle     │  │ │    │  │  └────────────────────────────┘   │  │
│  │  │  • Settings         │  │ │    │  └────────────────────────────────────┘  │
│  │  │  • Logout           │  │ │    │                                          │
│  │  └─────────────────────┘  │ │    └──────────────────────────────────────────┘
│  └───────────────────────────┘ │
└─────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│  SHARED COMPONENTS (Both Views)                                                  │
│  ┌─────────────────────┐  ┌─────────────────────┐  ┌─────────────────────────┐  │
│  │  NotificationBell   │  │     User Avatar     │  │  Processing Indicator   │  │
│  │  (With badge count) │  │  (Profile picture)  │  │  (Upload progress)      │  │
│  └─────────────────────┘  └─────────────────────┘  └─────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### PostCard Component Architecture

PostCard is a compound component with multiple modals and interaction states:

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                          POSTCARD COMPONENT                                      │
│                         (PostCard/index.jsx)                                     │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│  VISUAL ELEMENTS                                                                 │
│  ┌──────────────────────────────────────────────────────────────────────────┐   │
│  │  ┌─────────────────────────────────────────────────────────────────────┐ │   │
│  │  │  HEADER: Avatar │ Username │ Timestamp │ Options (•••)              │ │   │
│  │  └─────────────────────────────────────────────────────────────────────┘ │   │
│  │  ┌─────────────────────────────────────────────────────────────────────┐ │   │
│  │  │                                                                     │ │   │
│  │  │                       IMAGE / MEDIA                                 │ │   │
│  │  │                    (Click → PostModal)                              │ │   │
│  │  │                                                                     │ │   │
│  │  └─────────────────────────────────────────────────────────────────────┘ │   │
│  │  ┌─────────────────────────────────────────────────────────────────────┐ │   │
│  │  │  ACTIONS: [♡ Like]  [💬 Comment]  [↗ Share]    [🔍 Fact-Check]     │ │   │
│  │  └─────────────────────────────────────────────────────────────────────┘ │   │
│  │  ┌─────────────────────────────────────────────────────────────────────┐ │   │
│  │  │  CAPTION + FACT-CHECK BADGE (✓ Verified / ⚠ Disputed / ?)          │ │   │
│  │  └─────────────────────────────────────────────────────────────────────┘ │   │
│  │  ┌─────────────────────────────────────────────────────────────────────┐ │   │
│  │  │  ENGAGEMENT: X likes • Y comments                                   │ │   │
│  │  └─────────────────────────────────────────────────────────────────────┘ │   │
│  └──────────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────┐  ┌────────────────────────────────────┐
│  MODAL COMPONENTS                      │  │  STATE MANAGEMENT                  │
│  ┌──────────────────────────────────┐  │  │  ┌──────────────────────────────┐  │
│  │  PostModal                       │  │  │  │  Like State                  │  │
│  │  (Full-screen post view)         │  │  │  │  • isLiked                   │  │
│  └──────────────────────────────────┘  │  │  │  • likeCount                 │  │
│  ┌──────────────────────────────────┐  │  │  └──────────────────────────────┘  │
│  │  CommentsModal                   │  │  │  ┌──────────────────────────────┐  │
│  │  (Threaded comments view)        │  │  │  │  Modal Visibility            │  │
│  └──────────────────────────────────┘  │  │  │  • showPostModal             │  │
│  ┌──────────────────────────────────┐  │  │  │  • showCommentsModal         │  │
│  │  FactCheckModal                  │  │  │  │  • showFactCheckModal        │  │
│  │  (AI verification results)       │  │  │  │  • showOptionsModal          │  │
│  │  └─────▶ factCheckAPI            │  │  │  └──────────────────────────────┘  │
│  └──────────────────────────────────┘  │  │  ┌──────────────────────────────┐  │
│  ┌──────────────────────────────────┐  │  │  │  Fact-Check Status           │  │
│  │  PostOptionsModal                │  │  │  │  • status (pending/verified) │  │
│  │  • Edit  • Delete  • Report      │  │  │  │  • claims[]                  │  │
│  │  └─────▶ DeleteConfirmModal      │  │  │  └──────────────────────────────┘  │
│  └──────────────────────────────────┘  │  └────────────────────────────────────┘
└────────────────────────────────────────┘

  Triggers:
  ─────────
  Header (•••)  ───▶  PostOptionsModal
  Media click   ───▶  PostModal
  Caption badge ───▶  FactCheckModal
  Engagement    ───▶  CommentsModal
  Like button   ───▶  postsAPI.likePost()
```

### Content Upload Pipeline

The content upload system uses a multi-stage pipeline with SSE for real-time progress:

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                         CONTENT UPLOAD PIPELINE                                  │
└─────────────────────────────────────────────────────────────────────────────────┘

  User                CreateContentForm        useContentUpload         Backend
   │                        │                        │                     │
   │  Select file + caption │                        │                     │
   │───────────────────────▶│                        │                     │
   │                        │     handleSubmit()     │                     │
   │                        │───────────────────────▶│                     │
   │                        │                        │                     │
   │                        │         ┌──────────────────────────────────┐ │
   │                        │         │ STAGE 1: CLIENT COMPRESSION      │ │
   │                        │         │ compressImage()                  │ │
   │                        │         │ NotificationContext: "Compressing"│ │
   │                        │         └──────────────────────────────────┘ │
   │                        │                        │                     │
   │                        │         ┌──────────────────────────────────┐ │
   │                        │         │ STAGE 2: PRE-PROCESSING          │ │
   │                        │         │ uploadsAPI.startPreProcess()     │◀┼───┐
   │                        │         │                                  │ │   │
   │                        │         │         ◀── SSE Stream ──        │ │   │
   │                        │         │   {stage, progress, status}      │ │   │
   │                        │         │   NotificationContext: updates   │ │   │
   │                        │         └──────────────────────────────────┘ │
   │                        │                        │                     │
   │                        │         ┌──────────────────────────────────┐ │
   │                        │         │ STAGE 3: FILE UPLOAD             │ │
   │                        │         │ postsAPI.createPost(formData)    │ │
   │                        │         │ onUploadProgress callback        │ │
   │                        │         └──────────────────────────────────┘─┼──▶│
   │                        │                        │                     │
   │                        │         ┌──────────────────────────────────┐ │
   │                        │         │ STAGE 4: BACKEND PROCESSING      │◀┼───┤
   │                        │         │ ProcessingSSE connection         │ │   │
   │                        │         │                                  │ │   │
   │                        │         │         ◀── SSE Stream ──        │ │   │
   │                        │         │   • AI analysis                  │ │   │
   │                        │         │   • Fact-check initiation        │ │   │
   │                        │         │   • Thumbnail generation         │ │   │
   │                        │         └──────────────────────────────────┘ │
   │                        │                        │                     │
   │  Success notification  │◀───────────────────────│                     │
   │◀───────────────────────│                        │                     │
```

### Notification System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                       NOTIFICATION SYSTEM ARCHITECTURE                           │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│  NotificationProvider (context/NotificationContext.jsx)                          │
│                                                                                  │
│  ┌─────────────────────────────────────────────────────────────────────────┐    │
│  │  STATE                                                                   │    │
│  │  ┌───────────────────┐  ┌───────────────────┐  ┌────────────────────┐   │    │
│  │  │ Notification Queue│  │Current Notification│  │ Processing State  │   │    │
│  │  │ (FIFO queue)      │─▶│ (active display)  │  │ (SSE updates)     │   │    │
│  │  └───────────────────┘  └───────────────────┘  └────────────────────┘   │    │
│  └─────────────────────────────────────────────────────────────────────────┘    │
│                                                                                  │
│  ┌─────────────────────────────────────────────────────────────────────────┐    │
│  │  DISPLAY LOGIC                                                           │    │
│  │                           ┌─────────────────┐                            │    │
│  │                           │   MUI Snackbar  │                            │    │
│  │                           └────────┬────────┘                            │    │
│  │                      ┌─────────────┴─────────────┐                       │    │
│  │                      ▼                           ▼                       │    │
│  │            ┌─────────────────┐         ┌─────────────────┐              │    │
│  │            │  Mobile View    │         │  Desktop View   │              │    │
│  │            │  (Slide from    │         │  (Slide from    │              │    │
│  │            │   top-center)   │         │   right)        │              │    │
│  │            └─────────────────┘         └─────────────────┘              │    │
│  └─────────────────────────────────────────────────────────────────────────┘    │
│                                                                                  │
│  ┌─────────────────────────────────────────────────────────────────────────┐    │
│  │  SSE INTEGRATION                                                         │    │
│  │  ┌────────────────────┐      ┌────────────────────┐                     │    │
│  │  │ ProcessingSSEClient│─────▶│useThrottledCallback│                     │    │
│  │  │ (Real-time updates)│      │ (60fps throttling) │                     │    │
│  │  └────────────────────┘      └──────────┬─────────┘                     │    │
│  │                                         │                                │    │
│  │                                         ▼                                │    │
│  │                              ┌────────────────────┐                     │    │
│  │                              │useDebouncedCallback│                     │    │
│  │                              │ (Mobile debounce)  │                     │    │
│  │                              └────────────────────┘                     │    │
│  └─────────────────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│  NOTIFICATION TYPES (useNotifications hook)                                      │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌────────────┐│
│  │ showSuccess │ │ showError   │ │ showWarning │ │ showInfo    │ │processUpdate│
│  │   (Green)   │ │   (Red)     │ │  (Amber)    │ │  (Blue)     │ │  (SSE)     ││
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ └────────────┘│
└─────────────────────────────────────────────────────────────────────────────────┘
```

### Analytics Dashboard Architecture

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                       ANALYTICS DASHBOARD ARCHITECTURE                           │
│                          (pages/Analytics/index.jsx)                             │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│  DATA FETCHING (React Query)                                                     │
│  ┌─────────────────────┐  ┌───────────────────┐  ┌───────────────────────────┐  │
│  │  getUserAnalytics   │  │   getUserGrowth   │  │   getTrendingContent      │  │
│  │  (30-day metrics)   │  │   (Growth data)   │  │   (Trending posts/reels)  │  │
│  └──────────┬──────────┘  └─────────┬─────────┘  └─────────────┬─────────────┘  │
└─────────────┼───────────────────────┼───────────────────────────┼───────────────┘
              │                       │                           │
              ▼                       ▼                           ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│  UI COMPONENTS                                                                   │
│                                                                                  │
│  ┌──────────────────────────────────────────────────────────────────────────┐   │
│  │  STAT CARDS (Top Row)                                                     │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────────┐│   │
│  │  │Total Posts│ │ Total   │ │ Total   │ │ Total    │ │ Fact-Check       ││   │
│  │  │          │ │ Reels   │ │ Likes   │ │ Comments │ │ Accuracy         ││   │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────────────┘│   │
│  └──────────────────────────────────────────────────────────────────────────┘   │
│                                                                                  │
│  ┌──────────────────────────────┐  ┌────────────────────────────────────────┐   │
│  │  ENGAGEMENT CHART            │  │  GROWTH CHART                          │   │
│  │  (@mui/x-charts)             │  │  (@mui/x-charts)                       │   │
│  │  ┌────────────────────────┐  │  │  ┌────────────────────────────────┐   │   │
│  │  │     Line/Bar Chart     │  │  │  │        Line Chart              │   │   │
│  │  │  • Likes over time     │  │  │  │  • Followers growth            │   │   │
│  │  │  • Comments over time  │  │  │  │  • Views growth                │   │   │
│  │  │  • Views over time     │  │  │  │  • Engagement rate             │   │   │
│  │  └────────────────────────┘  │  │  └────────────────────────────────┘   │   │
│  └──────────────────────────────┘  └────────────────────────────────────────┘   │
│                                                                                  │
│  ┌──────────────────────────────┐  ┌────────────────────────────────────────┐   │
│  │  CONTENT DISTRIBUTION        │  │  FACT-CHECK STATS                      │   │
│  │  ┌────────────────────────┐  │  │  ┌────────────────────────────────┐   │   │
│  │  │      Pie Chart         │  │  │  │  • Verified posts count        │   │   │
│  │  │  • Posts vs Reels      │  │  │  │  • Disputed posts count        │   │   │
│  │  │  • By category         │  │  │  │  • Pending reviews             │   │   │
│  │  └────────────────────────┘  │  │  │  • Accuracy percentage         │   │   │
│  └──────────────────────────────┘  │  └────────────────────────────────┘   │   │
│                                    └────────────────────────────────────────┘   │
│                                                                                  │
│  ┌──────────────────────────────────────────────────────────────────────────┐   │
│  │  TRENDING CONTENT                                                         │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐       │   │
│  │  │ Post #1  │ │ Post #2  │ │ Reel #1  │ │ Post #3  │ │ Reel #2  │ ...  │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────┘       │   │
│  └──────────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### Reels Player Architecture

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                          REELS PLAYER ARCHITECTURE                               │
│                            (pages/Reels/index.jsx)                               │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│  FULL-SCREEN CONTAINER                                                           │
│  ┌──────────────────────────────────────────────────────────────────────────┐   │
│  │                                                                          │   │
│  │  ┌────────────────────────────────────────────────────────────────────┐  │   │
│  │  │                                                                    │  │   │
│  │  │                         VIDEO PLAYER                               │  │   │
│  │  │                                                                    │  │   │
│  │  │    ┌──────────────────────────────────────────────────────────┐   │  │   │
│  │  │    │                                                          │   │  │   │
│  │  │    │                    <video> element                       │   │  │   │
│  │  │    │                                                          │   │  │   │
│  │  │    │                    (Tap to play/pause)                   │   │  │   │
│  │  │    │                    (Double-tap to like)                  │   │  │   │
│  │  │    │                                                          │   │  │   │
│  │  │    └──────────────────────────────────────────────────────────┘   │  │   │
│  │  │                                                                    │  │   │
│  │  │    ┌──────────────────────────────────────────────────────────┐   │  │   │
│  │  │    │  PROGRESS BAR (bottom)                                   │   │  │   │
│  │  │    └──────────────────────────────────────────────────────────┘   │  │   │
│  │  │                                                                    │  │   │
│  │  └────────────────────────────────────────────────────────────────────┘  │   │
│  │                                                                          │   │
│  │  ┌─────────────────────┐                    ┌────────────────────────┐  │   │
│  │  │  BOTTOM-LEFT INFO   │                    │  RIGHT-SIDE ACTIONS    │  │   │
│  │  │  • @username        │                    │  ┌──────────────────┐  │  │   │
│  │  │  • Caption          │                    │  │   ♡ Like         │  │  │   │
│  │  │  • #hashtags        │                    │  │   (count)        │  │  │   │
│  │  │  • 🎵 Audio         │                    │  ├──────────────────┤  │  │   │
│  │  └─────────────────────┘                    │  │   💬 Comments    │  │  │   │
│  │                                             │  │   (count)        │  │  │   │
│  │                                             │  ├──────────────────┤  │  │   │
│  │                                             │  │   ↗ Share        │  │  │   │
│  │                                             │  ├──────────────────┤  │  │   │
│  │                                             │  │   🤖 AI Chat     │  │  │   │
│  │                                             │  └──────────────────┘  │  │   │
│  │                                             └────────────────────────┘  │   │
│  └──────────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────┐  ┌──────────────────────────────────────────────┐
│  NAVIGATION & STATE          │  │  OVERLAYS (Slides from right/bottom)         │
│  ┌────────────────────────┐  │  │  ┌────────────────────────────────────────┐  │
│  │  Infinite Scroll       │  │  │  │  Comments Bottom Sheet                 │  │
│  │  (Vertical snap)       │  │  │  │  • Threaded comments                   │  │
│  ├────────────────────────┤  │  │  │  • AI suggestions                      │  │
│  │  Video Preloading      │  │  │  │  • Add comment input                   │  │
│  │  (Next 2 videos)       │  │  │  └────────────────────────────────────────┘  │
│  ├────────────────────────┤  │  │  ┌────────────────────────────────────────┐  │
│  │  State:                │  │  │  │  AI Chat Interface                     │  │
│  │  • currentIndex        │  │  │  │  • Ask questions about reel            │  │
│  │  • isMuted (global)    │  │  │  │  • Get AI insights                     │  │
│  │  • isPlaying           │  │  │  │  • Fact-check claims                   │  │
│  │  • progress            │  │  │  └────────────────────────────────────────┘  │
│  └────────────────────────┘  │  │  ┌────────────────────────────────────────┐  │
│                              │  │  │  Share Options                         │  │
│  GESTURES:                   │  │  │  • Copy link                           │  │
│  • Swipe up: Next reel       │  │  │  • Share to...                         │  │
│  • Swipe down: Previous reel │  │  └────────────────────────────────────────┘  │
│  • Tap: Play/pause           │  └──────────────────────────────────────────────┘
│  • Double-tap: Like          │
│  • Long-press: Options       │
└──────────────────────────────┘
```

### Route Protection

| Route | Type | Description |
|-------|------|-------------|
| `/` | Public | Landing page |
| `/login` | Public | Redirects to `/feed` if authenticated |
| `/register` | Public | Redirects to `/feed` if authenticated |
| `/privacy` | Public | Privacy policy page |
| `/stats` | Public | Platform statistics |
| `/feed` | Protected | Following feed |
| `/explore` | Protected | Content discovery |
| `/reels` | Protected | Short-form videos |
| `/create/post` | Protected | Create new post |
| `/create/reel` | Protected | Create new reel |
| `/profile/:username` | Protected | User profile |
| `/analytics` | Protected | User analytics |
| `/fact-check/:type/:id` | Protected | Fact-check dashboard |

---

## 🛠️ Installation

### Prerequisites
- **Node.js** 18+
- **npm** 9+
- Backend server running on `http://localhost:5000`

### Setup

```bash
# Clone the repository
git clone <repository-url>
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at **http://localhost:3000**

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build for production (outputs to `dist/`) |
| `npm run preview` | Preview production build locally |
| `npm run start` | Serve production build with `serve` |
| `npm run lint` | Run Biome linter with auto-fix |

---

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the project root:

```env
# Backend API URL (optional, defaults to localhost:5000 in dev)
VITE_BACKEND_URL=https://api.your-domain.com
VITE_API_URL=https://api.your-domain.com/api
```

### Vite Configuration Highlights

```javascript
// vite.config.js
{
  server: {
    port: 3000,
    proxy: {
      '/api': 'http://localhost:5000',
      '/static': 'http://localhost:5000'
    }
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'mui-vendor': ['@mui/material', '@mui/icons-material', '@emotion/react', '@emotion/styled'],
          'query-vendor': ['@tanstack/react-query']
        }
      }
    }
  }
}
```

---

## 📡 API Reference

All API functions are exported from `src/services/api.jsx`:

### Authentication (`authAPI`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `register(data)` | `POST /auth/register` | Create new account |
| `login(data)` | `POST /auth/login` | Authenticate user |
| `refresh(token)` | `POST /auth/refresh` | Refresh access token |
| `logout(token)` | `POST /auth/logout` | Revoke refresh token |
| `getCurrentUser()` | `GET /auth/me` | Get authenticated user |
| `getPasswordRequirements()` | `GET /auth/password-requirements` | Get password rules |

### Users (`usersAPI`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `getUserProfile(username)` | `GET /users/:username` | Get user profile |
| `getUserPosts(username, page, perPage)` | `GET /users/:username/posts` | Get user's posts |
| `getUserReels(username, page, perPage)` | `GET /users/:username/reels` | Get user's reels |
| `aiSearchPosts(username, query)` | `POST /users/:username/ai-search` | AI-powered post search |
| `uploadProfilePicture(formData)` | `POST /users/profile-picture` | Upload avatar |
| `deleteProfilePicture()` | `DELETE /users/profile-picture` | Remove avatar |
| `updateProfile(data)` | `PUT /users/profile` | Update profile info |

### Posts (`postsAPI`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `createPost(formData, onProgress)` | `POST /posts/` | Create post with image |
| `getPosts(page)` | `GET /posts/?page=` | List all posts |
| `getPost(postId)` | `GET /posts/:id` | Get single post |
| `deletePost(postId)` | `DELETE /posts/:id` | Delete post |
| `likePost(postId)` | `POST /posts/:id/like` | Like a post |
| `unlikePost(postId)` | `POST /posts/:id/unlike` | Unlike a post |
| `addComment(postId, text)` | `POST /posts/:id/comments` | Add comment |
| `getComments(postId, page, perPage)` | `GET /posts/:id/comments` | Get comments |
| `deleteComment(commentId)` | `DELETE /posts/comments/:id` | Delete comment |
| `getCommentSuggestions(postId)` | `GET /posts/:id/comment-suggestions` | AI comment suggestions |

### Reels (`reelsAPI`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `createReel(formData, onProgress)` | `POST /reels/` | Create reel with video |
| `getReels(page)` | `GET /reels/?page=` | List all reels |
| `getReel(reelId)` | `GET /reels/:id` | Get single reel |
| `deleteReel(reelId)` | `DELETE /reels/:id` | Delete reel |
| `likeReel(reelId)` | `POST /reels/:id/like` | Like a reel |
| `unlikeReel(reelId)` | `POST /reels/:id/unlike` | Unlike a reel |
| `chat(reelId, message, history)` | `POST /reels/:id/chat` | AI chat about reel |
| `getChatInsights(reelId)` | `GET /reels/:id/chat/insights` | Get AI insights |

### Social (`socialAPI`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `followUser(username)` | `POST /social/follow/:username` | Follow user |
| `unfollowUser(username)` | `POST /social/unfollow/:username` | Unfollow user |
| `getFollowers(username, page)` | `GET /social/followers/:username` | Get followers list |
| `getFollowing(username, page)` | `GET /social/following/:username` | Get following list |
| `getFeed(page)` | `GET /social/feed` | Get following feed |
| `getExplore(page)` | `GET /social/explore` | Get explore content |

### Fact-Check (`factCheckAPI`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `checkPost(postId)` | `POST /fact-check/post/:id` | Start fact-check |
| `checkReel(reelId)` | `POST /fact-check/reel/:id` | Start fact-check |
| `getPostFactCheckStatus(postId)` | `GET /fact-check/post/:id/status` | Get status |
| `getReelFactCheckStatus(reelId)` | `GET /fact-check/reel/:id/status` | Get status |
| `approvePost(postId, action)` | `POST /fact-check/post/:id/approve` | User action |
| `approveReel(reelId, action)` | `POST /fact-check/reel/:id/approve` | User action |
| `getMyReports()` | `GET /fact-check/my-reports` | Get user's reports |

### Analytics (`analyticsAPI`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `getUserAnalytics(userId, days)` | `GET /analytics/user/:id` | User stats |
| `getUserGrowth(userId, days)` | `GET /analytics/user/:id/growth` | Growth metrics |
| `getPlatformStats()` | `GET /analytics/platform` | Platform-wide stats |
| `getTrendingContent(type, limit)` | `GET /analytics/trending` | Trending content |
| `getFactCheckStats(days)` | `GET /analytics/fact-check-stats` | Fact-check metrics |

### Notifications (`notificationsAPI`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `getNotifications(page, perPage, unreadOnly)` | `GET /notifications` | Get notifications |
| `getUnreadCount()` | `GET /notifications/unread-count` | Unread count |
| `markAsRead(id)` | `PUT /notifications/:id/read` | Mark as read |
| `markAllAsRead()` | `PUT /notifications/mark-all-read` | Mark all read |
| `deleteNotification(id)` | `DELETE /notifications/:id` | Delete notification |

---

## 🧩 Component Library

### Core Components

| Component | Location | Description |
|-----------|----------|-------------|
| `PostCard` | `components/PostCard/` | Post display with all modals |
| `Navbar` | `components/Navbar.jsx` | Responsive navigation (desktop sidebar + mobile bottom nav) |
| `NotificationBell` | `components/NotificationBell.jsx` | Notification dropdown with badge |
| `AuthForm` | `components/AuthForm.jsx` | Unified login/register form |
| `CreateContentForm` | `components/CreateContentForm.jsx` | Post/Reel creation with AI preview |
| `CommentSection` | `components/CommentSection.jsx` | Threaded comments with AI suggestions |
| `EditProfileModal` | `components/EditProfileModal.jsx` | Profile editing dialog |
| `AIConsentModal` | `components/AIConsentModal.jsx` | AI processing consent dialog |
| `InstallPWA` | `components/InstallPWA.jsx` | PWA install banner |

### Feedback Components

| Component | Description |
|-----------|-------------|
| `LoadingScreen` | Full-page loading indicator |
| `Skeleton` | Multiple skeleton variants for lazy loading |
| `Spinner` | Inline loading spinner |
| `EmptyState` | Empty content placeholder |
| `ErrorBoundary` | Error handling wrapper |
| `ProcessingTracker` | Upload progress with SSE |

### Mobile Components

| Component | Description |
|-----------|-------------|
| `MobileBottomSheet` | iOS-style bottom sheet modal |
| `BottomSheetOption` | Bottom sheet menu item |
| `BottomSheetDivider` | Bottom sheet separator |

---

## 🪝 Custom Hooks

| Hook | File | Description |
|------|------|-------------|
| `useAuthForm` | `hooks/useAuthForm.js` | Form handling for login/register with validation |
| `useContentUpload` | `hooks/useContentUpload.js` | Upload management with SSE progress tracking |
| `useInfiniteContent` | `hooks/useInfiniteContent.js` | Infinite scroll with TanStack Query |
| `useLocalStorage` | `hooks/useLocalStorage.js` | Persisted state with localStorage |
| `useImmersiveNavToggle` | `hooks/useImmersiveNavToggle.js` | Show/hide navbar on scroll |
| `useThemeTokens` | `hooks/useThemeTokens.js` | Easy access to theme values |

### Usage Example

```jsx
import { useInfiniteContent } from '../hooks/useInfiniteContent';

function Feed() {
  const {
    items,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useInfiniteContent({
    queryKey: ['feed'],
    queryFn: (page) => socialAPI.getFeed(page),
  });

  return (
    // Render items with infinite scroll
  );
}
```

---

## 🎭 Context Providers

### AuthContext

Provides authentication state and methods:

```jsx
import { useAuth } from '../context/AuthContext';

const { user, isAuthenticated, loading, login, register, logout, updateUser } = useAuth();
```

| Property | Type | Description |
|----------|------|-------------|
| `user` | `object \| null` | Current user object |
| `isAuthenticated` | `boolean` | Authentication status |
| `loading` | `boolean` | Initial auth check loading |
| `login(credentials)` | `function` | Login method |
| `register(data)` | `function` | Registration method |
| `logout()` | `function` | Logout method |
| `updateUser(user)` | `function` | Update user state |

### NotificationContext

Provides toast notification system:

```jsx
import { useNotifications } from '../context/NotificationContext';

const { showSuccess, showError, showWarning, showInfo, processUpdate } = useNotifications();

// Usage
showSuccess('Post created successfully!');
showError('Failed to upload image');
```

### ThemeContext

Provides theme mode toggle:

```jsx
import { useThemeContext } from '../context/ThemeContext';

const { mode, toggleDarkMode } = useThemeContext();
```

---

## 🎨 Theming

### Color Palette

The theme uses a modern AI + Social Media color palette:

| Color | Hex | Usage |
|-------|-----|-------|
| **Primary** | `#8B5CF6` (Deep Purple) | AI/Intelligence features |
| **Secondary** | `#EC4899` (Vibrant Pink) | Social/Energy elements |
| **Info** | `#3B82F6` (Electric Blue) | Tech/Trust indicators |
| **Success** | `#10B981` (Emerald) | Verified/Positive states |
| **Warning** | `#F59E0B` (Amber) | Pending/Caution states |
| **Error** | `#F43F5E` (Rose) | Critical/Error states |

### Using Theme Tokens

Always use theme tokens instead of hardcoded values:

```jsx
// ✅ Correct - Uses theme tokens
<Box sx={{
  color: 'text.primary',
  bgcolor: 'background.paper',
  borderRadius: 2,           // theme.shape.borderRadius * 2
  p: 2,                      // theme.spacing(2)
  border: 1,                 // 1px
  borderColor: 'divider',
}}>

// ❌ Wrong - Hardcoded values break dark mode
<Box sx={{
  color: '#ffffff',
  backgroundColor: '#000000',
}}>
```

### Responsive Styling

```jsx
<Box sx={{
  width: { xs: '100%', sm: '50%', md: '33%' },
  p: { xs: 2, md: 3 },
  display: { xs: 'block', lg: 'flex' },
}}>
```

---

## 📱 PWA Support

D.E.M.N is a fully-featured Progressive Web App:

- ✅ **Installable** - Add to home screen on mobile/desktop
- ✅ **Offline Support** - Cached assets for offline access
- ✅ **Auto Updates** - Service worker updates automatically
- ✅ **App Shortcuts** - Quick actions (New Post, Feed, Explore)
- ✅ **Native Feel** - Standalone display mode

### Manifest Configuration

The PWA manifest (`vite.config.js`) includes:
- App icons (72x72 to 512x512, including maskable)
- App shortcuts for quick actions
- Offline caching with Workbox

---

## 🧪 Development Guidelines

### Code Style

1. **Use MUI components** instead of raw HTML:
   - `<Box>` instead of `<div>`
   - `<Typography>` instead of `<h1>`, `<p>`, `<span>`
   - `<Button>` instead of `<button>`
   - `<TextField>` instead of `<input>`

2. **Never create CSS files** - Use `sx` prop or `styled()`:
   ```jsx
   import { styled } from '@mui/material/styles';

   const StyledCard = styled(Card)(({ theme }) => ({
     padding: theme.spacing(2),
     '&:hover': {
       boxShadow: theme.shadows[4],
     },
   }));
   ```

3. **Always use theme tokens** for colors, spacing, and sizing

4. **Run linter** before committing:
   ```bash
   npm run lint
   ```

### File Naming

- Components: `PascalCase.jsx` (e.g., `PostCard.jsx`)
- Hooks: `camelCase.js` with `use` prefix (e.g., `useAuthForm.js`)
- Utilities: `camelCase.js` (e.g., `dateUtils.js`)

---

## 🚀 Deployment

### Vercel (Recommended)

The project includes `vercel.json` pre-configured:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Manual Build

```bash
# Build production bundle
npm run build

# Preview locally
npm run preview

# Serve with any static server
npx serve -s dist -l 3000
```

### Environment Setup

Ensure production environment has:
- `VITE_BACKEND_URL` - Backend API URL
- `VITE_API_URL` - Full API path (optional, derived from BACKEND_URL)

---

## 🌐 Browser Support

| Browser | Support |
|---------|---------|
| Chrome/Edge | Latest |
| Firefox | Latest |
| Safari | Latest |
| iOS Safari | Latest |
| Chrome Mobile | Latest |

---

## 📄 License

Private project - All rights reserved.

---

## 🤝 Contributing

This is a private project. For questions or issues, contact the development team.

---

**Built with ❤️ using Vite + React + MUI**
