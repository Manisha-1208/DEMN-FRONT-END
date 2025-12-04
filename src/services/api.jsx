/**
 * ═══════════════════════════════════════════════════════════
 * WORKFLOWS IN THIS FILE:
 *
 *  1. API FLOW: Step 1/3 → Request Interceptor - Add JWT token to Authorization header
 *  2. API FLOW: Step 2/3 → Response Interceptor - Handle errors, trigger token refresh
 *  3. TOKEN REFRESH FLOW: Step 1/3 → Detect 401/422 errors, queue failed requests
 *  4. TOKEN REFRESH FLOW: Step 2/3 → Call refresh endpoint, get new access token
 *  5. TOKEN REFRESH FLOW: Step 3/3 → Retry queued requests with new token, redirect on failure
 * ═══════════════════════════════════════════════════════════
 */

import axios from 'axios';

export const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || (import.meta.env.DEV ? '' : '');
export const API_URL = import.meta.env.VITE_API_URL || `${BACKEND_URL}/api`;

// ─── API FLOW: Axios Instance ─── Create axios instance with base URL and default headers
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ─── TOKEN REFRESH FLOW: State Management ─── Track refresh in progress, queue failed requests
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// ─── API FLOW: Step 1/3 ─── Request interceptor: Add JWT token from localStorage to Authorization header
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ─── API FLOW: Step 2/3 ─── Response interceptor: Handle errors, trigger token refresh on 401/422
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // ─── TOKEN REFRESH FLOW: Step 1/3 ─── Detect expired/invalid token (401/422), queue request if refresh in progress
    if (
      (error.response?.status === 401 || error.response?.status === 422) &&
      !originalRequest._retry &&
      !originalRequest.url?.includes('/auth/refresh') &&
      !originalRequest.url?.includes('/auth/login') &&
      !originalRequest.url?.includes('/auth/register')
    ) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return api(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = localStorage.getItem('refresh_token');

      if (!refreshToken) {
        processQueue(new Error('No refresh token'), null);
        isRefreshing = false;
        localStorage.removeItem('token');
        localStorage.removeItem('refresh_token');
        if (!window.location.pathname.includes('/login')) {
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }

      try {
        // ─── TOKEN REFRESH FLOW: Step 2/3 ─── Call refresh endpoint, store new access token
        const response = await axios.post(
          `${API_URL}/auth/refresh`,
          { refresh_token: refreshToken },
          {
            headers: { 'Content-Type': 'application/json' },
          }
        );

        const { access_token } = response.data;
        localStorage.setItem('token', access_token);

        originalRequest.headers.Authorization = `Bearer ${access_token}`;

        // ─── TOKEN REFRESH FLOW: Step 3/3 ─── Process queued requests, retry original request
        processQueue(null, access_token);
        isRefreshing = false;

        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        isRefreshing = false;
        localStorage.removeItem('token');
        localStorage.removeItem('refresh_token');
        if (!window.location.pathname.includes('/login')) {
          window.location.href = '/login';
        }
        return Promise.reject(refreshError);
      }
    }

    if (error.response) {
      console.error('API Error:', error.response.status, error.response.data);
    }

    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  refresh: (refreshToken) => api.post('/auth/refresh', { refresh_token: refreshToken }),
  logout: (refreshToken) => api.post('/auth/logout', { refresh_token: refreshToken }),
  getCurrentUser: () => api.get('/auth/me'),
  getPasswordRequirements: () => api.get('/auth/password-requirements'),
  // Note: Profile updates moved to usersAPI.updateProfile
  // Use: usersAPI.updateProfile({ full_name, bio })
};

// Users API
export const usersAPI = {
  getUserProfile: (username) => api.get(`/users/${username}`),
  getUserPosts: (username, page = 1, perPage = 12) =>
    api.get(`/users/${username}/posts`, { params: { page, per_page: perPage } }),
  getUserReels: (username, page = 1, perPage = 12) =>
    api.get(`/users/${username}/reels`, { params: { page, per_page: perPage } }),
  // TODO: Not currently used, but will be implemented for user search/discovery features
  // Backend endpoint exists and is ready to use
  searchUsers: (query) => api.get('/users/search', { params: { q: query } }),
  aiSearchPosts: (username, query) => api.post(`/users/${username}/ai-search`, { query }),
  uploadProfilePicture: (formData) => {
    return api.post('/users/profile-picture', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  deleteProfilePicture: () => api.delete('/users/profile-picture'),
  updateProfile: (data) => api.put('/users/profile', data),
};

// Posts API
export const postsAPI = {
  createPost: (formData, onProgress) => {
    return api.post('/posts/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          try {
            onProgress({ stage: 'upload', progress: percentCompleted });
          } catch (e) {
            // ignore errors from caller callback
          }
        }
      }
    });
  },
  getPosts: (page = 1) => api.get(`/posts/?page=${page}`),
  getPost: (postId) => api.get(`/posts/${postId}`),
  deletePost: (postId) => api.delete(`/posts/${postId}`),
  likePost: (postId) => api.post(`/posts/${postId}/like`),
  unlikePost: (postId) => api.post(`/posts/${postId}/unlike`),
  addComment: (postId, text) => api.post(`/posts/${postId}/comments`, { text }),
  getComments: (postId, page = 1, perPage = 20) =>
    api.get(`/posts/${postId}/comments`, { params: { page, per_page: perPage } }),
  deleteComment: (commentId) => api.delete(`/posts/comments/${commentId}`),
  getCommentSuggestions: (postId) => api.get(`/posts/${postId}/comment-suggestions`),
};

// Reels API
export const reelsAPI = {
  createReel: (formData, onProgress) => {
    return api.post('/reels/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          try {
            onProgress({ stage: 'upload', progress: percentCompleted });
          } catch (e) {
            // ignore errors from caller callback
          }
        }
      }
    });
  },
  getReels: (page = 1) => api.get(`/reels/?page=${page}`),
  getReel: (reelId) => api.get(`/reels/${reelId}`),
  deleteReel: (reelId) => api.delete(`/reels/${reelId}`),
  likeReel: (reelId) => api.post(`/reels/${reelId}/like`),
  unlikeReel: (reelId) => api.post(`/reels/${reelId}/unlike`),
  addComment: (reelId, text) => api.post(`/reels/${reelId}/comments`, { text }),
  getComments: (reelId, page = 1, perPage = 20) =>
    api.get(`/reels/${reelId}/comments`, { params: { page, per_page: perPage } }),
  deleteComment: (commentId) => api.delete(`/reels/comments/${commentId}`),
  getCommentSuggestions: (reelId) => api.get(`/reels/${reelId}/comment-suggestions`),
  // AI Chat endpoints
  chat: (reelId, message, history = []) =>
    api.post(`/reels/${reelId}/chat`, { message, history }),
  getChatInsights: (reelId) => api.get(`/reels/${reelId}/chat/insights`),
};

// Social API
export const socialAPI = {
  followUser: (username) => api.post(`/social/follow/${username}`),
  unfollowUser: (username) => api.post(`/social/unfollow/${username}`),
  getFollowers: (username, page = 1) => api.get(`/social/followers/${username}?page=${page}`),
  getFollowing: (username, page = 1) => api.get(`/social/following/${username}?page=${page}`),
  getFeed: (page = 1) => api.get(`/social/feed?page=${page}`),
  getExplore: (page = 1) => api.get(`/social/explore?page=${page}`),
};

// Fact-Check API
export const factCheckAPI = {
  checkPost: (postId) => api.post(`/fact-check/post/${postId}`),
  checkReel: (reelId) => api.post(`/fact-check/reel/${reelId}`),
  getPostFactCheckStatus: (postId) => api.get(`/fact-check/post/${postId}/status`),
  getReelFactCheckStatus: (reelId) => api.get(`/fact-check/reel/${reelId}/status`),
  approvePost: (postId, action) => api.post(`/fact-check/post/${postId}/approve`, { action }),
  approveReel: (reelId, action) => api.post(`/fact-check/reel/${reelId}/approve`, { action }),
  getMyReports: () => api.get(`/fact-check/my-reports`),
};

// Analytics API
export const analyticsAPI = {
  getUserAnalytics: (userId, days = 30) => api.get(`/analytics/user/${userId}?days=${days}`),
  getUserGrowth: (userId, days = 30) => api.get(`/analytics/user/${userId}/growth?days=${days}`),
  getPlatformStats: () => api.get(`/analytics/platform`),
  getTrendingContent: (type = 'all', limit = 10) => api.get(`/analytics/trending?type=${type}&limit=${limit}`),
  getFactCheckStats: (days = 30) => api.get(`/analytics/fact-check-stats?days=${days}`),
};

// Uploads API (Pre-processing)
export const uploadsAPI = {
  startPreProcess: (formData) => {
    return api.post('/uploads/pre-process', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  getPreProcessStatus: (taskId) => api.get(`/uploads/pre-process/status/${taskId}`),
};

// Notifications API
export const notificationsAPI = {
  getNotifications: (page = 1, perPage = 20, unreadOnly = false) =>
    api.get(`/notifications?page=${page}&per_page=${perPage}&unread_only=${unreadOnly}`),
  getUnreadCount: () => api.get('/notifications/unread-count'),
  markAsRead: (notificationId) => api.put(`/notifications/${notificationId}/read`),
  markAllAsRead: () => api.put('/notifications/mark-all-read'),
  deleteNotification: (notificationId) => api.delete(`/notifications/${notificationId}`),
};

export default api;