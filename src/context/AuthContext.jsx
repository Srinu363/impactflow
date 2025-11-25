import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';
import api from '../utils/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(() => localStorage.getItem('token'));

  // logout is used by fetchUser, so declare it first
  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    // remove auth header from api client
    if (api?.defaults?.headers?.common) {
      delete api.defaults.headers.common.Authorization;
    }
  }, []);

  // fetch current user when token exists
  const fetchUser = useCallback(async () => {
    try {
      const res = await api.get('/auth/me');
      setUser(res.data);
    } catch (err) {
      // token may be invalid/expired — log out
      console.error('Failed to fetch user:', err);
      logout();
    } finally {
      setLoading(false);
    }
  }, [logout]);

  // keep API header in sync and load user when token changes
  useEffect(() => {
    if (token) {
      // set default Authorization header for api (assumes axios-like client)
      if (api?.defaults?.headers) {
        api.defaults.headers.common = api.defaults.headers.common || {};
        api.defaults.headers.common.Authorization = `Bearer ${token}`;
      }
      fetchUser();
    } else {
      // no token -> ensure header removed and mark not-loading
      if (api?.defaults?.headers?.common) {
        delete api.defaults.headers.common.Authorization;
      }
      setLoading(false);
    }
  }, [token, fetchUser]);

  const login = useCallback(async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      const receivedToken = res?.data?.token;
      if (receivedToken) {
        setToken(receivedToken);
        localStorage.setItem('token', receivedToken);
        // set header immediately so subsequent requests use it
        if (api?.defaults?.headers) {
          api.defaults.headers.common = api.defaults.headers.common || {};
          api.defaults.headers.common.Authorization = `Bearer ${receivedToken}`;
        }
      }
      if (res?.data?.user) setUser(res.data.user);
      return res.data;
    } catch (err) {
      // rethrow so callers can handle/display errors
      throw err;
    }
  }, []);

  const signup = useCallback(async (data) => {
    try {
      const res = await api.post('/auth/signup', data);
      const receivedToken = res?.data?.token;
      if (receivedToken) {
        setToken(receivedToken);
        localStorage.setItem('token', receivedToken);
        if (api?.defaults?.headers) {
          api.defaults.headers.common = api.defaults.headers.common || {};
          api.defaults.headers.common.Authorization = `Bearer ${receivedToken}`;
        }
      }
      if (res?.data?.user) setUser(res.data.user);
      return res.data;
    } catch (err) {
      throw err;
    }
  }, []);

  const updateProfile = useCallback(async (updates) => {
    try {
      const res = await api.put('/user/profile', updates);
      setUser(res.data);
      return res.data;
    } catch (err) {
      throw err;
    }
  }, []);

  const value = {
    user,
    loading,
    token,
    login,
    signup,
    logout,
    updateProfile,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
