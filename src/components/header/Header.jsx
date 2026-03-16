import React, { useState } from 'react';
import { MapPin, Phone, Search } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [address, setAddress] = useState('г. Бишкек, ул. ');
  const [phone, setPhone] = useState('+996 (708) 057-678');

  return (
    <header className="main-header">
      {/* Верхняя часть хедера */}
      <div className="header-top">
        <div className="logo-section">
          <div className="logo-icon">
            {[1, 2, 3].map((i) => <span key={i} className="bar"></span>)}
          </div>
          <h1 className="logo-text">Doors.<span className="highlight">Kg</span></h1>
          <p className="slogan">Межкомнатные, входные<br/>двери и фурнитура к ним</p>
        </div>

        <div className="info-section">
          <div className="info-item">
            <MapPin size={20} className="icon" />
            <input 
              type="text" 
              value={address} 
              onChange={(e) => setAddress(e.target.value)} 
              className="editable-input"
            />
          </div>
          
          <div className="info-item">
            <div className="phone-circle">
              <Phone size={18} fill="white" color="white" />
            </div>
            <div className="phone-details">
              <span className="label">Звоните прямо сейчас:</span>
              <input 
                type="text" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)} 
                className="editable-input phone-number"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Нижняя часть - Навигация */}
      <nav className="header-nav">
        <ul className="nav-links">
          <li>Входные двери</li>
          <li>Межкомнатные двери</li>
          <li>Фурнитура</li>
          <li>Оплата</li>
          <li>Доставка и гарантия</li>
          <li>О магазине</li>
        </ul>
        <div className="search-box">
          <input type="text" placeholder="Поиск" />
          <Search size={18} className="search-icon" />
        </div>
      </nav>
    </header>
  );
};

export default Header;