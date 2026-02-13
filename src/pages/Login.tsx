import React from 'react';
import { LoginProps } from "../types/auth";
import { LoginForm } from "../components/login/LoginForm";

export const Login: React.FC<LoginProps> = ({ isAuthenticated, login }) => {
  return (
    <div className="login-container">
      <LoginForm isAuthenticated={isAuthenticated} login={login} />
    </div>
  );
};
