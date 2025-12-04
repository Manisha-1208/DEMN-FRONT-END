/**
 * ═══════════════════════════════════════════════════════════
 * WORKFLOWS IN THIS FILE:
 *
 *  1. AUTH FLOW: Step 1/4 → login() - Send credentials, store tokens, set user state
 *  2. AUTH FLOW: Step 2/4 → register() - Create account, store tokens, set user state
 *  3. AUTH FLOW: Step 3/4 → fetchCurrentUser() - Validate token, fetch user data
 *  4. AUTH FLOW: Step 4/4 → logout() - Revoke refresh token, clear local storage
 *  5. STATE FLOW → Context provider manages auth state (user, token, loading)
 * ═══════════════════════════════════════════════════════════
 */

import { createContext, useState, useContext, useEffect, useCallback, useMemo } from 'react';
import { authAPI } from '../services/api';
import useLocalStorage from '../hooks/useLocalStorage';

const AuthContext = createContext();

/* eslint-disable-next-line react-refresh/only-export-components */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken, removeToken] = useLocalStorage('token', null);
  const [refreshToken, setRefreshToken, removeRefreshToken] = useLocalStorage('refresh_token', null);
  // Initialize loading based on token presence
  const [loading, setLoading] = useState(!!token);

  // ─── AUTH FLOW: Step 4/4 ─── Revoke refresh token on server, clear local storage, reset user state
  const logout = useCallback(async () => {
    if (refreshToken) {
      try {
        await authAPI.logout(refreshToken);
      } catch (error) {
        console.error('Logout error:', error);
      }
    }
    removeToken();
    removeRefreshToken();
    setUser(null);
  }, [refreshToken, removeToken, removeRefreshToken]);

  // ─── AUTH FLOW: Step 3/4 ─── Validate token by fetching current user, clear tokens on failure
  const fetchCurrentUser = useCallback(async () => {
    try {
      const response = await authAPI.getCurrentUser();
      setUser(response.data.user);
    } catch (error) {
      console.error('Failed to fetch current user:', error);
      removeToken();
      removeRefreshToken();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [removeToken, removeRefreshToken]);

  useEffect(() => {
    if (token) {
      fetchCurrentUser();
    } else {
      setLoading(false);
    }
  }, [token, fetchCurrentUser]);

  // ─── AUTH FLOW: Step 1/4 ─── Send credentials to API, store access/refresh tokens, set user state
  const login = useCallback(async (credentials) => {
    try {
      const response = await authAPI.login(credentials);
      const { access_token, refresh_token, user } = response.data;
      setToken(access_token);
      if (refresh_token) {
        setRefreshToken(refresh_token);
      }
      setUser(user);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Login failed',
      };
    }
  }, [setToken, setRefreshToken]);

  // ─── AUTH FLOW: Step 2/4 ─── Create new account, store tokens, set user state
  const register = useCallback(async (data) => {
    try {
      const response = await authAPI.register(data);
      const { access_token, refresh_token, user } = response.data;
      setToken(access_token);
      if (refresh_token) {
        setRefreshToken(refresh_token);
      }
      setUser(user);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Registration failed',
      };
    }
  }, [setToken, setRefreshToken]);

  const updateUser = useCallback((nextUser) => {
    setUser((prevUser) => (typeof nextUser === 'function' ? nextUser(prevUser) : nextUser));
  }, []);

  const value = useMemo(() => ({
    user,
    token,
    loading,
    login,
    register,
    logout,
    updateUser,
    isAuthenticated: !!user,
  }), [user, token, loading, login, register, logout, updateUser]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};