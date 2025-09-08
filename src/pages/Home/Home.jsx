import React from 'react';
import Header from '../../components/Header/Header';
import Hero from '../../components/Hero/Hero';
import Offers from '../../components/Offers/Offers';
import Footer from '../../components/Footer/Footer';
import FloatingContactButton from '../../components/FloatingContactButton/FloatingContactButton';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <Header />
      <Hero />
      <Offers />
      <Footer />
      <FloatingContactButton />
    </div>
  );
};

export default Home;

