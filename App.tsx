import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import SearchPage from './pages/Search';
import TechnicianProfile from './pages/TechnicianProfile';
import Architecture from './pages/Architecture';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/technician/:id" element={<TechnicianProfile />} />
            <Route path="/architecture" element={<Architecture />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;