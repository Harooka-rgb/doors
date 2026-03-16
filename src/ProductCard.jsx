import React, { useState } from 'react';
import { ShoppingCart, Check, ChevronDown, MessageSquareMore } from 'lucide-react';
import './ProductCard.css';

// 1. Полный список данных: иконка + соответствующая большая дверь для каждой кнопки
const doorStyles = [
  {
    id: 0,
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTE75-wvzuIiAO8yHq3Z7tS61dKuUH1pf6_GQ&s",
    full: "https://slavnie.ru/upload/iblock/5d9/umxgiy28tv4sib1zknz6wan5ont82w4r/vkhodnaya_dver_bronya_piano_s_zerkalom.png"
  },
  {
    id: 1,
    thumb: "https://img.freepik.com/premium-photo/directly-shot-table_1613286-26.jpg?semt=ais_hybrid&w=740&q=80",
    full: "https://afinadveri.ru/images/000labirint/000labpiano/piano-07-beloederevo.jpg"
  },
  {
    id: 2,
    thumb: "https://img.freepik.com/premium-photo/texture-natural-oak-wood-texture-brown-natural-oak-wood_1028938-99688.jpg?semt=ais_hybrid&w=740&q=80",
    full: "https://dvermet-msk.ru/image/catalog/tovary/vhodnye-dveri/labirint/piano/vhodnaya-dver-labirint-piano-it-venge-tsarga-belyy-yasen.jpg"
  },
  {
    id: 3,
    thumb: "https://img.freepik.com/premium-photo/texture-natural-oak-wood-texture-brown-natural-oak-wood_1028938-99688.jpg?semt=ais_hybrid&w=740&q=80",
    full: "https://dvermet-msk.ru/image/catalog/tovary/vhodnye-dveri/labirint/new-vhodnaya-dver-labirint-piano-3-st-venge-mdf-venge.jpg"
  },
  {
    id: 4,
    thumb: "https://img.freepik.com/premium-photo/brown-wood-texture-with-natural-patterns_324016-240.jpg",
    full: "https://slavnie.ru/upload/iblock/5d9/umxgiy28tv4sib1zknz6wan5ont82w4r/vkhodnaya_dver_bronya_piano_s_zerkalom.png"
  }
];

const ProductCard = () => {
  const [isInterior, setIsInterior] = useState(false);
  const [activeExt, setActiveExt] = useState(0);
  const [activeMdf, setActiveMdf] = useState(0);

  // Ссылка для режима "Интерьер" (можно менять динамически, если нужно)
  const interiorImage = "https://afinadveri.ru/images/000labirint/000labpiano/piano-07-beloederevo.jpg";

  return (
    <div className="card-container">
      {/* ЛЕВАЯ ЧАСТЬ */}
      <div className="left-side">
        <div className="image-main-frame">
          <img 
            // Защита: если по какой-то причине индекса нет, показываем 0-ю дверь
            src={isInterior ? interiorImage : (doorStyles[activeExt]?.full || doorStyles[0].full)} 
            alt="Дверь" 
            className="main-door-img" 
            style={{ 
              maxHeight: '90%', 
              objectFit: 'contain',
              transition: '0.4s ease-in-out' 
            }}
          /> 
          <div className="orange-pd-badge">PD</div>
          <div className="brand-label">LABIRINT</div>
        </div>
        
        <div className="toggle-container">
          <span className={!isInterior ? 'active-text' : ''}>Инфо</span>
          <div className={`custom-switch ${isInterior ? 'on' : ''}`} onClick={() => setIsInterior(!isInterior)}>
            <div className="switch-circle">{isInterior && <Check size={10} color="white" />}</div>
          </div>
          <span className={isInterior ? 'active-text' : ''}>Интерьер</span>
        </div>
      </div>

      {/* ПРАВАЯ ЧАСТЬ */}
      <div className="right-side">
        <h1>Cappuccino Veralinga 205*86 Правая</h1>
        
        <div className="sku-line">
          <span>Артикул: 082834234</span>
          <span className="stock-label"><Check size={14} /> В наличии</span>
        </div>

        {/* Селектор размера (теперь рабочий) */}
        <div className="input-group">
          <label className="group-label">Размер блока</label>
          <div className="select-box-wrapper">
            <select className="custom-select">
              <option>800x2050мм</option>
              <option>900x2050мм</option>
              <option>1000x2050мм</option>
            </select>
            <ChevronDown className="select-icon" />
          </div>
        </div>

        {/* Секция: Внешняя отделка (Кнопки выбора цвета) */}
        <div className="config-group">
          <label className="group-label">ВНЕШНЯЯ ОТДЕЛКА</label>
          <div className="swatch-list">
            {doorStyles.map((item, i) => (
              <div 
                key={i} 
                className={`swatch-item ${activeExt === i ? 'active' : ''}`}
                onClick={() => {
                  setActiveExt(i);
                  setIsInterior(false); // Принудительно выключаем интерьер, чтобы увидеть смену цвета
                }}
                style={{
                  backgroundImage: `url(${item.thumb})`,
                  backgroundSize: 'cover',
                  backgroundColor: '#eee'
                }}
              >
                {activeExt === i && (
                  <div className="swatch-check">
                    <Check size={10} color="white" />
                  </div>
                )}
              </div>
            ))}
            <div className="swatch-more">+15</div>
          </div>
        </div>

        {/* Секция: Форма МДФ панели */}
        <div className="config-group">
          <label className="group-label">ФОРМА МДФ ПАНЕЛИ</label>
          <div className="swatch-list">
            {[
              "https://media.istockphoto.com/id/486928766/ru/wood-texture-grey.jpg?s=612x612&w=0&k=20&c=3soqrzyK9EbPUJg19vfonkTjlp4DwnBcM_RuHrdl1Pc=",
              "https://goldentile.com.ua/image/catalog/stogage/935/wood-mood-gray-200x650x7-1.jpg",
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbEdMq76l3lrGDBsE2_M2dRwFBSG9m9yn6Gw&s",
              "https://plitka-vsem.ru/files/keram_plitka/global-tile/urban_wood/gt154vg_1.jpg",
              "https://cronafloor-spc.ru/image/catalog/laminat/new/wood/dub-serebro/dub-serebristyj_04.jpg"
            ].map((imgUrl, i) => (
              <div 
                key={i} 
                className={`swatch-item ${activeMdf === i ? 'active' : ''}`}
                onClick={() => setActiveMdf(i)}
                style={{
                  backgroundImage: `url(${imgUrl})`,
                  backgroundSize: 'cover',
                  backgroundColor: '#eee'
                }}
              >
                {activeMdf === i && (
                  <div className="swatch-check">
                    <Check size={10} color="white" />
                  </div>
                )}
              </div>
            ))}
            <div className="swatch-more">+15</div>
          </div>
        </div>

        {/* Кнопки действий */}
        <div className="action-buttons" style={{ marginTop: '20px' }}>
          <button className="add-to-cart" onClick={() => alert('Добавлено в корзину!')}>
            <ShoppingCart size={18} /> В корзину
          </button>
          <button className="fast-buy" onClick={() => alert('Заявка отправлена!')}>
            Купить в 1 клик
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;