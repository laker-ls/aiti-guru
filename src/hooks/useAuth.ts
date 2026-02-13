import { useEffect, useState } from 'react';
import { DUMMY_AUTH_LOGIN, DUMMY_DEFAULT_ERROR_MESSAGE } from '../consts/dummyjson';
import { Login } from "../types/auth";

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(true);

  useEffect(() => {
    const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
    if (token && !isAuthenticated) {
      setIsAuthenticated(true);
    }
    setIsAuthLoading(false);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const login: Login = async (username, password, remember) => {
    try {
      const res = await fetch(DUMMY_AUTH_LOGIN, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();

      if (!res.ok || !data?.accessToken) {
        return { success: false, errorMessage: data?.message || DUMMY_DEFAULT_ERROR_MESSAGE, token: '' };
      }

      if (remember) {
        localStorage.setItem('authToken', data.accessToken);
      } else {
        sessionStorage.setItem('authToken', data.accessToken);
      }
      setIsAuthenticated(true);
      return { success: true, errorMessage: '', token: data.accessToken };
    } catch (err: any) {
      return { success: false, errorMessage: err?.message || DUMMY_DEFAULT_ERROR_MESSAGE, token: '' };
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    sessionStorage.removeItem('authToken');
    setIsAuthenticated(false);
  };

  return { isAuthenticated, isAuthLoading, login, logout };
};
