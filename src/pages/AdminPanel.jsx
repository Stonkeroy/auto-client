import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { fetchPendingCars } from "../redux/slices/cars";
import { selectIsAdmin } from "../redux/slices/auth";
import { ConfirmModal } from "../components/ConfirmModal";
import axios from "../axios";

export const AdminPanel = () => {
  const dispatch = useDispatch();
  const isAdmin = useSelector(selectIsAdmin);
  const { pendingCars } = useSelector((state) => state.cars);
  const isLoading = pendingCars.status === "loading";

  const [rejectModal, setRejectModal] = useState({ open: false, carId: null });
  const [rejectReason, setRejectReason] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (isAdmin) dispatch(fetchPendingCars());
  }, [dispatch, isAdmin]);

  if (!isAdmin) return <Navigate to="/" />;

  const handleApprove = async (carId) => {
    try {
      await axios.patch(`/admin/cars/${carId}`, { status: "active" });
      dispatch(fetchPendingCars());
    } catch {
      setErrorMsg("Не вдалося схвалити оголошення");
    }
  };

  const openRejectModal = (carId) => {
    setRejectReason("");
    setRejectModal({ open: true, carId });
  };

  const handleRejectConfirm = async () => {
    if (!rejectReason.trim()) return;
    try {
      await axios.patch(`/admin/cars/${rejectModal.carId}`, {
        status: "rejected",
        rejectedReason: rejectReason,
      });
      setRejectModal({ open: false, carId: null });
      dispatch(fetchPendingCars());
    } catch {
      setErrorMsg("Не вдалося відхилити оголошення");
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-container">

        <div className="admin-header">
          <div>
            <div className="admin-badge">🛡️ АДМІН</div>
            <h1 className="admin-title">Панель модерації</h1>
            <p className="admin-sub">Перевірте оголошення перед публікацією</p>
          </div>
          <div className="admin-count-badge">
            {pendingCars.items.length} на перевірці
          </div>
        </div>

        {errorMsg && (
          <div className="auth-server-error" style={{ marginBottom: 16 }}>
            ⚠️ {errorMsg}
            <button onClick={() => setErrorMsg("")} style={{ marginLeft: 8, background: "none", border: "none", color: "inherit", cursor: "pointer" }}>✕</button>
          </div>
        )}

        {isLoading && <div className="admin-empty">Завантаження...</div>}

        {!isLoading && pendingCars.items.length === 0 && (
          <div className="admin-empty-card">
            <div className="admin-empty-icon">✅</div>
            <p>Всі оголошення перевірено</p>
          </div>
        )}

        <div className="admin-grid">
          {pendingCars.items.map((obj) => {
            // ✅ Cloudinary — URL вже повний, не треба localhost
            const imageUrl = obj.images?.[0] || null;

            return (
              <div key={obj._id} className="admin-card">
                <div className="admin-img-wrap">
                  {imageUrl
                    ? <img src={imageUrl} alt="" className="admin-img" />
                    : <div className="admin-no-img">🚗</div>
                  }
                  <span className="admin-pending-badge">⏳ На перевірці</span>
                </div>

                <div className="admin-card-body">
                  <div className="admin-brand-label">{obj.brand}</div>
                  <h3 className="admin-car-title">{obj.brand} {obj.model} {obj.year}</h3>

                  <div className="admin-specs">
                    {obj.fuelType     && <span className="admin-spec">{obj.fuelType}</span>}
                    {obj.transmission && <span className="admin-spec">{obj.transmission}</span>}
                    {obj.mileage      && <span className="admin-spec">{Number(obj.mileage).toLocaleString()} км</span>}
                    {obj.region       && <span className="admin-spec">📍 {obj.region}</span>}
                    {obj.condition    && <span className="admin-spec">{obj.condition}</span>}
                  </div>

                  <div className="admin-price">
                    {obj.priceUSD ? `${Number(obj.priceUSD).toLocaleString()} $` : "Ціна не вказана"}
                  </div>

                  {obj.description && <p className="admin-desc">{obj.description}</p>}
                  {obj.phone && <p className="admin-phone">📞 {obj.phone}</p>}

                  {obj.seller && (
                    <div className="admin-seller">
                      <span className="admin-seller-label">Продавець:</span>{" "}
                      {obj.seller.fullName || obj.seller.email}
                    </div>
                  )}

                  <div className="admin-actions">
                    <button className="admin-btn-approve" onClick={() => handleApprove(obj._id)}>
                      ✓ Схвалити
                    </button>
                    <button className="admin-btn-reject" onClick={() => openRejectModal(obj._id)}>
                      ✕ Відхилити
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Модалка відхилення з полем вводу причини */}
      {rejectModal.open && (
        <div className="modal-overlay" onClick={() => setRejectModal({ open: false, carId: null })}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-icon">✕</div>
            <h3 className="modal-title">Відхилити оголошення?</h3>
            <p className="modal-message">Вкажіть причину відхилення — продавець її побачить</p>
            <textarea
              className="admin-reject-input"
              placeholder="Наприклад: невірні фото, неповний опис..."
              value={rejectReason}
              onChange={e => setRejectReason(e.target.value)}
              rows={3}
            />
            <div className="modal-actions" style={{ marginTop: 16 }}>
              <button
                className="modal-btn modal-btn-cancel"
                onClick={() => setRejectModal({ open: false, carId: null })}
              >
                Скасувати
              </button>
              <button
                className="modal-btn modal-btn-danger"
                onClick={handleRejectConfirm}
                disabled={!rejectReason.trim()}
              >
                Відхилити
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};