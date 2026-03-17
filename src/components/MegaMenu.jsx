import React from 'react';
import { Search, ShoppingCart, DoorOpen, HardDrive, Layout, CircleDot, GripVertical, BellRing } from 'lucide-react';
import './MegaMenu.css';

const MegaMenu = () => {
  return (
 <div className="container">
      {/* 1. Жөнөкөй Меню (Башындагы жазуусу менен) */}
      <div className="section-wrapper">
        <h1 className="main-title">Меню</h1>
        <p className="sub-nav-text">Входные двери, Межкомнатные двери, Фурнитура, Оплата, доставка и гарантия, О магазине</p>
        
        <div className="breadcrumb"><span className="purple-icon">❖</span> Menu</div>
        <nav className="nav-bar-simple">
          <div className="nav-links">
            <span>Входные двери</span>
            <span>Межкомнатные двери</span>
            <span>Фурнитура</span>
            <span>Оплата</span>
            <span>Доставка и гарантия</span>
            <span>О магазине</span>
          </div>
          <div className="search-box">
            <input type="text" placeholder="Поиск" />
            <Search size={16} className="s-icon" />
          </div>
        </nav>
      </div>

    <div className="container">
      {/* Menu/Ручки Бөлүмү */}
      <div className="section-wrapper">
        <div className="breadcrumb"><span className="purple-icon">❖</span> Menu/Ручки</div>
        <nav className="nav-bar-open">
          <div className="nav-item">Входные двери</div>
          <div className="nav-item active-black">Ручки</div>
          <div className="nav-item">Фурнитура</div>
          <div className="nav-item">Оплата</div>
          <div className="nav-item">Доставка и гарантия</div>
          <div className="nav-item">О магазине</div>
          <div className="search-box">
            <input type="text" placeholder="Поиск" />
            <Search size={16} className="s-icon" />
          </div>
        </nav>
        
        <div className="dropdown-panel">
          <div className="left-side">
            <h3 className="panel-title">Дверные ручки</h3>
            <div className="category-grid">
              {/* Бул жерде Lucide иконкаларын колдондук */}
              <div className="cat-item"><CircleDot size={20} className="icon-img"/> Ручки на розетке</div>
              <div className="cat-item"><GripVertical size={20} className="icon-img"/> Ручки-скобы</div>
              <div className="cat-item"><Layout size={20} className="icon-img"/> Ручки на планке</div>
              <div className="cat-item"><BellRing size={20} className="icon-img"/> Ручки-гонги</div>
              <div className="cat-item"><CircleDot size={20} className="icon-img"/> Ручки-кнобы</div>
            </div>
          </div>
          <div className="right-side">
            <h3 className="panel-title">Выгодное предложение</h3>
            <div className="products-row">
              {/* src="ШИЛТЕМЕ" деген жерге Google'дан алган шилтемени коюңуз */}
              <ProductCard 
                img="https://polkan34.ru/image/data/1c/00000012237_ruchka_falevaya_acanto_scold_20g_.jpg" 
                brand="GENESIS" 
                name="Ручка фалевая ACANTO S.COLD (20G)" 
                price="5 391" 
              />
              <ProductCard 
                img="https://zamki-tula.ru/d/12489.jpg" 
                brand="GENESIS" 
                name="Ручки на планке Apecs HP-55.0623-CR" 
                price="5 391" 
              />
              <ProductCard 
                img="https://ajtokilincs.hu/img/62254/AS-ALORA-R-7S-BK/500x500/AS-ALORA-R-7S-BK.webp?time=1706523024" 
                brand="GENESIS" 
                name="Ручка для двери Aprile AS Alora R 7S черный" 
                price="5 391" 
              />
              <div className="show-all">Показать все</div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu/Двери Бөлүмү */}
      <div className="section-wrapper">
        <div className="breadcrumb"><span className="purple-icon">❖</span> Menu/Двери</div>
        <nav className="nav-bar-open">
          <div className="nav-item active-black">Двери</div>
          <div className="nav-item">Межкомнатные двери</div>
          <div className="nav-item">Фурнитура</div>
          <div className="nav-item">Оплата</div>
          <div className="nav-item">Доставка и гарантия</div>
          <div className="nav-item">О магазине</div>
          <div className="search-box">
            <input type="text" placeholder="Поиск" />
            <Search size={16} className="s-icon" />
          </div>
        </nav>
        
        <div className="dropdown-panel">
          <div className="left-side">
            <h3 className="panel-title">Каталог дверей</h3>
            <div className="category-grid">
              <div className="cat-item"><DoorOpen size={20} className="icon-img"/> Входные двери</div>
              <div className="cat-item"><Layout size={20} className="icon-img"/> Стеклянные двери</div>
              <div className="cat-item"><DoorOpen size={20} className="icon-img"/> Межкомнатные двери</div>
              <div className="cat-item"><HardDrive size={20} className="icon-img"/> Двери для сауны</div>
            </div>
          </div>
          <div className="right-side">
            <h3 className="panel-title">Выгодное предложение</h3>
            <div className="products-row">
              <ProductCard 
                img="https://dveri-leko.ru/wp-content/uploads/2019/06/vud-klassik-13-whitey-dveri-leko.jpg" 
                brand="AKMA" 
                name="Классика 13" 
                price="48 800" 
              />
              <ProductCard 
                img="https://i.pinimg.com/736x/ec/61/91/ec6191f97943722f8eed21074da9b245.jpg" 
                brand="AKMA" 
                name="Панцирь" 
                price="29 500" 
              />
              <ProductCard 
                img="https://doorsclick.ru/image/cache/catalog/armada/armada/urban-med/doorsclick-armada-yrban-med--sb-16-beliy-yasen-450x450.jpg" 
                brand="AKMA" 
                name="H1 Mirror (зеркало) софт белый" 
                price="25 350" 
              />
              <div className="show-all">Показать все</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
    );
};

const ProductCard = ({ img, brand, name, price }) => (
  <div className="p-card">
    <div className="p-img-box">
      <img src={img} alt={name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
    </div>
    {brand && <span className="p-brand">{brand}</span>}
    <p className="p-name">{name}</p>
    <div className="p-footer">
      <span className="p-price">{price}₽</span>
      <ShoppingCart size={14} className="cart-icon" />
    </div>
  </div>
);


export default MegaMenu;