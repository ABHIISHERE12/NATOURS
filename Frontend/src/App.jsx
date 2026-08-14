import React from 'react';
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

function App() {
  return (
    <>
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
    </>
  );
}

export default App;
