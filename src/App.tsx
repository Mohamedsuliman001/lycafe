import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Order from './pages/Order';
import Contact from './pages/Contact';
import Delivery from './pages/Delivery';
import Testimonials from './components/ui/Testimonials';
import CTA from './components/ui/CTA';
import './i18n';

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Layout>
          <Routes>
            <Route path="/" element={
              <div className="flex flex-col">
                <section id="home"><Home /></section>
                {/* Home already contains Stats, Featured, Multimedia, etc. I'll just keep it like that or move sections. */}
                {/* If I keep Home as is, I should check if I should insert other pages into it. */}
                <section id="about" className="border-t border-white/5"><About /></section>
                <section id="gallery" className="border-t border-white/5"><Gallery /></section>
                <section id="delivery" className="border-t border-white/5"><Delivery /></section>
                <section id="contact" className="border-t border-white/5"><Contact /></section>
                <Testimonials />
                <CTA />
              </div>
            } />
            <Route path="/order" element={<Order />} />
          </Routes>
        </Layout>
      </CartProvider>
    </BrowserRouter>
  );
}
