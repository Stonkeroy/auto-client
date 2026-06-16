import React, { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { fetchCars } from "../redux/slices/cars";

const BRANDS = [
  { name: "BMW",          logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/bmw.svg" },
  { name: "Mercedes-Benz",logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/mercedes.svg" },
  { name: "Audi",         logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/audi.svg" },
  { name: "Volkswagen",   logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/volkswagen.svg" },
  { name: "Toyota",       logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/toyota.svg" },
  { name: "Honda",        logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/honda.svg" },
  { name: "Ford",         logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/ford.svg" },
  { name: "Hyundai",      logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/hyundai.svg" },
  { name: "Kia",          logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/kia.svg" },
  { name: "Nissan",       logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/nissan.svg" },
  { name: "Mazda",        logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/mazda.svg" },
  { name: "Škoda",        logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/skoda.svg" },
  { name: "Renault",      logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/renault.svg" },
  { name: "Peugeot",      logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/peugeot.svg" },
  { name: "Mitsubishi",   logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/mitsubishi.svg" },
  { name: "Chevrolet",    logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/chevrolet.svg" },
  { name: "Opel",         logo: "https://www.carlogos.org/car-logos/opel-logo.png" },
  { name: "Subaru",       logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/subaru.svg" },
];

const NEWS = [
  {
    id: 1,
    tag: "🔥 СВІТОВИЙ ТРЕНД",
    title: "Презентація нового покоління Tesla Model Y (Juniper)",
    desc: "Довгоочікуваний рестайлінг бестселера отримав покращену шумоізоляцію, нову світлодіодну оптику «high-tech» та запас ходу понад 650 км.",
    img: "/news/tesla.jpg",
    url: "https://www.autocar.co.uk/car-news/new-cars",
    date: "Червень 2026",
  },
  {
    id: 2,
    tag: "⚡ ЕЛЕКТРО",
    title: "BMW iX3 2027 на платформі Neue Klasse вийшов на тести",
    desc: "Баварці вивели на фінальні випробування радикально новий кросовер з 800-вольтовою архітектурою. Зарядка до 80% тепер триває всього 15 хвилин.",
    img: "/news/bmw.avif",
    url: "https://www.bmw.com/en/innovation/",
    date: "Червень 2026",
  },
  {
    id: 3,
    tag: "🇺🇦 УКРАЇНА",
    title: "В Україні запустили єдиний шеринг авто через Дія",
    desc: "Міністерство цифрової трансформації спростило передачу техпаспорта та оренду авто. Тепер процедура підписання договору займає рівно 2 хвилини.",
    img: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1920",
    url: "https://auto.ria.com/news/",
    date: "Червень 2026",
  },
  {
    id: 4,
    tag: "🏁 СУПЕРКАРИ",
    title: "Porsche представив гібридний 911 Turbo S",
    desc: "Легендарне купе отримало нову систему T-Hybrid, яка додала миттєвого крутного моменту. Розгін до першої сотні тепер займає космічні 2.3 секунди.",
    img: "/news/porsche.avif",
    url: "https://www.topgear.com/car-news/",
    date: "Травень 2026",
  },
  {
    id: 5,
    tag: "🤖 ТЕХНОЛОГІЇ",
    title: "Mercedes-Benz інтегрував ШІ нового покоління в MBUX",
    desc: "Оновлена мультимедійна система здатна повністю підлаштовувати характер підвіски, клімат та маршрут, аналізуючи щоденні звички водія.",
    img: "/news/MBUX.avif",
    url: "https://www.mercedes-benz.com/",
    date: "Травень 2026",
  },
];

export const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cars } = useSelector((state) => state.cars);
  const isLoading = cars.status === "loading";

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const [searchBrand, setSearchBrand] = useState("");
  const [searchMinPrice, setSearchMinPrice] = useState("");
  const [searchMaxPrice, setSearchMaxPrice] = useState("");
  const [searchFuel, setSearchFuel] = useState("");

  useEffect(() => { dispatch(fetchCars()); }, [dispatch]);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % NEWS.length);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + NEWS.length) % NEWS.length);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [paused, next]);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchBrand.trim()) params.append("query", searchBrand.trim());
    if (searchMinPrice) params.append("minPrice", searchMinPrice);
    if (searchMaxPrice) params.append("maxPrice", searchMaxPrice);
    if (searchFuel && searchFuel !== "Паливо") params.append("fuelType", searchFuel);
    navigate(`/cars?${params.toString()}`);
  };

  const handleBrandClick = (brandName) => {
    navigate(`/cars?query=${encodeURIComponent(brandName)}`);
  };

  const slide = NEWS[current];

  return (
    <div className="home-page">

      {/* ── КАРУСЕЛЬ НОВИН (HERO) ── */}
      <div
        className="hero-carousel"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Фонове фото */}
        {NEWS.map((n, i) => (
          <div
            key={n.id}
            className={`hero-slide-bg ${i === current ? "active" : ""}`}
            style={{ backgroundImage: `url(${n.img})` }}
          />
        ))}

        {/* Оверлей */}
        <div className="hero-overlay" />

        {/* Контент слайду */}
        <div className="hero-content">
          <div className="hero-tag">{slide.tag}</div>
          <h1 className="hero-news-title">{slide.title}</h1>
          <p className="hero-news-desc">{slide.desc}</p>
          <div className="hero-news-meta">{slide.date}</div>
          
          {/* ТУТ ВИПРАВЛЕНО: Додано відкриваючий тег <a> */}
          <a
            href={slide.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-news-btn"
          >
            Читати повністю →
          </a>
        </div>

        {/* Стрілки керування */}
        <button className="hero-arrow hero-arrow-left" onClick={prev}>‹</button>
        <button className="hero-arrow hero-arrow-right" onClick={next}>›</button>

        {/* Крапки навігації */}
        <div className="hero-dots">
          {NEWS.map((_, i) => (
            <button
              key={i}
              className={`hero-dot ${i === current ? "active" : ""}`}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>
      </div>

      {/* ── ПОШУК ── */}
      <div className="search-bar-container">
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-input-group">
            <input type="text" placeholder="🔍 Марка або модель..." value={searchBrand}
              onChange={(e) => setSearchBrand(e.target.value)} className="search-main-input" />
          </div>
          <div className="search-input-group">
            <input type="number" placeholder="Ціна від $" value={searchMinPrice}
              onChange={(e) => setSearchMinPrice(e.target.value)} className="search-main-input" />
          </div>
          <div className="search-input-group">
            <input type="number" placeholder="Ціна до $" value={searchMaxPrice}
              onChange={(e) => setSearchMaxPrice(e.target.value)} className="search-main-input" />
          </div>
          <div className="search-input-group">
            <select value={searchFuel} onChange={(e) => setSearchFuel(e.target.value)} className="search-main-select">
              <option value="">Паливо</option>
              <option>Бензин</option>
              <option>Дизель</option>
              <option>Електро</option>
              <option>Гібрид</option>
            </select>
          </div>
          <button type="submit" className="search-submit-btn">Знайти авто</button>
        </form>
      </div>

      {/* ── СТАТИСТИКА ── */}
      <div className="stats-container">
        <div className="stat-block"><div className="stat-number">2 400+</div><div className="stat-label">Активних оголошень</div></div>
        <div className="stat-block"><div className="stat-number">180+</div><div className="stat-label">Марок автомобілів</div></div>
        <div className="stat-block"><div className="stat-number">12K+</div><div className="stat-label">Задоволених покупців</div></div>
        <div className="stat-block"><div className="stat-number">99%</div><div className="stat-label">Перевірених продавців</div></div>
      </div>

      <div className="home-content">

        {/* ── НОВІ ОГОЛОШЕННЯ ── */}
        <div className="sec-header">
          <h2 className="sec-title">Нові <span className="sec-accent">оголошення</span></h2>
          <Link to="/cars" className="sec-link">Всі оголошення →</Link>
        </div>

        <div className="cars-grid">
          {isLoading ? (
            Array(4).fill(null).map((_, i) => <div key={i} className="car-card-skeleton" />)
          ) : cars?.items?.length > 0 ? (
            cars.items.map((obj) => {
              const imageUrl = obj.images?.[0] ? obj.images[0] : "";
              return (
                <Link to={`/cars/${obj._id}`} key={obj._id} className="car-card">
                  <div className="card-img-wrap">
                    {imageUrl
                      ? <img src={imageUrl} alt={`${obj.brand} ${obj.model}`} className="car-image" />
                      : <div className="no-img-placeholder"><span style={{ fontSize: 44 }}>🚗</span></div>
                    }
                    {obj.condition && <span className="condition-badge">{obj.condition}</span>}
                  </div>
                  <div className="card-content">
                    <div className="car-brand-name">{obj.brand}</div>
                    <h3 className="car-model-title">{obj.brand} {obj.model} {obj.year}</h3>
                    <div className="car-specs-grid">
                      <span className="spec-item">{obj.fuelType || "Бензин"}</span>
                      <span className="spec-item">{obj.transmission || "Автомат"}</span>
                      <span className="spec-item">{obj.mileage ? `${Number(obj.mileage).toLocaleString()} км` : "0 км"}</span>
                      <span className="spec-item">{obj.bodyType || "Купе"}</span>
                    </div>
                    <div className="card-footer">
                      <div className="car-card-price">{obj.priceUSD ? `${Number(obj.priceUSD).toLocaleString()} $` : "Ціна не вказана"}</div>
                      <div className="car-views">👁️ {obj.viewsCount || 0}</div>
                    </div>
                  </div>
                </Link>
              );
            })
          ) : (
            <div className="empty-state">Немає доданих оголошень.</div>
          )}
        </div>

        {/* ── ПОПУЛЯРНІ МАРКИ ── */}
        <div className="brands-section">
          <h2 className="sec-title">Популярні <span className="sec-accent">марки</span></h2>
          <div className="brands-grid">
            {BRANDS.map((brand) => (
              <button key={brand.name} className="brand-card" onClick={() => handleBrandClick(brand.name)}>
                <div className="brand-logo-wrap">
                  <img src={brand.logo} alt={brand.name} className="brand-logo"
                    onError={(e) => { e.target.style.display = 'none'; }} />
                </div>
                <span className="brand-name">{brand.name}</span>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};