import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Content from './pages/Content';
import Menu from './pages/Menu';
import Contact from './pages/Contact';

function App() {
  const [showLangModal, setShowLangModal] = useState(true);
  const [selectedLang, setSelectedLang] = useState('');

  const handleLangSelect = (lang: string) => {
    setSelectedLang(lang);
    setShowLangModal(false);
  };

  return (
    <Router>
      {showLangModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Select Language</h2>
            <button onClick={() => handleLangSelect('en')}>English</button>
            <button onClick={() => handleLangSelect('it')}>Italiano</button>
          </div>
        </div>
      )}
      <Header />
      <main style={{ marginTop: '100px', marginBottom: '70px' }}>
        <Routes>
          <Route path="/" element={<Content />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
