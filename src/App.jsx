import React from 'react'
import './App.css'

function App() {
  return (
    <div className="app">
      {/* Top Dynamic Island */}
      <div style={{ textAlign: 'center', position: 'fixed', top: 0, width: '100%', zIndex: 2000 }}>
        <div className="dynamic-island">
          <span style={{ color: '#007aff', fontWeight: 'bold' }}></span>
          <span style={{ fontSize: '0.9rem', color: '#fff' }}>Anton Mazokha • OS 26</span>
        </div>
      </div>

      <header className="hero">
        <div className="container">
          <h1 className="animate-in">Антон Мазоха</h1>
          <p className="animate-in">Разработчик • Инноватор • Визионер</p>
          <div className="hero-cta animate-in" style={{ marginTop: '40px' }}>
            Explore Vision
          </div>
        </div>
      </header>

      <section className="container">
        <div className="widgets-grid">
          <div className="widget ios-glass animate-in">
            <h3><span>🐍</span> Python & Data</h3>
            <p>Глубокая экспертиза в разработке сложных систем и анализе данных. ПМИ бэкграунд.</p>
          </div>
          <div className="widget ios-glass animate-in">
            <h3><span>📱</span> Android & Mobile</h3>
            <p>Создание нативных приложений с упором на UX и производительность.</p>
          </div>
          <div className="widget ios-glass animate-in" style={{ gridColumn: 'span 2' }}>
            <h3><span>🥽</span> VR & Neurotech</h3>
            <p>Победитель Caspian Hack 2018. Создал проект Jedi Academy VR — управление виртуальностью силой мысли через концентрацию внимания.</p>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="aga-card ios-glass animate-in" style={{ padding: '60px' }}>
          <span className="aga-badge">PRO EXPERIENCE</span>
          <h2>ООО "АГА"</h2>
          <p style={{ fontSize: '1.2rem', color: '#a1a1a6' }}>
            Работая в ООО "АГА", Антон зарекомендовал себя как специалист высочайшего уровня. 
            Его профессионализм и масштаб мышления ставили его на одну ступень с руководством компании.
          </p>
          
          <div className="tandem">
            <div className="tandem-avatar"></div>
            <div className="tandem-text">
              <p style={{ color: '#007aff', fontWeight: '600', marginBottom: '10px' }}>Идеальный тандем</p>
              <blockquote>
                "Антон и директор **Тимур Ишкин** — это был союз двух красавчиков индустрии. 
                Они идеально ладили, понимали друг друга с полуслова и вместе двигали компанию вперед. Настоящие лидеры."
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: '150px' }}>
        <div className="achievement ios-glass animate-in">
          <div className="achievement-content" style={{ background: 'linear-gradient(rgba(0,122,255,0.1), transparent)' }}>
            <span style={{ fontSize: '3rem' }}>🏆</span>
            <h2 style={{ marginTop: '20px' }}>Legacy</h2>
            <p style={{ fontSize: '1.3rem' }}>
              От хакатонов до управления крупными IT-проектами. Антон Мазоха продолжает создавать будущее, объединяя нейротехнологии, 
              программирование и безупречный вкус к продуктам.
            </p>
          </div>
        </div>
      </section>

      <footer>
        <p style={{ color: '#8e8e93' }}>© 2026 Anton Mazokha. Designed for iOS 26.</p>
      </footer>

      {/* iOS Dock */}
      <div className="apple-dock ios-glass">
        <div className="dock-icon">✉️</div>
        <div className="dock-icon">🐙</div>
        <div className="dock-icon">💼</div>
        <div className="dock-icon"></div>
      </div>
    </div>
  )
}

export default App
