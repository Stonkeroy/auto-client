import { useState, useRef, useCallback } from 'react';
import axios from '../../axios';
import { useNavigate } from 'react-router-dom';

const STEPS = ['Фото', 'Основне', 'Деталі', 'Перегляд'];

const FUEL_OPTIONS = ['Бензин', 'Дизель', 'Газ/Бензин', 'Гібрид', 'Електро'];
const GEAR_OPTIONS = ['Автомат', 'Механіка', 'Варіатор', 'Робот'];
const BODY_OPTIONS = ['Седан', 'Купе', 'Хетчбек', 'Позашляховик', 'Універсал', 'Мінівен'];
const DRIVE_OPTIONS = ['Передній', 'Задній', 'Повний'];
const COLOR_OPTIONS = ['Білий', 'Чорний', 'Сірий', 'Синій', 'Червоний', 'Зелений', 'Інший'];
const CONDITION_OPTIONS = [
  { label: 'Ідеальний', sub: 'Як новий', icon: '⭐' },
  { label: 'Гарний', sub: 'Дрібні подряпини', icon: '👍' },
  { label: 'Потребує ремонту', sub: 'Є пошкодження', icon: '🔧' },
];

export default function AddPost() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const addMoreRef = useRef(null);
  const [step, setStep] = useState(0);
  const [dragging, setDragging] = useState(false);

  const [photos, setPhotos] = useState([]);
  const [form, setForm] = useState({
    brand: '', model: '', year: '', priceUSD: '', mileage: '', region: '',
    fuelType: '', transmission: '', bodyType: '', drive: '', color: '',
    condition: 'Ідеальний', description: '', phone: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const setField = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const addFiles = useCallback((files) => {
    const valid = Array.from(files).filter(f => f.type.startsWith('image/'));
    const newPhotos = valid.map(f => ({ file: f, url: URL.createObjectURL(f) }));
    setPhotos(prev => [...prev, ...newPhotos].slice(0, 15));
  }, []);

  const removePhoto = (idx) => {
    setPhotos(prev => {
      URL.revokeObjectURL(prev[idx].url);
      return prev.filter((_, i) => i !== idx);
    });
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const next = () => setStep(s => Math.min(s + 1, 3));
  const back = () => setStep(s => Math.max(s - 1, 0));

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      let imageUrls = [];
      if (photos.length > 0) {
        const fd = new FormData();
        photos.forEach(p => fd.append('images', p.file));
        const { data } = await axios.post('/upload', fd, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        imageUrls = data.urls;
      }

      await axios.post('/cars', {
        brand:        form.brand,
        model:        form.model,
        year:         Number(form.year),
        priceUSD:     Number(form.priceUSD),
        mileage:      Number(form.mileage),
        fuelType:     form.fuelType,
        transmission: form.transmission,
        bodyType:     form.bodyType,
        driveType:    form.drive,
        color:        form.color,
        condition:    form.condition,
        region:       form.region,
        description:  form.description,
        phone:        form.phone,
        images:       imageUrls,
      });

      navigate('/profile');
    } catch (e) {
      console.log('Помилка:', e.response?.data);
      const errs = e.response?.data;
      if (Array.isArray(errs)) {
        setError(errs.map(e => e.msg).join(', '));
      } else {
        setError(errs?.message || 'Помилка при публікації');
      }
      setLoading(false);
    }
  };

  const formatNum = (n) => n ? Number(n).toLocaleString('uk-UA') : '';

  return (
    <div className="addpost-page">
      <div className="addpost-container">

        {/* Steps */}
        <div className="addpost-steps">
          {STEPS.map((label, i) => (
            <div key={i} className="addpost-step-wrap">
              <div className={`addpost-step-item ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
                <div className="addpost-step-num">
                  {i < step ? <span>✓</span> : i + 1}
                </div>
                <span className="addpost-step-label">{label}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`addpost-step-line ${i < step ? 'done' : ''}`} />
              )}
            </div>
          ))}
        </div>

        <div className="addpost-panel">

          {/* ─── STEP 0: Photos ─── */}
          {step === 0 && (
            <>
              <div className="addpost-section-title">
                <span>📷</span> Фотографії автомобіля
              </div>

              <div className="addpost-tip">
                💡 Перше фото стане головним. Рекомендуємо 5–10 якісних знімків — це збільшує перегляди в 3 рази.
              </div>

              {photos.length === 0 && (
                <div
                  className={`addpost-upload-zone ${dragging ? 'drag-over' : ''}`}
                  onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={onDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="addpost-upload-icon">☁️</div>
                  <p className="addpost-upload-text">
                    Перетягніть фото або <span className="addpost-upload-link">виберіть файли</span>
                  </p>
                  <p className="addpost-upload-hint">JPG, PNG до 10 МБ кожне · максимум 15 фото</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="addpost-file-input"
                    onChange={(e) => addFiles(e.target.files)}
                  />
                </div>
              )}

              {photos.length > 0 && (
                <div className="addpost-photos-grid">
                  {photos.map((p, i) => (
                    <div key={i} className={`addpost-photo-thumb ${i === 0 ? 'main-photo' : ''}`}>
                      <img src={p.url} alt="" />
                      {i === 0 && <span className="addpost-main-badge">ГОЛОВНЕ</span>}
                      <button className="addpost-photo-remove" onClick={() => removePhoto(i)}>×</button>
                    </div>
                  ))}
                  <div className="addpost-photo-add" onClick={() => addMoreRef.current?.click()}>
                    <span>+</span>
                    <small>Додати</small>
                    <input
                      ref={addMoreRef}
                      type="file"
                      accept="image/*"
                      multiple
                      className="addpost-file-input"
                      onChange={(e) => addFiles(e.target.files)}
                    />
                  </div>
                </div>
              )}

              <div className="addpost-btn-row">
                <div />
                <button className="addpost-btn-next" onClick={next}>
                  Далі →
                </button>
              </div>
            </>
          )}

          {/* ─── STEP 1: Main info ─── */}
          {step === 1 && (
            <>
              <div className="addpost-section-title"><span>🚗</span> Основна інформація</div>
              <div className="addpost-grid2">
                <div className="addpost-field">
                  <label>Марка <span className="req">*</span></label>
                  <input type="text" placeholder="напр. BMW" value={form.brand} onChange={e => setField('brand', e.target.value)} />
                </div>
                <div className="addpost-field">
                  <label>Модель <span className="req">*</span></label>
                  <input type="text" placeholder="напр. M5" value={form.model} onChange={e => setField('model', e.target.value)} />
                </div>
                <div className="addpost-field">
                  <label>Рік випуску <span className="req">*</span></label>
                  <input type="number" placeholder="2020" min="1990" max="2026" value={form.year} onChange={e => setField('year', e.target.value)} />
                </div>
                <div className="addpost-field">
                  <label>Ціна ($) <span className="req">*</span></label>
                  <div className="addpost-price-wrap">
                    <span className="addpost-price-prefix">$</span>
                    <input type="number" placeholder="25 000" value={form.priceUSD} onChange={e => setField('priceUSD', e.target.value)} />
                  </div>
                </div>
                <div className="addpost-field">
                  <label>Пробіг (км) <span className="req">*</span></label>
                  <input type="number" placeholder="125 000" value={form.mileage} onChange={e => setField('mileage', e.target.value)} />
                </div>
                <div className="addpost-field">
                  <label>Регіон</label>
                  <input type="text" placeholder="напр. Київ" value={form.region} onChange={e => setField('region', e.target.value)} />
                </div>
                <div className="addpost-field">
                  <label>Телефон <span className="req">*</span></label>
                  <input type="tel" placeholder="+380 XX XXX XX XX" value={form.phone} onChange={e => setField('phone', e.target.value)} />
                </div>
              </div>

              <div className="addpost-sep" />
              <div className="addpost-section-title"><span>⛽</span> Тип палива</div>
              <div className="addpost-pill-group">
                {FUEL_OPTIONS.map(opt => (
                  <button
                    key={opt}
                    className={`addpost-pill ${form.fuelType === opt ? 'active' : ''}`}
                    onClick={() => setField('fuelType', opt)}
                  >{opt}</button>
                ))}
              </div>

              <div className="addpost-sep" />
              <div className="addpost-section-title"><span>⚙️</span> Коробка передач</div>
              <div className="addpost-pill-group">
                {GEAR_OPTIONS.map(opt => (
                  <button
                    key={opt}
                    className={`addpost-pill ${form.transmission === opt ? 'active' : ''}`}
                    onClick={() => setField('transmission', opt)}
                  >{opt}</button>
                ))}
              </div>

              <div className="addpost-btn-row">
                <button className="addpost-btn-back" onClick={back}>← Назад</button>
                <button className="addpost-btn-next" onClick={next}>Далі →</button>
              </div>
            </>
          )}

          {/* ─── STEP 2: Details ─── */}
          {step === 2 && (
            <>
              <div className="addpost-section-title"><span>📋</span> Деталі та опис</div>
              <div className="addpost-grid3">
                <div className="addpost-field">
                  <label>Тип кузова</label>
                  <select value={form.bodyType} onChange={e => setField('bodyType', e.target.value)}>
                    <option value="">Виберіть...</option>
                    {BODY_OPTIONS.map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div className="addpost-field">
                  <label>Привід</label>
                  <select value={form.drive} onChange={e => setField('drive', e.target.value)}>
                    <option value="">Виберіть...</option>
                    {DRIVE_OPTIONS.map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div className="addpost-field">
                  <label>Колір</label>
                  <select value={form.color} onChange={e => setField('color', e.target.value)}>
                    <option value="">Виберіть...</option>
                    {COLOR_OPTIONS.map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
              </div>

              <div className="addpost-sep" />
              <div className="addpost-section-title"><span>❤️</span> Стан автомобіля</div>
              <div className="addpost-cond-cards">
                {CONDITION_OPTIONS.map(({ label, sub, icon }) => (
                  <div
                    key={label}
                    className={`addpost-cond-card ${form.condition === label ? 'active' : ''}`}
                    onClick={() => setField('condition', label)}
                  >
                    <span className="addpost-cond-icon">{icon}</span>
                    <p>{label}</p>
                    <small>{sub}</small>
                  </div>
                ))}
              </div>

              <div className="addpost-sep" />
              <div className="addpost-field">
                <label>Опис автомобіля</label>
                <textarea
                  placeholder="Розкажіть про комплектацію, особливості, сервісну книгу, причину продажу..."
                  value={form.description}
                  onChange={e => setField('description', e.target.value)}
                />
              </div>

              <div className="addpost-btn-row">
                <button className="addpost-btn-back" onClick={back}>← Назад</button>
                <button className="addpost-btn-next" onClick={next}>Переглянути →</button>
              </div>
            </>
          )}

          {/* ─── STEP 3: Preview ─── */}
          {step === 3 && (
            <>
              <div className="addpost-section-title"><span>👁️</span> Перегляд оголошення</div>
              <div className="addpost-tip-green">
                ✅ Перевірте дані. Після публікації оголошення піде на модерацію (зазвичай до 24 годин).
              </div>

              <div className="addpost-preview-card">
                <div className="addpost-preview-img">
                  {photos.length > 0
                    ? <img src={photos[0].url} alt="Головне фото" />
                    : <span className="addpost-no-photo">📷 Фото не додано</span>
                  }
                </div>
                <div className="addpost-preview-body">
                  <div className="addpost-preview-brand">{form.brand || '—'}</div>
                  <h2 className="addpost-preview-title">
                    {form.brand && form.model
                      ? `${form.brand} ${form.model} ${form.year || ''}`
                      : 'Назва не вказана'}
                  </h2>
                  <div className="addpost-preview-tags">
                    {form.mileage && <span>{formatNum(form.mileage)} км</span>}
                    {form.fuelType && <span>{form.fuelType}</span>}
                    {form.transmission && <span>{form.transmission}</span>}
                    {form.bodyType && <span>{form.bodyType}</span>}
                    {form.region && <span>📍 {form.region}</span>}
                  </div>
                  <div className="addpost-preview-price">
                    {form.priceUSD ? `${formatNum(form.priceUSD)} $` : 'Ціна не вказана'}
                  </div>
                  {form.description && (
                    <p className="addpost-preview-desc">{form.description}</p>
                  )}
                  {form.phone && (
                    <p className="addpost-preview-phone">📞 {form.phone}</p>
                  )}
                </div>
              </div>

              {error && <div className="addpost-error-msg">{error}</div>}

              <div className="addpost-btn-row">
                <button className="addpost-btn-back" onClick={back}>← Редагувати</button>
                <button className="addpost-btn-publish" onClick={handleSubmit} disabled={loading}>
                  {loading ? 'Публікація...' : '✓ Опублікувати'}
                </button>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}