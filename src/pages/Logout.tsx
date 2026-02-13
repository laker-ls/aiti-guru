import React, { useEffect } from "react";
import { LogoutProps } from "../types/auth";
import { useNavigate } from "react-router-dom";

export const Logout: React.FC<LogoutProps> = ({ logout }) => {
  const navigate = useNavigate();

  useEffect(() => {
    logout();
    navigate('/')
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
}
