import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';

// Components
import Hero from './components/Hero';
import About from './components/About';
import FeaturedTours from './components/FeaturedTours';
import Gallery from './components/Gallery';
import Testimonial from './components/Testimonial';
import Journal from './components/Journal';
import Contact from './components/Contact';
import Footer from './components/Footer';
import TreksPage from './components/TreksPage';
import TrekDetailPage from './components/TrekDetailPage';
import Login from './components/Login';
import Signup from './components/Signup';
import { AuthProvider } from './context/AuthContext';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <main className="wrapper">
      <Hero searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <About />
      <FeaturedTours />
      <Gallery searchQuery={searchQuery} />
      <Testimonial />
      <Journal />
      <Contact />
      <Footer />
    </main>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/treks" element={<TreksPage />} />
          <Route path="/treks/:slug" element={<TrekDetailPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
