# D.E.M.N - AI-Powered Social Media Platform

> **"Share Your Truth. We'll Handle the Facts."**

**D.E.M.N** (Digital Empowerment for Misinformation Neutralization) is an AI-powered social media application designed to **combat misinformation, fake narratives, fake news, and harmful adult content** in real-time. Built with **Vite 6**, **React 19**, and **Material-UI v7**, it leverages advanced AI models to verify content, flag disinformation, and empower users with transparent fact-check reports.

---

## � Demo

> **AI powered social media platform that protects users from Misinformation, Fake News, and Fake Narratives.**

[![Watch Demo](https://img.shields.io/badge/▶_Watch_Demo-0078D4?style=for-the-badge&logo=microsoftonedrive&logoColor=white)](https://1drv.ms/v/c/d4f32caef28c1a97/IQDgfcOR8HepTbhV9_muifqhAdeYDGL8rE8HB8TimQ4gUOo?e=wzbZey)

---

## �🎯 Mission

In an era of rampant misinformation, D.E.M.N provides a social media experience where:

- **AI Fact-Checking** analyzes every post and reel for false claims
- **Content Moderation** prevents the spread of harmful/adult content
- **Transparent Verification** gives users detailed reports on content credibility
- **User Analytics** track misinformation patterns and engagement
- **Real-time Alerts** notify users about disputed or verified content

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

| Category         | Technology                                              | Version   |
| ---------------- | ------------------------------------------------------- | --------- |
| **Build Tool**   | [Vite](https://vitejs.dev/)                             | 6.0.7     |
| **Framework**    | [React](https://react.dev/)                             | 19.2.0    |
| **UI Library**   | [Material-UI (MUI)](https://mui.com/)                   | 7.3.5     |
| **Charting**     | [@mui/x-charts](https://mui.com/x/react-charts/)        | 8.18.0    |
| **CSS Engine**   | [Emotion](https://emotion.sh/)                          | 11.14.x   |
| **Routing**      | [React Router](https://reactrouter.com/)                | 6.30.1    |
| **Server State** | [TanStack Query](https://tanstack.com/query)            | 5.62.16   |
| **HTTP Client**  | [Axios](https://axios-http.com/)                        | 1.13.2    |
| **Animations**   | [Framer Motion](https://www.framer.com/motion/)         | 12.23.24  |
| **Forms**        | [React Hook Form](https://react-hook-form.com/)         | 7.66.0    |
| **Markdown**     | [React Markdown](https://remarkjs.github.io/react-markdown/) | 10.1.0 |
| **PWA**          | [Vite PWA Plugin](https://vite-pwa-org.netlify.app/)    | 0.21.1    |
| **Linting**      | [Biome](https://biomejs.dev/)                           | 2.3.8     |

---

## ✨ Features

### Core Features

- ✅ **Posts & Reels** - Create, view, and interact with image posts and short-form video content
- ✅ **AI Fact-Checking** - Real-time AI-powered content verification with detailed reports
- ✅ **Misinformation Detection** - Automated flagging of fake news and false narratives
- ✅ **Adult Content Moderation** - AI-based detection and prevention of harmful content
- ✅ **Social Features** - Follow/unfollow users, like, comment, and explore content
- ✅ **User Profiles** - Customizable profiles with profile pictures, bio, and content galleries
- ✅ **Notifications** - Real-time notification system with queuing and mobile-optimized display
- ✅ **User Analytics** - Personal analytics dashboard with engagement and credibility metrics
- ✅ **Platform Statistics** - Public statistics page showing platform-wide fact-check metrics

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

### Content Upload Pipeline (AI Processing)

```mermaid
sequenceDiagram
    participant User
    participant Form as CreateContentForm
    participant Hook as useContentUpload
    participant Backend
    participant AI as AI Models

    User->>Form: Select file + caption
    Form->>Hook: handleSubmit()
    
    Note over Hook: 📦 Stage 1: Client Compression
    Hook->>Hook: compressImage()
    
    Note over Hook,Backend: 📤 Stage 2: Pre-Processing (SSE)
    Hook->>Backend: uploadsAPI.startPreProcess()
    Backend-->>Hook: SSE: {stage, progress}
    
    Note over Hook,Backend: ⬆️ Stage 3: File Upload
    Hook->>Backend: postsAPI.createPost(formData)
    Backend-->>Hook: Upload progress callback
    
    Note over Backend,AI: 🤖 Stage 4: AI Analysis
    Backend->>AI: Analyze content
    AI->>AI: Misinformation Detection
    AI->>AI: Adult Content Check
    AI->>AI: Fact-Check Claims
    AI-->>Backend: Analysis results
    Backend-->>Hook: SSE: Processing complete
    
    Hook-->>User: ✅ Success notification
```

### Fact-Check Verification Pipeline

```mermaid
flowchart LR
    subgraph Input["📥 Content Input"]
        Post["Post/Reel"]
        Caption["Caption Text"]
        Media["Image/Video"]
    end

    subgraph AI["🤖 AI Analysis"]
        ClaimExtract["Claim Extraction"]
        FactVerify["Fact Verification"]
        SourceCheck["Source Validation"]
        AdultFilter["Adult Content Filter"]
    end

    subgraph Results["📊 Results"]
        Verified["✅ Verified"]
        Disputed["⚠️ Disputed"]
        Pending["🔄 Pending"]
        Flagged["🚫 Flagged"]
    end

    subgraph Actions["🎯 User Actions"]
        View["View Report"]
        Approve["Approve/Dispute"]
        Share["Share Verified"]
    end

    Post --> ClaimExtract
    Caption --> ClaimExtract
    Media --> AdultFilter
    
    ClaimExtract --> FactVerify
    FactVerify --> SourceCheck
    AdultFilter --> Flagged
    
    SourceCheck --> Verified
    SourceCheck --> Disputed
    SourceCheck --> Pending
    
    Verified --> Actions
    Disputed --> Actions
```

---

## 🛤️ Route Protection

| Route                     | Type      | Description              |
| ------------------------- | --------- | ------------------------ |
| `/`                       | Public    | Landing page             |
| `/login`                  | Public    | Redirects if authenticated |
| `/register`               | Public    | Redirects if authenticated |
| `/privacy`                | Public    | Privacy policy page      |
| `/stats`                  | Public    | Platform statistics      |
| `/feed`                   | Protected | Following feed           |
| `/explore`                | Protected | Content discovery        |
| `/reels`                  | Protected | Short-form videos        |
| `/create/post`            | Protected | Create new post          |
| `/create/reel`            | Protected | Create new reel          |
| `/profile/:username`      | Protected | User profile             |
| `/analytics`              | Protected | User analytics           |
| `/fact-check/:type/:id`   | Protected | Fact-check dashboard     |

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

| Script            | Description                           |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Start development server with HMR     |
| `npm run build`   | Build for production (outputs to `dist/`) |
| `npm run preview` | Preview production build locally      |
| `npm run start`   | Serve production build with `serve`   |
| `npm run lint`    | Run Biome linter with auto-fix        |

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

| Method                        | Endpoint                         | Description            |
| ----------------------------- | -------------------------------- | ---------------------- |
| `register(data)`              | `POST /auth/register`            | Create new account     |
| `login(data)`                 | `POST /auth/login`               | Authenticate user      |
| `refresh(token)`              | `POST /auth/refresh`             | Refresh access token   |
| `logout(token)`               | `POST /auth/logout`              | Revoke refresh token   |
| `getCurrentUser()`            | `GET /auth/me`                   | Get authenticated user |
| `getPasswordRequirements()`   | `GET /auth/password-requirements` | Get password rules    |

### Users (`usersAPI`)

| Method                              | Endpoint                      | Description           |
| ----------------------------------- | ----------------------------- | --------------------- |
| `getUserProfile(username)`          | `GET /users/:username`        | Get user profile      |
| `getUserPosts(username, page)`      | `GET /users/:username/posts`  | Get user's posts      |
| `getUserReels(username, page)`      | `GET /users/:username/reels`  | Get user's reels      |
| `aiSearchPosts(username, query)`    | `POST /users/:username/ai-search` | AI-powered search |
| `uploadProfilePicture(formData)`    | `POST /users/profile-picture` | Upload avatar         |
| `deleteProfilePicture()`            | `DELETE /users/profile-picture` | Remove avatar       |
| `updateProfile(data)`               | `PUT /users/profile`          | Update profile info   |

### Posts (`postsAPI`)

| Method                        | Endpoint                       | Description              |
| ----------------------------- | ------------------------------ | ------------------------ |
| `createPost(formData)`        | `POST /posts/`                 | Create post with image   |
| `getPosts(page)`              | `GET /posts/?page=`            | List all posts           |
| `getPost(postId)`             | `GET /posts/:id`               | Get single post          |
| `deletePost(postId)`          | `DELETE /posts/:id`            | Delete post              |
| `likePost(postId)`            | `POST /posts/:id/like`         | Like a post              |
| `unlikePost(postId)`          | `POST /posts/:id/unlike`       | Unlike a post            |
| `addComment(postId, text)`    | `POST /posts/:id/comments`     | Add comment              |
| `getComments(postId, page)`   | `GET /posts/:id/comments`      | Get comments             |
| `deleteComment(commentId)`    | `DELETE /posts/comments/:id`   | Delete comment           |
| `getCommentSuggestions(id)`   | `GET /posts/:id/comment-suggestions` | AI comment suggestions |

### Reels (`reelsAPI`)

| Method                        | Endpoint                    | Description         |
| ----------------------------- | --------------------------- | ------------------- |
| `createReel(formData)`        | `POST /reels/`              | Create reel         |
| `getReels(page)`              | `GET /reels/?page=`         | List all reels      |
| `getReel(reelId)`             | `GET /reels/:id`            | Get single reel     |
| `deleteReel(reelId)`          | `DELETE /reels/:id`         | Delete reel         |
| `likeReel(reelId)`            | `POST /reels/:id/like`      | Like a reel         |
| `unlikeReel(reelId)`          | `POST /reels/:id/unlike`    | Unlike a reel       |
| `chat(reelId, message)`       | `POST /reels/:id/chat`      | AI chat about reel  |
| `getChatInsights(reelId)`     | `GET /reels/:id/chat/insights` | Get AI insights  |

### Social (`socialAPI`)

| Method                        | Endpoint                      | Description          |
| ----------------------------- | ----------------------------- | -------------------- |
| `followUser(username)`        | `POST /social/follow/:username` | Follow user        |
| `unfollowUser(username)`      | `POST /social/unfollow/:username` | Unfollow user    |
| `getFollowers(username, page)` | `GET /social/followers/:username` | Get followers    |
| `getFollowing(username, page)` | `GET /social/following/:username` | Get following    |
| `getFeed(page)`               | `GET /social/feed`            | Get following feed   |
| `getExplore(page)`            | `GET /social/explore`         | Get explore content  |

### Fact-Check (`factCheckAPI`)

| Method                           | Endpoint                        | Description      |
| -------------------------------- | ------------------------------- | ---------------- |
| `checkPost(postId)`              | `POST /fact-check/post/:id`     | Start fact-check |
| `checkReel(reelId)`              | `POST /fact-check/reel/:id`     | Start fact-check |
| `getPostFactCheckStatus(postId)` | `GET /fact-check/post/:id/status` | Get status     |
| `getReelFactCheckStatus(reelId)` | `GET /fact-check/reel/:id/status` | Get status     |
| `approvePost(postId, action)`    | `POST /fact-check/post/:id/approve` | User action  |
| `approveReel(reelId, action)`    | `POST /fact-check/reel/:id/approve` | User action  |
| `getMyReports()`                 | `GET /fact-check/my-reports`    | Get user's reports |

### Analytics (`analyticsAPI`)

| Method                          | Endpoint                       | Description          |
| ------------------------------- | ------------------------------ | -------------------- |
| `getUserAnalytics(userId, days)` | `GET /analytics/user/:id`     | User stats           |
| `getUserGrowth(userId, days)`   | `GET /analytics/user/:id/growth` | Growth metrics     |
| `getPlatformStats()`            | `GET /analytics/platform`      | Platform-wide stats  |
| `getTrendingContent(type)`      | `GET /analytics/trending`      | Trending content     |
| `getFactCheckStats(days)`       | `GET /analytics/fact-check-stats` | Fact-check metrics |

### Notifications (`notificationsAPI`)

| Method                              | Endpoint                         | Description       |
| ----------------------------------- | -------------------------------- | ----------------- |
| `getNotifications(page, perPage)`   | `GET /notifications`             | Get notifications |
| `getUnreadCount()`                  | `GET /notifications/unread-count` | Unread count     |
| `markAsRead(id)`                    | `PUT /notifications/:id/read`    | Mark as read      |
| `markAllAsRead()`                   | `PUT /notifications/mark-all-read` | Mark all read   |
| `deleteNotification(id)`            | `DELETE /notifications/:id`      | Delete notification |

---

## 🧩 Component Library

### Core Components

| Component           | Location                        | Description                              |
| ------------------- | ------------------------------- | ---------------------------------------- |
| `PostCard`          | `components/PostCard/`          | Post display with all modals             |
| `Navbar`            | `components/Navbar.jsx`         | Responsive navigation                    |
| `NotificationBell`  | `components/NotificationBell.jsx` | Notification dropdown with badge       |
| `AuthForm`          | `components/AuthForm.jsx`       | Unified login/register form              |
| `CreateContentForm` | `components/CreateContentForm.jsx` | Post/Reel creation with AI preview    |
| `CommentSection`    | `components/CommentSection.jsx` | Threaded comments with AI suggestions    |
| `EditProfileModal`  | `components/EditProfileModal.jsx` | Profile editing dialog                 |
| `AIConsentModal`    | `components/AIConsentModal.jsx` | AI processing consent dialog             |
| `InstallPWA`        | `components/InstallPWA.jsx`     | PWA install banner                       |

### Feedback Components

| Component           | Description                  |
| ------------------- | ---------------------------- |
| `LoadingScreen`     | Full-page loading indicator  |
| `Skeleton`          | Skeleton loading variants    |
| `Spinner`           | Inline loading spinner       |
| `EmptyState`        | Empty content placeholder    |
| `ErrorBoundary`     | Error handling wrapper       |
| `ProcessingTracker` | Upload progress with SSE     |

### Mobile Components

| Component            | Description               |
| -------------------- | ------------------------- |
| `MobileBottomSheet`  | iOS-style bottom sheet    |
| `BottomSheetOption`  | Bottom sheet menu item    |
| `BottomSheetDivider` | Bottom sheet separator    |

---

## 🪝 Custom Hooks

| Hook                     | File                          | Description                          |
| ------------------------ | ----------------------------- | ------------------------------------ |
| `useAuthForm`            | `hooks/useAuthForm.js`        | Form handling with validation        |
| `useContentUpload`       | `hooks/useContentUpload.js`   | Upload with SSE progress tracking    |
| `useInfiniteContent`     | `hooks/useInfiniteContent.js` | Infinite scroll with TanStack Query  |
| `useLocalStorage`        | `hooks/useLocalStorage.js`    | Persisted state with localStorage    |
| `useImmersiveNavToggle`  | `hooks/useImmersiveNavToggle.js` | Show/hide navbar on scroll        |
| `useThemeTokens`         | `hooks/useThemeTokens.js`     | Easy access to theme values          |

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

| Property              | Type               | Description            |
| --------------------- | ------------------ | ---------------------- |
| `user`                | `object \| null`   | Current user object    |
| `isAuthenticated`     | `boolean`          | Authentication status  |
| `loading`             | `boolean`          | Initial auth loading   |
| `login(credentials)`  | `function`         | Login method           |
| `register(data)`      | `function`         | Registration method    |
| `logout()`            | `function`         | Logout method          |
| `updateUser(user)`    | `function`         | Update user state      |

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

| Color         | Hex       | Usage                     |
| ------------- | --------- | ------------------------- |
| **Primary**   | `#8B5CF6` | AI/Intelligence features  |
| **Secondary** | `#EC4899` | Social/Energy elements    |
| **Info**      | `#3B82F6` | Tech/Trust indicators     |
| **Success**   | `#10B981` | Verified/Positive states  |
| **Warning**   | `#F59E0B` | Pending/Caution states    |
| **Error**     | `#F43F5E` | Critical/Error states     |

### Using Theme Tokens

Always use theme tokens instead of hardcoded values:

```jsx
// ✅ Correct - Uses theme tokens
<Box sx={{
  color: 'text.primary',
  bgcolor: 'background.paper',
  borderRadius: 2,
  p: 2,
  border: 1,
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

| Browser       | Support |
| ------------- | ------- |
| Chrome/Edge   | Latest  |
| Firefox       | Latest  |
| Safari        | Latest  |
| iOS Safari    | Latest  |
| Chrome Mobile | Latest  |

---

**Built with ❤️ using Vite + React + MUI**

**Empowering users to combat misinformation, one post at a time.**
