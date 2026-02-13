import { LoginProps } from "../../types/auth";
import React from "react";
import { useLogin } from "./useLogin";

export const LoginForm: React.FC<LoginProps> = ({ isAuthenticated, login }) => {

  const {
    username,
    password,
    remember,
    errorMessage,
    handleSubmit,
    handleChangeUsername,
    handleClickClearUsername,
    handleChangePassword,
    handleChangeRemember,
    handleClickDisplayPassword,
    isShowPassword,
  } = useLogin(login);

  return isAuthenticated ? (
    <p>You are already logged in.</p>
  ) : (
    <div className="auth-card">
      <div className="auth-card__outline">
        <div className="auth-card__header">
          <div className="auth-card__header__logo">
            <img src="/images/logo.svg" alt="aiti logo"/>
          </div>
          <div className="auth-card__header__text">
            <h3 className="auth-card__header__text__title">Добро пожаловать!</h3>
            <div className="auth-card__header__text__subtitle">Пожалуйста, авторизируйтесь</div>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="auth-card__body">
          <div className="auth-card__body__field">
            <label className="auth-card__body__field__label" htmlFor="login">Логин</label>
            <div className="auth-card__body__field__container">
              <input className="auth-card__body__field__container__input" type="text" id="login" name="login"
                     value={username} onChange={handleChangeUsername} required/>
              <img className="auth-card__body__field__container__user-icon" src="/images/icons/user-icon.svg"
                   alt="user-icon"/>
              <img className="auth-card__body__field__container__close-btn" src="/images/icons/close-icon.svg"
                   alt="close-icon"
                   onClick={handleClickClearUsername}/>
            </div>
          </div>
          <div className="auth-card__body__field">
            <label className="auth-card__body__field__label" htmlFor="password">Пароль</label>
            <div className="auth-card__body__field__container">
              <input className="auth-card__body__field__container__input" type={isShowPassword ? 'text' : 'password'}
                     id="password" name="password" value={password} onChange={handleChangePassword} required/>
              <img className="auth-card__body__field__container__lock-icon" src="/images/icons/lock-icon.svg"
                   alt="lock-icon"/>
              {!isShowPassword ? (
                <img className="auth-card__body__field__container__eye-btn" src="/images/icons/eye-off-icon.svg"
                     alt="show-password" role="button" tabIndex={0} onClick={handleClickDisplayPassword}/>
              ) : (
                <img className="auth-card__body__field__container__eye-btn" src="/images/icons/eye-on-icon.svg"
                     alt="hide-password" role="button" tabIndex={0} onClick={handleClickDisplayPassword}/>
              )}
            </div>
          </div>
          <div className="auth-card__body__checkbox">
            <label className="auth-card__body__checkbox__label">
              <input
                className="auth-card__body__checkbox__input"
                type="checkbox"
                checked={remember}
                onChange={handleChangeRemember}
                aria-checked={remember}
              />
              <span className="auth-card__body__checkbox__text">Запомнить данные</span>
            </label>
          </div>
          {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
          <button className="auth-card__body__submit-btn" type="submit">Войти</button>
          <div className="auth-card__body__separator-text">или</div>
        </form>
        <div className="auth-card__footer">
          <div className="auth-card__footer__register-link">
            Нет аккаунта? <a href="/login">Создать</a>
          </div>
        </div>
      </div>
    </div>
  );
}
