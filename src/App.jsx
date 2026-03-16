import React from 'react';
// Путь должен заходить в папку components, затем в папку header (с маленькой буквы, как у тебя)
import Header from "./components/header/Header"; 
// Путь в папку components, затем в maincontent
import MainContent from './components/maincontent/MainContent'; 
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      <MainContent />
      <footer style={{ 
        textAlign: 'center', 
        padding: '40px 0', 
        color: '#888', 
        fontSize: '12px',
        borderTop: '1px solid #eee',
        marginTop: '40px' 
      }}>
        © 2026 Двери КР. Все права защищены.
      </footer>
    </div>
  );
}

export default App;