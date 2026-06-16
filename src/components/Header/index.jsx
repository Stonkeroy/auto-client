// src/components/Header/index.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout, selectIsAuth, selectIsAdmin } from '../../redux/slices/auth';
import { useTheme } from '../../context/ThemeContext';
import { ConfirmModal } from '../ConfirmModal';

export const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const isAuth   = useSelector(selectIsAuth);
  const isAdmin  = useSelector(selectIsAdmin);
  const userData = useSelector(s => s.auth.data);
  const { theme, toggleTheme } = useTheme();

  const [hidden, setHidden]         = useState(false);
  const [lastScrollY, setLastY]     = useState(0);
  const [menuOpen, setMenuOpen]     = useState(false);
  const [showLogout, setShowLogout] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 50)               setHidden(false);
      else if (y > lastScrollY) setHidden(true);
      else                      setHidden(false);
      setLastY(y);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [lastScrollY]);

  useEffect(() => { setMenuOpen(false); }, [location]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleLogoutConfirm = () => {
    dispatch(logout());
    window.localStorage.removeItem('token');
    setShowLogout(false);
    navigate('/');
  };

  return (
    <>
      <header className={`header${hidden ? ' header-hidden' : ''}`}>
        <div className="header-inner">

          {/* ЛОГОТИП */}
          <Link to="/" className="header-logo">
            MVP <span>CARS</span>
          </Link>

          {/* ДЕСКТОП навігація */}
          <nav className="header-nav header-nav--desktop">
            {isAuth ? (
              <>
                <Link to="/add-post" className="h-btn h-btn-accent">+ Продати авто</Link>
                <Link to="/profile" className="h-btn h-btn-profile">
                  👤 {userData?.fullName?.split(' ')[0] || 'Кабінет'}
                </Link>
                {isAdmin && (
                  <Link to="/admin" className="h-btn h-btn-admin">🛡️ Адмін</Link>
                )}
                <div className="h-divider" />
                <button onClick={() => setShowLogout(true)} className="h-btn h-btn-logout">
                  Вийти
                </button>
              </>
            ) : (
              <>
                <Link to="/login"    className="h-btn h-btn-outline">Увійти</Link>
                <Link to="/register" className="h-btn h-btn-ghost">Реєстрація</Link>
              </>
            )}
            <div className="h-divider" />
            <button onClick={toggleTheme} className="theme-toggle"
              title={theme === 'dark' ? 'Світла тема' : 'Темна тема'}>
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </nav>

          {/* МОБІЛЬНІ кнопки праворуч */}
          <div className="header-mobile-right">
            <button onClick={toggleTheme} className="theme-toggle"
              title={theme === 'dark' ? 'Світла тема' : 'Темна тема'}>
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <button
              className={`burger${menuOpen ? ' burger--open' : ''}`}
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Меню"
            >
              <span /><span /><span />
            </button>
          </div>

        </div>
      </header>

      {/* МОБІЛЬНЕ МЕНЮ — оверлей */}
      {menuOpen && (
        <div className="mobile-overlay" onClick={() => setMenuOpen(false)} />
      )}

      {/* МОБІЛЬНЕ МЕНЮ — drawer */}
      <div className={`mobile-menu${menuOpen ? ' mobile-menu--open' : ''}`}>
        <div className="mobile-menu-inner">
          {isAuth ? (
            <>
              <div className="mobile-user-info">
                <div className="mobile-user-avatar">👤</div>
                <div>
                  <div className="mobile-user-name">{userData?.fullName || 'Користувач'}</div>
                  <div className="mobile-user-email">{userData?.email}</div>
                </div>
              </div>

              <div className="mobile-menu-divider" />

              <Link to="/add-post" className="mobile-menu-btn mobile-menu-btn--accent">
                + Продати авто
              </Link>
              <Link to="/profile" className="mobile-menu-btn">
                👤 Особистий кабінет
              </Link>
              {isAdmin && (
                <Link to="/admin" className="mobile-menu-btn mobile-menu-btn--danger">
                  🛡️ Адмін панель
                </Link>
              )}

              <div className="mobile-menu-divider" />

              <button
                onClick={() => { setMenuOpen(false); setShowLogout(true); }}
                className="mobile-menu-btn mobile-menu-btn--logout"
              >
                Вийти з акаунту
              </button>
            </>
          ) : (
            <>
              <p className="mobile-menu-greeting">Ласкаво просимо до CarMarketplace!</p>
              <Link to="/login"    className="mobile-menu-btn mobile-menu-btn--accent">Увійти</Link>
              <Link to="/register" className="mobile-menu-btn">Реєстрація</Link>
            </>
          )}
        </div>
      </div>

      <div className="header-spacer" />

      {/* МОДАЛКА ВИХОДУ */}
      <ConfirmModal
        isOpen={showLogout}
        title="Вийти з акаунту?"
        message="Ви впевнені, що хочете вийти? Вам доведеться увійти знову."
        confirmText="Вийти"
        cancelText="Скасувати"
        danger={true}
        onConfirm={handleLogoutConfirm}
        onCancel={() => setShowLogout(false)}
      />
    </>
  );
};