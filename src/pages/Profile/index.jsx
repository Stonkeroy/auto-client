import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate } from "react-router-dom";
import { fetchMyCars, fetchRemoveCar } from "../../redux/slices/cars";
import { logout } from "../../redux/slices/auth";
import { ConfirmModal } from "../../components/ConfirmModal";

export const Profile = () => {
  const dispatch  = useDispatch();
  const userData  = useSelector(s => s.auth.data);
  const { myCars } = useSelector(s => s.cars);
  const isLoading  = myCars.status === "loading";

  const [tab, setTab]   = useState("cars");
  const [form, setForm] = useState({ fullName: "", phone: "" });

  // Модалки
  const [deleteModal, setDeleteModal] = useState({ open: false, carId: null });
  const [logoutModal, setLogoutModal] = useState(false);

  useEffect(() => {
    if (userData) {
      dispatch(fetchMyCars());
      setForm({
        fullName: userData.fullName || "",
        phone:    userData.phone    || "",
      });
    }
  }, [userData, dispatch]);

  if (!userData) return <Navigate to="/login" />;

  const handleDeleteConfirm = () => {
    dispatch(fetchRemoveCar(deleteModal.carId));
    setDeleteModal({ open: false, carId: null });
  };

  const handleLogoutConfirm = () => {
    dispatch(logout());
    window.localStorage.removeItem("token");
    setLogoutModal(false);
  };

  const activeCount   = myCars.items.filter(c => c.status === "active").length;
  const pendingCount  = myCars.items.filter(c => c.status === "pending").length;
  const rejectedCount = myCars.items.filter(c => c.status === "rejected").length;

  const statusLabel = (s) => {
    if (s === "active")   return { label: "Активне",      cls: "status-active"   };
    if (s === "pending")  return { label: "На перевірці", cls: "status-pending"  };
    if (s === "rejected") return { label: "Відхилено",    cls: "status-rejected" };
    return { label: s, cls: "" };
  };

  return (
    <div className="profile-page">
      <div className="profile-wrap">

        {/* ── SIDEBAR ── */}
        <aside className="profile-sidebar">
          <div className="profile-avatar-wrap">
            {userData.avatarUrl
              ? <img className="profile-avatar" src={userData.avatarUrl} alt="avatar" />
              : <div className="profile-avatar-placeholder">👤</div>}
            <div className="profile-name">{userData.fullName}</div>
            <div className="profile-email">{userData.email}</div>
            <span className={`profile-role ${userData.role === "admin" ? "role-admin" : "role-user"}`}>
              {userData.role === "admin" ? "Адміністратор" : "Користувач"}
            </span>
          </div>

          <div className="profile-stats-grid">
            <div className="profile-stat-card">
              <div className="profile-stat-num">{myCars.items.length}</div>
              <div className="profile-stat-lbl">Оголошень</div>
            </div>
            <div className="profile-stat-card">
              <div className="profile-stat-num">{activeCount}</div>
              <div className="profile-stat-lbl">Активних</div>
            </div>
            <div className="profile-stat-card">
              <div className="profile-stat-num">{pendingCount}</div>
              <div className="profile-stat-lbl">На перевірці</div>
            </div>
            <div className="profile-stat-card">
              <div className="profile-stat-num">{rejectedCount}</div>
              <div className="profile-stat-lbl">Відхилено</div>
            </div>
          </div>

          <div className="profile-divider" />

          <nav className="profile-nav">
            <button
              className={`profile-nav-btn ${tab === "cars" ? "active" : ""}`}
              onClick={() => setTab("cars")}
            >
              🚗 Мої оголошення
            </button>
            <button
              className={`profile-nav-btn ${tab === "info" ? "active" : ""}`}
              onClick={() => setTab("info")}
            >
              ✏️ Редагувати профіль
            </button>
            {userData.role === "admin" && (
              <Link to="/admin" className="profile-nav-btn">🛡️ Панель адміна</Link>
            )}
            <Link to="/add-post" className="profile-nav-btn">➕ Додати оголошення</Link>
            <button className="profile-nav-btn logout" onClick={() => setLogoutModal(true)}>
              🚪 Вийти
            </button>
          </nav>
        </aside>

        {/* ── MAIN CONTENT ── */}
        <main className="profile-content">

          <div className="profile-tabs">
            <button
              className={`profile-tab ${tab === "cars" ? "active" : ""}`}
              onClick={() => setTab("cars")}
            >
              🚗 Мої оголошення ({myCars.items.length})
            </button>
            <button
              className={`profile-tab ${tab === "info" ? "active" : ""}`}
              onClick={() => setTab("info")}
            >
              👤 Профіль
            </button>
          </div>

          {/* MY CARS */}
          {tab === "cars" && (
            <div className="profile-section">
              <div className="section-title">Мої <span>оголошення</span></div>

              {isLoading ? (
                <div className="empty-state">Завантаження...</div>
              ) : myCars.items.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state-icon">🚗</div>
                  <div className="empty-state-text">У вас ще немає оголошень</div>
                  <Link to="/add-post" className="btn-add-car">+ Додати оголошення</Link>
                </div>
              ) : (
                <div className="my-cars-list">
                  {myCars.items.map(car => {
                    const { label, cls } = statusLabel(car.status);
                    // ✅ Cloudinary — URL вже повний
                    const imgSrc = car.images?.[0] || null;

                    return (
                      <div key={car._id} className="my-car-item">
                        <div className="my-car-img">
                          {imgSrc
                            ? <img src={imgSrc} alt={car.brand} />
                            : "🚗"}
                        </div>

                        <div className="my-car-info">
                          <Link to={`/cars/${car._id}`} className="my-car-name">
                            {car.brand} {car.model} {car.year}
                          </Link>
                          <div className="my-car-meta">
                            {car.mileage      && <span>{Number(car.mileage).toLocaleString()} км</span>}
                            {car.fuelType     && <span>{car.fuelType}</span>}
                            {car.transmission && <span>{car.transmission}</span>}
                            {car.region       && <span>📍 {car.region}</span>}
                          </div>
                          <div className="my-car-price-row">
                            <div className="my-car-price">
                              {car.priceUSD
                                ? `${Number(car.priceUSD).toLocaleString()} $`
                                : "Ціна не вказана"}
                            </div>
                            <span className={`car-status ${cls}`}>{label}</span>
                          </div>
                          {car.status === "rejected" && car.rejectedReason && (
                            <div className="car-rejected-reason">❌ Причина: {car.rejectedReason}</div>
                          )}
                        </div>

                        <div className="my-car-actions">
                          <Link to={`/cars/${car._id}/edit`} className="car-action-btn btn-edit">
                            ✏️ Редагувати
                          </Link>
                          <button
                            className="car-action-btn btn-delete"
                            onClick={() => setDeleteModal({ open: true, carId: car._id })}
                          >
                            🗑️ Видалити
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* PROFILE INFO */}
          {tab === "info" && (
            <div className="profile-section">
              <div className="section-title">Редагувати <span>профіль</span></div>
              <div className="info-grid">
                <div className="info-field">
                  <label>Повне ім'я</label>
                  <input
                    value={form.fullName}
                    onChange={e => setForm(f => ({ ...f, fullName: e.target.value }))}
                    placeholder="Ваше ім'я"
                  />
                </div>
                <div className="info-field">
                  <label>Email</label>
                  <input value={userData.email} disabled />
                </div>
                <div className="info-field">
                  <label>Телефон</label>
                  <input
                    value={form.phone}
                    onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                    placeholder="+380XXXXXXXXX"
                  />
                </div>
                <div className="info-field">
                  <label>Роль</label>
                  <input value={userData.role === "admin" ? "Адміністратор" : "Користувач"} disabled />
                </div>
              </div>
              <button className="btn-save">Зберегти зміни</button>
              <div className="profile-info-note">
                * Для зміни email або пароля зверніться до адміністратора
              </div>
            </div>
          )}

        </main>
      </div>

      {/* Модалка видалення */}
      <ConfirmModal
        isOpen={deleteModal.open}
        title="Видалити оголошення?"
        message="Це дійство незворотне. Оголошення буде видалено назавжди."
        confirmText="Видалити"
        cancelText="Скасувати"
        danger={true}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteModal({ open: false, carId: null })}
      />

      {/* Модалка виходу */}
      <ConfirmModal
        isOpen={logoutModal}
        title="Вийти з акаунту?"
        message="Ви впевнені, що хочете вийти?"
        confirmText="Вийти"
        cancelText="Скасувати"
        danger={true}
        onConfirm={handleLogoutConfirm}
        onCancel={() => setLogoutModal(false)}
      />
    </div>
  );
};