import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, Link } from "react-router-dom";
import { useForm } from 'react-hook-form';
import { fetchAuth, selectIsAuth } from "../../redux/slices/auth";

export const Login = () => {
  const isAuth = useSelector(selectIsAuth);
  const dispatch = useDispatch();
  const [serverError, setServerError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm({
    defaultValues: { email: '', password: '' },
    mode: 'onChange',
  });

  const onSubmit = async (values) => {
    setServerError('');
    setIsLoading(true);
    const data = await dispatch(fetchAuth(values));
    setIsLoading(false);

    if (!data.payload) {
      return setServerError('Невірна пошта або пароль');
    }
    if ('token' in data.payload) {
      window.localStorage.setItem('token', data.payload.token);
    }
  };

  if (isAuth) return <Navigate to='/' />;

  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="auth-logo">CAR <span>MARKETPLACE</span></div>

        <h2 className="auth-title">Вхід в акаунт</h2>
        <p className="auth-subtitle">Вітаємо знову! Введіть свої дані</p>

        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">

          <div className="input-wrapper">
            <span className="input-label">Електронна пошта</span>
            <input
              type="email"
              placeholder="example@mail.com"
              className={`auth-input ${errors.email ? 'auth-input-error' : ''}`}
              {...register('email', {
                required: "Вкажіть електронну пошту",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Невірний формат пошти"
                }
              })}
            />
            {errors.email && (
              <span className="auth-error">⚠ {errors.email.message}</span>
            )}
          </div>

          <div className="input-wrapper">
            <span className="input-label">Пароль</span>
            <input
              type="password"
              placeholder="••••••••"
              className={`auth-input ${errors.password ? 'auth-input-error' : ''}`}
              {...register('password', {
                required: "Вкажіть пароль",
                minLength: { value: 5, message: "Мінімум 5 символів" }
              })}
            />
            {errors.password && (
              <span className="auth-error">⚠ {errors.password.message}</span>
            )}
          </div>

          {serverError && (
            <div className="auth-server-error">⚠️ {serverError}</div>
          )}

          <button
            type="submit"
            className="auth-btn"
            disabled={!isValid || isLoading}
          >
            {isLoading ? 'Входимо...' : 'Увійти'}
          </button>

        </form>

        <p className="auth-footer-text">
          Немає акаунту?
          <Link to="/register" className="auth-link">Зареєструватися</Link>
        </p>

      </div>
    </div>
  );
};