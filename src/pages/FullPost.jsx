import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import axios from "../axios";

export const FullPost = () => {
  const [data, setData] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [currentImg, setCurrentImg] = useState(0);
  const { id } = useParams();

  React.useEffect(() => {
    axios.get(`/cars/${id}`)
      .then((res) => { setData(res.data); setIsLoading(false); })
      .catch((err) => { console.warn(err); alert("Помилка при отриманні автомобіля"); });
  }, [id]);

  if (isLoading) {
    return (
      <div className="fullpost-page">
        <div className="fullpost-img-skeleton" />
        <div className="fullpost-body">
          <div className="fullpost-skeleton-line" style={{ width: '40%', height: 32 }} />
          <div className="fullpost-skeleton-line" style={{ width: '60%', height: 20, marginTop: 12 }} />
        </div>
      </div>
    );
  }

  const images = data.images || [];
  const hasImages = images.length > 0;

  const prevImg = () => setCurrentImg((c) => (c - 1 + images.length) % images.length);
  const nextImg = () => setCurrentImg((c) => (c + 1) % images.length);

  return (
    <div className="fullpost-page">

      {/* ── ГАЛЕРЕЯ ── */}
      <div className="fullpost-gallery">
        <div className="fullpost-main-img-wrap">
          {hasImages ? (
            <>
              <img
                src={images[currentImg]}
                alt={`${data.brand} ${data.model}`}
                className="fullpost-main-img"
              />
              {images.length > 1 && (
                <>
                  <button className="fp-arrow fp-arrow-left" onClick={prevImg}>‹</button>
                  <button className="fp-arrow fp-arrow-right" onClick={nextImg}>›</button>
                  <div className="fp-img-counter">{currentImg + 1} / {images.length}</div>
                </>
              )}
              {data.condition && (
                <span className="fp-condition-badge">{data.condition}</span>
              )}
            </>
          ) : (
            <div className="fullpost-no-img">🚗</div>
          )}
        </div>

        {/* Мініатюри */}
        {images.length > 1 && (
          <div className="fullpost-thumbs">
            {images.map((img, i) => (
              <div
                key={i}
                className={`fullpost-thumb ${i === currentImg ? "active" : ""}`}
                onClick={() => setCurrentImg(i)}
              >
                <img src={img} alt={`фото ${i + 1}`} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── ОСНОВНА ІНФОРМАЦІЯ ── */}
      <div className="fullpost-body">
        <div className="fullpost-main">

          {/* Заголовок */}
          <div className="fp-brand">{data.brand}</div>
          <h1 className="fp-title">{data.brand} {data.model} {data.year}</h1>

          {/* Теги */}
          <div className="fp-tags">
            {data.fuelType     && <span className="fp-tag">{data.fuelType}</span>}
            {data.transmission && <span className="fp-tag">{data.transmission}</span>}
            {data.mileage      && <span className="fp-tag">🛣 {Number(data.mileage).toLocaleString()} км</span>}
            {data.region       && <span className="fp-tag">📍 {data.region}</span>}
          </div>

          {/* Ціна */}
          <div className="fp-price">
            {data.priceUSD
              ? `${Number(data.priceUSD).toLocaleString()} $`
              : <span className="fp-no-price">Ціна не вказана</span>
            }
          </div>

          {/* Телефон */}
          {data.phone && (
            <a href={`tel:${data.phone}`} className="fp-phone">
              📞 {data.phone}
            </a>
          )}

          {/* Продавець */}
          {data.seller && (
            <div className="fp-seller">
              <span className="fp-seller-label">Продавець:</span> {data.seller.fullName || data.seller.email}
            </div>
          )}

          {/* Перегляди */}
          <div className="fp-views">👁️ {data.viewsCount || 0} переглядів</div>

        </div>

        {/* ── ДЕТАЛІ ── */}
        <div className="fullpost-details">

          <div className="details-section">
            <span className="details-title">🔧 Технічні характеристики</span>
            {[
              { label: "Тип кузова",     value: data.bodyType },
              { label: "Паливо",         value: data.fuelType },
              { label: "Коробка передач",value: data.transmission },
              { label: "Привід",         value: data.driveType },
              { label: "Колір",          value: data.color },
              { label: "Пробіг",         value: data.mileage ? `${Number(data.mileage).toLocaleString()} км` : null },
              { label: "Рік випуску",    value: data.year },
              { label: "Регіон продажу", value: data.region },
              { label: "Стан",           value: data.condition },
            ].map(({ label, value }) => (
              <div key={label} className="details-row">
                <span className="details-label">{label}</span>
                <span className="details-value">{value || "Не вказано"}</span>
              </div>
            ))}
          </div>

          <div className="details-section">
            <span className="details-title">📝 Опис від продавця</span>
            <div className="description-text">
              <ReactMarkdown>{data.description || "Опис відсутній."}</ReactMarkdown>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};