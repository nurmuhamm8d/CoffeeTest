import React from 'react';
import './Catalog.css';

const Catalog = () => {
  return (
    <div className="catalog-page">
      {/* Навбар */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-brand">COFFEINO</div>
          <div className="nav-links">
            <a href="#" className="nav-link">Главная</a>
            <div className="nav-link-dropdown">
              <a href="#" className="nav-link active">
                Каталог
                <img 
                  src="/ArrowDown.svg" 
                  alt="▼" 
                  className="dropdown-arrow"
                />
              </a>
            </div>
            <a href="#" className="nav-link">Отслеживание</a>
            <a href="#" className="nav-link">О нас</a>
            <a href="#" className="nav-link">Контакты</a>
          </div>
        </div>
      </nav>

      {/* Каталог товаров */}
      <div className="catalog-container">
        <h2 className="catalog-title">Каталог товаров</h2>
        
        {/* Карточка продукта */}
        <div className="product-card">
          <div className="product-content">
            {/* Левая часть - изображение */}
            <div className="product-image-container">
              <div className="product-image-wrapper">
                <img 
                  src="/hand-drawn-coffee-label-design-template.png" 
                  alt="Кофе 1" 
                  className="product-image"
                />
              </div>
              <div className="product-badge">
                <span className="badge-text">Новинка</span>
              </div>
            </div>

            {/* Правая часть - информация */}
            <div className="product-info">
              {/* Заголовок и описание */}
              <div className="product-header">
                <div className="product-article">Артикул: 564-65А</div>
                <h3 className="product-name">Кофе 1</h3>
                <p className="product-description">
                  Кофейное дерево в разных регионах плодоносит в разные сезоны — обычно различают периоды основного урожая и малого урожая, которые незначительно отличаются размерами ягод и также незначительно — вкусовыми качествами плодов. Считается, что чем выше растет кофейное дерево, тем более ароматный напиток получается из его зерен.
                </p>
              </div>

              {/* Варианты веса */}
              <div className="weight-options">
                <button className="weight-option active">500g</button>
              </div>

              {/* Характеристики */}
              <div className="product-specs">
                <div className="specs-labels">
                  <div className="spec-label">Тип:</div>
                  <div className="spec-label">Обжарка:</div>
                  <div className="spec-label">Форма:</div>
                  <div className="spec-label">Состав:</div>
                  <div className="spec-label">Объём:</div>
                  <div className="spec-label">Страна происхождения:</div>
                  <div className="spec-label">Страна производитель:</div>
                </div>
                
                <div className="specs-values">
                  <div className="spec-value">Кофе</div>
                  <div className="roasting-level">
                    <div className="roast-dot active"></div>
                    <div className="roast-dot active"></div>
                    <div className="roast-dot active"></div>
                    <div className="roast-dot"></div>
                    <div className="roast-dot"></div>
                  </div>
                  <div className="spec-value">Зёрна</div>
                  <div className="spec-value">Арабика 100%</div>
                  <div className="spec-value">500g</div>
                  <div className="spec-value">Южная Америка</div>
                  <div className="spec-value">Мексика</div>
                </div>
              </div>

              {/* Цена и кнопка */}
              <div className="product-footer">
                <div className="product-price">23 650₸</div>
                <div className="quantity-selector">
                  <button className="quantity-btn">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M4 8H12" stroke="#C54949" strokeWidth="2"/>
                    </svg>
                  </button>
                  <span className="quantity-value">1</span>
                  <button className="quantity-btn">
                    <span className="plus-icon">+</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Catalog;