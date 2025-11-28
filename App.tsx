import React from 'react';
import { HashRouter as Router, Routes, Route, ScrollRestoration } from 'react-router-dom';
import { CartProvider } from './CartContext';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductPage from './pages/ProductPage';
import Checkout, { OrderSuccess } from './pages/Checkout';
import { About, Contact, TrackOrder } from './pages/InfoPages';

// Placeholder components for pages not fully detailed in this response due to length
const Offers = () => <div className="pt-32 text-center text-vision-navy text-2xl font-bold">Exclusive Offers Coming Soon</div>;
const LensGuide = () => <div className="pt-32 text-center text-vision-navy text-2xl font-bold">Lens Guide & Fit Test</div>;

function App() {
  return (
    <CartProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/success" element={<OrderSuccess />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/track-order" element={<TrackOrder />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/lens-guide" element={<LensGuide />} />
          </Routes>
        </Layout>
      </Router>
    </CartProvider>
  );
}

export default App;
