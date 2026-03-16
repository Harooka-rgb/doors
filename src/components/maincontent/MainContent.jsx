import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './MainContent.css';

const slides = [
  {
    id: 1,
    title: "БОЛЬШИЕ СКИДКИ",
    description: "Мебель из массива дерева на заказ",
    price: "145 999 ₽",
    discount: "25%",
    // СЮДА ВСТАВЛЯЙ ССЫЛКУ НА КАРТИНКУ БАННЕРА
    img: "https://woodcraftstudio.ru/wa-data/public/shop/themes/incart/img/slider/slide_1.jpg?v1743664736" 
  },
  {
    id: 2,
    title: "НОВИНКИ",
    description: "Обновление коллекции стальных дверей повышенной прочности",
    price: "от 45 000 ₽",
    discount: "NEW",
    img: "https://sosdienests.lv/content/met%C4%81la_durvis_m%C4%81jai.png" 
  }
];

const MainContent = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <main className="content-wrapper">
      {/* Секция Баннера */}
      <section 
        className="banner-slider" 
        style={{ 
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.8) 30%, transparent), url(${slides[currentSlide].img})`,
          backgroundColor: '#f0f0f0' // цвет пока нет картинки
        }}
      >
        <button className="nav-btn prev" onClick={prevSlide}><ChevronLeft /></button>
        
        <div className="slide-content">
          <div className="slide-info">
            <h2 className="slide-title">{slides[currentSlide].title}</h2>
            <p className="slide-desc">{slides[currentSlide].description}</p>
            <div className="slide-footer">
              <span className="price">{slides[currentSlide].price}</span>
              <button className="more-btn">Подробнее <ChevronRight size={16} /></button>
            </div>
          </div>
          <div className="badge">{slides[currentSlide].discount}</div>
        </div>

        <button className="nav-btn next" onClick={nextSlide}><ChevronRight /></button>

        <div className="dots">
          {slides.map((_, idx) => (
            <span 
              key={idx} 
              className={`dot ${idx === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(idx)}
            ></span>
          ))}
        </div>
      </section>

      {/* Секция Категорий */}
      <section className="categories-section">
        <h2 className="section-title">Каталог дверей</h2>
        <div className="categories-grid">
          {/* КАРТОЧКА 1 */}
          <div className="category-card">
            <img src="https://belwooddoors.ru/upload/resize_cache/iblock/951/285_360_2/ge2mo14w7xnejdhew48p4gpriye4t1np.jpg" alt="Межкомнатные" className="cat-img" />
            <div className="card-overlay"><h3>Межкомнатные двери</h3></div>
          </div>
          {/* КАРТОЧКА 2 */}
          <div className="category-card">
            <img src="https://lalafo.kg/_next/image?url=https%3A%2F%2Fimg5.lalafo.com%2Fi%2Fposters%2Fapi%2F3d%2F36%2F73%2Fvhodnye-dveri-s-dekorativnymi-panelami-i-ostekleniem-id-74762693-866396340.jpeg&w=384&q=75" alt="Стальные" className="cat-img" />
            <div className="card-overlay"><h3>Стальные двери</h3></div>
          </div>
          {/* КАРТОЧКА 3 */}
          <div className="category-card">
            <img src="https://dvery-pro.ru/images/razdvig/stati/6167affea2e96cb4430a1b90fa57b34e0e1dbf00_900.jpg" alt="Раздвижные" className="cat-img" />
            <div className="card-overlay"><h3>Раздвижные двери</h3></div>
          </div>
          {/* КАРТОЧКА 4 */}
          <div className="category-card">
            <img src="https://st49.stpulscen.ru/images/product/270/044/637_original.jpg" alt="Стеклянные" className="cat-img" />
            <div className="card-overlay"><h3>Стеклянные двери</h3></div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default MainContent;