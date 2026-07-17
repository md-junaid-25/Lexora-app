import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { loginRequest, registerRequest, fetchProfile, updateProfileRequest } from '../api/auth.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // On first load, if a token is saved, try to restore the session.
  useEffect(() => {
    const token = localStorage.getItem('lexora_token');
    if (!token) {
      setIsLoading(false);
      return;
    }

    fetchProfile()
      .then(setUser)
      .catch(() => localStorage.removeItem('lexora_token'))
      .finally(() => setIsLoading(false));
  }, []);

  const login = useCallback(async (credentials) => {
    const { token, user } = await loginRequest(credentials);
    localStorage.setItem('lexora_token', token);
    setUser(user);
  }, []);

  const register = useCallback(async (details) => {
    const { token, user } = await registerRequest(details);
    localStorage.setItem('lexora_token', token);
    setUser(user);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('lexora_token');
    setUser(null);
  }, []);

  const updateProfile = useCallback(async (updates) => {
    const updated = await updateProfileRequest(updates);
    setUser(updated);
    return updated;
  }, []);

  const value = { user, isLoading, login, register, logout, updateProfile };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
