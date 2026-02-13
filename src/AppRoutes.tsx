import React from 'react';
import { BrowserRouter, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import Products from './pages/Products';
import { RequireAuth } from "./components/RequireAuth";
import { useAuth } from "./hooks/useAuth";
import { Login } from "./pages/Login";
import { Logout } from "./pages/Logout";

export const AppRoutes: React.FC = () => {
  const { isAuthenticated, isAuthLoading, login, logout } = useAuth();

  if (isAuthLoading) {
    return null;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login"
          element={
            isAuthenticated ? <Navigate to="/" replace/> : <Login isAuthenticated={isAuthenticated} login={login}/>
          }
        />
        <Route element={<RequireAuth isAuthenticated={isAuthenticated}><Outlet/></RequireAuth>}>
          <Route path="/" element={<Products/>}/>
          <Route path="/logout" element={<Logout logout={logout}/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
};

export default AppRoutes;
