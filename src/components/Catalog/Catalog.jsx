import React from 'react';
import './Catalog.css';
import { HiOutlineShoppingCart } from 'react-icons/hi'; 

const DOORS_DATA = [
  { id: 1, title: "Экошпон антивандальный 5С Венге черное стекло", price: "15 500", img: "https://www.kypi-dver.ru/thumb/2/guiYt7z4QRDHuvfLaXwqvA/600r600/d/2923647342.jpg" },
  { id: 2, title: "Экошпон антивандальный 5С Белый ясень", price: "15 500", img: "https://volga-doors.ru/wp-content/uploads/2017/06/5s_whitedub_matovoe.jpg" },
  { id: 3, title: "Экошпон антивандальный 5С Серый бетон", price: "15 500", img: "https://dveri64.ru/wp-content/uploads/2024/01/x2_santorini.png" },
];

const Catalog = () => {
  return (
    <div className="catalog-container">
      
      {/* --- НОВЫЙ БЛОК С КНОПКАМИ --- */}
      <div className="catalog-controls">
        <div className="sort-group">
          <span className="sort-label">Сортировать по:</span>
          <select className="sort-select">
            <option>Популярности</option>
            <option>Цене (дешевле)</option>
            <option>Цене (дороже)</option>
          </select>
        </div>

        <div className="view-switch">
          <button className="view-btn active">Двери</button>
          <button className="view-btn">Модели</button>
        </div>
      </div>
      {/* ----------------------------- */}

      <div className="catalog-grid">
        {DOORS_DATA.map((door) => (
          <div key={door.id} className="card">
            <div className="card__image-box">
              <img src={door.img} alt={door.title} />
              <div className="card__badge">PD</div>
            </div>

            <h3 className="card__title">{door.title}</h3>

            <div className="card__colors">
              <div className="color-swatch" style={{ background: '#2c2c2c' }}></div>
              <div className="color-swatch" style={{ background: '#e2e2e2' }}></div>
              <div className="color-swatch color-swatch--more">+15</div>
            </div>

            <div className="card__footer">
              <span className="card__price">{door.price} ₽</span>
              <button className="card__cart-btn">
                <HiOutlineShoppingCart size={24} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Catalog;