// src/App.jsx

import { useState } from 'react';
import Header from './components/Header';
import UserCard from './components/UserCard';
import Counter from './components/Counter';
import UserList from './components/UserList';
import ApiUsers from './components/ApiUsers';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);

 const toggleDarkMode = () => {
  setDarkMode(!darkMode);
  
  if (!darkMode) {
    // Mode sombre ACTIVÉ
    document.body.style.backgroundColor = '#1a1a2e';
    document.body.style.color = '#ffffff';
    
    // Changer la couleur de TOUTES les cartes
    const allCards = document.querySelectorAll('.user-card, [class*="card"], .api-user-card');
    allCards.forEach(card => {
      card.style.backgroundColor = '#2d2d44';
      card.style.color = '#ffffff';
      card.style.borderColor = '#64b5f6';
    });
    
    // Changer la couleur des sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
      section.style.backgroundColor = 'rgba(255,255,255,0.1)';
      section.style.color = '#ffffff';
    });
  } else {
    // Mode sombre DÉSACTIVÉ (mode clair)
    document.body.style.backgroundColor = '#ffffff';
    document.body.style.color = '#000000';
    
    // Restaurer les couleurs normales des cartes
    const allCards = document.querySelectorAll('.user-card');
    allCards.forEach(card => {
      card.style.backgroundColor = '';
      card.style.color = '#000000';
    });
    
    // Restaurer les sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
      section.style.backgroundColor = '';
      section.style.color = '#000000';
    });
  }
};

  return (
    <div className="app-container">
      <button onClick={toggleDarkMode} className="dark-mode-btn">
        {darkMode ? '☀️ Mode Clair' : '🌙 Mode Sombre'}
      </button>
      <Header />
      
      <div className="container">
        <section className="section">
          <h2>🎴 Profils utilisateurs</h2>
          <div className="cards-container">
            <UserCard name="Ali" email="ali@email.com" city="Casablanca" phone="06 12 34 56 78" />
            <UserCard name="Sara" email="sara@email.com" city="Rabat" phone="06 98 76 54 32" />
            <UserCard name="Karim" email="karim@email.com" city="Tanger" phone="06 55 55 55 55" />
          </div>
        </section>

        <section className="section">
          <Counter />
        </section>

        <section className="section">
          <UserList />
        </section>

        <section className="section">
          <ApiUsers />
        </section>
      </div>

      <footer className="footer">
        <p>© 2025 Mini User Manager - TP React.js</p>
      </footer>
    </div>
  );
}

export default App;