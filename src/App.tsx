import { memo } from 'react';
import Header from './app/componets/header';
import Hero from './app/componets/hero';
import Product from './app/componets/product';
import About from './app/componets/about';
import Contact from './app/componets/contact';
import Footer from './app/componets/footer';
import "./app/i18n"; 

const App = () => {

  return (
    <div>

      <Header />
      <Hero />
      <Product />
      <About />
      <Contact />
      <Footer />
    </div>
  );
};

export default memo(App);