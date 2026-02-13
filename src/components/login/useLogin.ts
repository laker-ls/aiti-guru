import React, { ChangeEvent, useState } from "react";
import { Login } from "../../types/auth";
import { useNavigate, useLocation } from "react-router-dom";

export const useLogin = (login: Login) => {
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state)?.from?.pathname || '/';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    const { success, errorMessage } = await login(username, password, remember);
    if (success) {
      navigate(from);
    } else {
      setErrorMessage(errorMessage);
    }
  };

  const handleChangeUsername = (e: ChangeEvent<HTMLInputElement>) => setUsername(e.target.value);

  const handleClickClearUsername = () => setUsername('');

  const handleChangePassword = (e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value);

  const handleClickDisplayPassword = () => {setIsShowPassword(prev => !prev)};

  const handleChangeRemember = (e: ChangeEvent<HTMLInputElement>) => setRemember(e.target.checked);

  return {
    username,
    password,
    remember,
    errorMessage,
    handleSubmit,
    handleChangeUsername,
    handleClickClearUsername,
    handleChangePassword,
    handleClickDisplayPassword,
    handleChangeRemember,
    isShowPassword,
  };
}
