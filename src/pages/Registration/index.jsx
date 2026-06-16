import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { selectIsAuth, fetchRegister } from "../../redux/slices/auth";

export const Registration = () => {
  const isAuth = useSelector(selectIsAuth);
  const dispatch = useDispatch();
  const [serverError, setServerError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid }
  } = useForm({
    defaultValues: { fullName: '', email: '', password: '', confirmPassword: '' },
    mode: 'onChange',
  });

  const password = watch('password');

  const onSubmit = async (values) => {
    setServerError('');
    setIsLoading(true);
    const data = await dispatch(fetchRegister({
      fullName: values.fullName,
      email: values.email,
      password: values.password,
    }));
    setIsLoading(false);

    if (!data.payload) {
      return setServerError('Не вдалося створити акаунт. Можливо, ця пошта вже використовується');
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

        <h2 className="auth-title">Створення акаунту</h2>
        <p className="auth-subtitle">Приєднуйтесь до нашої спільноти</p>

        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">

          <div className="input-wrapper">
            <span className="input-label">Повне ім'я</span>
            <input
              placeholder="Іван Петренко"
              className={`auth-input ${errors.fullName ? 'auth-input-error' : ''}`}
              {...register('fullName', {
                required: "Вкажіть своє ім'я",
                minLength: { value: 2, message: "Мінімум 2 символи" },
                maxLength: { value: 50, message: "Максимум 50 символів" },
              })}
            />
            {errors.fullName && (
              <span className="auth-error">⚠ {errors.fullName.message}</span>
            )}
          </div>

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
                minLength: { value: 5, message: "Мінімум 5 символів" },
              })}
            />
            {errors.password && (
              <span className="auth-error">⚠ {errors.password.message}</span>
            )}
          </div>

          <div className="input-wrapper">
            <span className="input-label">Підтвердження пароля</span>
            <input
              type="password"
              placeholder="••••••••"
              className={`auth-input ${errors.confirmPassword ? 'auth-input-error' : ''}`}
              {...register('confirmPassword', {
                required: "Підтвердіть пароль",
                validate: val => val === password || "Паролі не співпадають"
              })}
            />
            {errors.confirmPassword && (
              <span className="auth-error">⚠ {errors.confirmPassword.message}</span>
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
            {isLoading ? 'Створюємо акаунт...' : 'Зареєструватися'}
          </button>

        </form>

        <p className="auth-footer-text">
          Вже маєте акаунт?
          <Link to="/login" className="auth-link">Увійти</Link>
        </p>

      </div>
    </div>
  );
};