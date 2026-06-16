// src/data/brands.js — SVG логотипи і дані марок
import React from "react";

export const BrandLogos = {
  BMW: (
    <svg viewBox="0 0 100 100" width="42" height="42">
      <circle cx="50" cy="50" r="47" fill="#fff" stroke="#1c69d4" strokeWidth="4"/>
      <circle cx="50" cy="50" r="37" fill="none" stroke="#1c69d4" strokeWidth="3"/>
      <path d="M50 13L50 50L13 50A37 37 0 0 1 50 13Z" fill="#1c69d4"/>
      <path d="M50 50L87 50A37 37 0 0 1 50 87Z" fill="#1c69d4"/>
    </svg>
  ),
  Mercedes: (
    <svg viewBox="0 0 100 100" width="42" height="42">
      <circle cx="50" cy="50" r="47" fill="#fff" stroke="#333" strokeWidth="3"/>
      <circle cx="50" cy="50" r="34" fill="none" stroke="#333" strokeWidth="2"/>
      <line x1="50" y1="16" x2="50" y2="50" stroke="#333" strokeWidth="3"/>
      <line x1="50" y1="50" x2="21" y2="72" stroke="#333" strokeWidth="3"/>
      <line x1="50" y1="50" x2="79" y2="72" stroke="#333" strokeWidth="3"/>
    </svg>
  ),
  Audi: (
    <svg viewBox="0 0 148 52" width="68" height="24">
      {[0,32,64,96].map(x => (
        <circle key={x} cx={x+24} cy="26" r="22" fill="none" stroke="#c00" strokeWidth="4"/>
      ))}
    </svg>
  ),
  Toyota: (
    <svg viewBox="0 0 100 100" width="42" height="42">
      <ellipse cx="50" cy="50" rx="46" ry="28" fill="none" stroke="#eb0a1e" strokeWidth="4"/>
      <ellipse cx="50" cy="50" rx="20" ry="46" fill="none" stroke="#eb0a1e" strokeWidth="4"/>
      <ellipse cx="50" cy="50" rx="46" ry="12" fill="none" stroke="#eb0a1e" strokeWidth="4"/>
    </svg>
  ),
  Volkswagen: (
    <svg viewBox="0 0 100 100" width="42" height="42">
      <circle cx="50" cy="50" r="47" fill="#001e50"/>
      <text x="50" y="43" textAnchor="middle" fill="#fff" fontSize="25" fontWeight="bold" fontFamily="Arial">V</text>
      <text x="50" y="67" textAnchor="middle" fill="#fff" fontSize="25" fontWeight="bold" fontFamily="Arial">W</text>
    </svg>
  ),
  Tesla: (
    <svg viewBox="0 0 100 100" width="42" height="42">
      <circle cx="50" cy="50" r="47" fill="#cc0000"/>
      <path d="M20 32Q50 30 80 32Q65 34 57 37L50 82L43 37Q35 34 20 32Z" fill="#fff"/>
    </svg>
  ),
  Porsche: (
    <svg viewBox="0 0 100 100" width="42" height="42">
      <circle cx="50" cy="50" r="47" fill="#fff" stroke="#caa04b" strokeWidth="3"/>
      <text x="50" y="56" textAnchor="middle" fill="#1a1a1a" fontSize="10" fontWeight="bold" fontFamily="Arial">PORSCHE</text>
      <path d="M34 28L50 18L66 28L66 52L50 62L34 52Z" fill="none" stroke="#caa04b" strokeWidth="2"/>
    </svg>
  ),
  Lexus: (
    <svg viewBox="0 0 100 100" width="42" height="42">
      <circle cx="50" cy="50" r="47" fill="#1a1a1a"/>
      <text x="50" y="63" textAnchor="middle" fill="#caa04b" fontSize="40" fontWeight="bold" fontFamily="serif" fontStyle="italic">L</text>
    </svg>
  ),
  Nissan: (
    <svg viewBox="0 0 100 100" width="42" height="42">
      <circle cx="50" cy="50" r="47" fill="#c3002f"/>
      <rect x="12" y="44" width="76" height="12" rx="6" fill="#fff"/>
      <text x="50" y="56" textAnchor="middle" fill="#c3002f" fontSize="9" fontWeight="bold" fontFamily="Arial">NISSAN</text>
    </svg>
  ),
  Honda: (
    <svg viewBox="0 0 100 100" width="42" height="42">
      <circle cx="50" cy="50" r="47" fill="#cc0000"/>
      <text x="50" y="64" textAnchor="middle" fill="#fff" fontSize="42" fontWeight="bold" fontFamily="serif">H</text>
    </svg>
  ),
  Hyundai: (
    <svg viewBox="0 0 100 100" width="42" height="42">
      <circle cx="50" cy="50" r="47" fill="#002c5f"/>
      <text x="50" y="64" textAnchor="middle" fill="#fff" fontSize="42" fontWeight="bold" fontFamily="serif" fontStyle="italic">H</text>
    </svg>
  ),
  Skoda: (
    <svg viewBox="0 0 100 100" width="42" height="42">
      <circle cx="50" cy="50" r="47" fill="#4ba82e"/>
      <text x="50" y="62" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="bold" fontFamily="Arial">ŠKODA</text>
    </svg>
  ),
  Kia: (
    <svg viewBox="0 0 100 100" width="42" height="42">
      <circle cx="50" cy="50" r="47" fill="#fff" stroke="#333" strokeWidth="3"/>
      <text x="50" y="60" textAnchor="middle" fill="#333" fontSize="26" fontWeight="bold" fontFamily="Arial" fontStyle="italic">KIA</text>
    </svg>
  ),
  Renault: (
    <svg viewBox="0 0 100 100" width="42" height="42">
      <circle cx="50" cy="50" r="47" fill="#efdf00"/>
      <polygon points="50,20 68,50 50,80 32,50" fill="#333" stroke="#efdf00" strokeWidth="2"/>
    </svg>
  ),
  Ford: (
    <svg viewBox="0 0 100 100" width="42" height="42">
      <circle cx="50" cy="50" r="47" fill="#003476"/>
      <text x="50" y="60" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="bold" fontFamily="serif" fontStyle="italic">Ford</text>
    </svg>
  ),
};

export const BRANDS = [
  { name: "BMW",        count: 312 },
  { name: "Mercedes",   count: 287 },
  { name: "Audi",       count: 241 },
  { name: "Toyota",     count: 198 },
  { name: "Volkswagen", count: 176 },
  { name: "Tesla",      count: 134 },
  { name: "Lexus",      count: 97  },
  { name: "Porsche",    count: 89  },
  { name: "Nissan",     count: 154 },
  { name: "Honda",      count: 121 },
  { name: "Hyundai",    count: 143 },
  { name: "Skoda",      count: 98  },
  { name: "Kia",        count: 167 },
  { name: "Renault",    count: 112 },
  { name: "Ford",       count: 139 },
];

export const HERO_SLIDES = [
  {
    tag: "🔥 Гаряча пропозиція",
    title: "BMW M5",
    sub: "625 к.с. · Повний привід · 2023 рік\nІдеальний стан, один власник",
    price: "75 000 $",
    grad: "135deg, #0a0a1a, #1c69d422",
  },
  {
    tag: "⚡ Електро",
    title: "Tesla Model 3",
    sub: "358 км запасу · Автопілот\nЗаряджено і готово до дороги",
    price: "38 000 $",
    grad: "135deg, #0a0a0a, #cc000022",
  },
  {
    tag: "💎 Преміум",
    title: "Mercedes GLE",
    sub: "612 к.с. · AMG пакет · Панорама\nПовна комплектація",
    price: "95 000 $",
    grad: "135deg, #0a0a0a, #caa04b22",
  },
  {
    tag: "🏎️ Спорт",
    title: "Audi RS6",
    sub: "630 к.с. · Quattro · Avant\nЄдиний в Україні",
    price: "110 000 $",
    grad: "135deg, #0a0a0a, #c0000022",
  },
];

export const STATS = [
  ["2 400+", "Активних оголошень"],
  ["180+",   "Марок автомобілів"],
  ["12K+",   "Задоволених покупців"],
  ["99%",    "Перевірених продавців"],
];
