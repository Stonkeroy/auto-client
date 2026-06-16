import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams, Link } from "react-router-dom";
import { fetchCars } from "../redux/slices/cars";

export const FullList = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { cars } = useSelector((s) => s.cars);
  const isLoading = cars.status === "loading";

  const [filters, setFilters] = useState({
    brand: searchParams.get("query") || searchParams.get("brand") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    fuelType: searchParams.get("fuelType") || "",
    transmission: searchParams.get("transmission") || "",
    bodyType: searchParams.get("bodyType") || "",
    year: searchParams.get("year") || "",
  });

  useEffect(() => {
    setFilters({
      brand: searchParams.get("query") || searchParams.get("brand") || "",
      minPrice: searchParams.get("minPrice") || "",
      maxPrice: searchParams.get("maxPrice") || "",
      fuelType: searchParams.get("fuelType") || "",
      transmission: searchParams.get("transmission") || "",
      bodyType: searchParams.get("bodyType") || "",
      year: searchParams.get("year") || "",
    });
  }, [searchParams]);

  useEffect(() => { dispatch(fetchCars()); }, [dispatch]);

  const handleFilterChange = (key, value) => {
    const updated = { ...filters, [key]: value };
    setFilters(updated);
    const params = new URLSearchParams();
    Object.entries(updated).forEach(([k, v]) => {
      if (v) params.append(k === "brand" ? "query" : k, v);
    });
    setSearchParams(params);
  };

  const filteredCars = (cars.items || []).filter((car) => {
    if (!car) return false;
    if (filters.brand?.trim()) {
      const words = filters.brand.toLowerCase().split(" ").filter(w => w);
      const b = (car.brand || "").toLowerCase();
      const m = (car.model || "").toLowerCase();
      if (!words.every(w => b.includes(w) || m.includes(w))) return false;
    }
    if (filters.minPrice && filters.minPrice !== "0")
      if (!car.priceUSD || Number(car.priceUSD) < Number(filters.minPrice)) return false;
    if (filters.maxPrice)
      if (!car.priceUSD || Number(car.priceUSD) > Number(filters.maxPrice)) return false;
    if (filters.fuelType && !["Паливо","Усі типи"].includes(filters.fuelType))
      if ((car.fuelType||"").toLowerCase() !== filters.fuelType.toLowerCase()) return false;
    if (filters.transmission && !["Коробка","Усі"].includes(filters.transmission))
      if ((car.transmission||"").toLowerCase() !== filters.transmission.toLowerCase()) return false;
    if (filters.bodyType && filters.bodyType !== "Кузов")
      if ((car.bodyType||"").toLowerCase() !== filters.bodyType.toLowerCase()) return false;
    if (filters.year)
      if (!car.year || Number(car.year) !== Number(filters.year)) return false;
    return true;
  });

  const handleReset = () => {
    setFilters({ brand: "", minPrice: "", maxPrice: "", fuelType: "", transmission: "", bodyType: "", year: "" });
    setSearchParams({});
  };

  return (
    <div className="fulllist-page">
      <div className="fulllist-inner">

        {/* ── ФІЛЬТР ── */}
        <aside className="filter-sidebar">
          <h3 className="filter-title">Фільтрація авто</h3>
          <div className="filter-fields">

            <div className="filter-field">
              <span className="filter-label">Марка або модель</span>
              <input type="text" className="filter-input" placeholder="Наприклад: BMW M4"
                value={filters.brand} onChange={(e) => handleFilterChange("brand", e.target.value)} />
            </div>

            <div className="filter-price-row">
              <div className="filter-field">
                <span className="filter-label">Ціна від $</span>
                <input type="number" className="filter-input" placeholder="0"
                  value={filters.minPrice} onChange={(e) => handleFilterChange("minPrice", e.target.value)} />
              </div>
              <div className="filter-field">
                <span className="filter-label">Ціна до $</span>
                <input type="number" className="filter-input" placeholder="Max"
                  value={filters.maxPrice} onChange={(e) => handleFilterChange("maxPrice", e.target.value)} />
              </div>
            </div>

            <div className="filter-field">
              <span className="filter-label">Рік випуску</span>
              <input type="number" className="filter-input" placeholder="2021"
                value={filters.year} onChange={(e) => handleFilterChange("year", e.target.value)} />
            </div>

            <div className="filter-field">
              <span className="filter-label">Тип палива</span>
              <select className="filter-input" value={filters.fuelType}
                onChange={(e) => handleFilterChange("fuelType", e.target.value)}>
                <option value="">Усі типи</option>
                <option>Бензин</option>
                <option>Дизель</option>
                <option>Електро</option>
                <option>Гібрид</option>
                <option>Газ/Бензин</option>
              </select>
            </div>

            <div className="filter-field">
              <span className="filter-label">Коробка передач</span>
              <select className="filter-input" value={filters.transmission}
                onChange={(e) => handleFilterChange("transmission", e.target.value)}>
                <option value="">Усі</option>
                <option>Автомат</option>
                <option>Механіка</option>
                <option>Варіатор</option>
                <option>Робот</option>
              </select>
            </div>

            <button className="filter-reset-btn" onClick={handleReset}>
              Скинути фільтри 🔄
            </button>
          </div>
        </aside>

        {/* ── РЕЗУЛЬТАТИ ── */}
        <div className="fulllist-results">
          <div className="fulllist-results-header">
            <h2 className="sec-title">Результати <span className="sec-accent">пошуку</span></h2>
            <span className="fulllist-count">Знайдено авто: <b>{filteredCars.length}</b></span>
          </div>

          <div className="cars-grid">
            {isLoading ? (
              Array(4).fill(null).map((_, i) => <div key={i} className="car-card-skeleton" />)
            ) : filteredCars.length > 0 ? (
              filteredCars.map((obj) => {
                const imageUrl = obj.images?.[0] || "";
                return (
                  <Link to={`/cars/${obj._id}`} key={obj._id} className="car-card">
                    <div className="card-img-wrap">
                      {imageUrl
                        ? <img src={imageUrl} alt={`${obj.brand} ${obj.model}`} className="car-image" />
                        : <div className="no-img-placeholder">🚗</div>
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
              <div className="fulllist-empty">
                <h3>Нічого не знайдено 😔</h3>
                <p>Спробуйте послабити критерії або очистити фільтри.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};