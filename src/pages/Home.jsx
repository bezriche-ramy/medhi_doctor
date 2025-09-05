import React from 'react';
import Hero from '../components/Hero.jsx';
import Services from '../components/Services.jsx';
import About from '../components/About.jsx';
import Doctors from '../components/Doctors.jsx';
import Testimonials from '../components/Testimonials.jsx';

const Home = () => {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <Doctors />
      <Testimonials />
    </>
  );
};

export default Home;
