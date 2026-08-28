import React from 'react';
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

const Home = () => {
  return (
    <main className="wrapper">
      <Hero />
      <About />
      <FeaturedTours />
      <Gallery />
      <Testimonial />
      <Journal />
      <Contact />
      <Footer />
    </main>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/treks" element={<TreksPage />} />
        <Route path="/treks/:slug" element={<TrekDetailPage />} />
      </Routes>
    </Router>
  );
}

export default App;
