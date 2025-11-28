import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu, X, Search, User, ChevronRight, Trash2, MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';
import { useCart } from '../CartContext';
import { motion, AnimatePresence } from 'framer-motion';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const { cart, isCartOpen, toggleCart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  const isCheckout = location.pathname === '/checkout';

  const navLinks = [
    { name: 'Shop Lenses', path: '/shop' },
    { name: 'About Visionique', path: '/about' },
    { name: 'Offers', path: '/offers' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-vision-navy">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isMobileMenuOpen ? 'bg-white' : 'glass-panel'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="text-2xl font-heading font-bold tracking-wide text-vision-navy z-50 relative">
              VISIONIQUE<span className="text-vision-blue">.</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-sm font-medium text-vision-navy/70 hover:text-vision-navy transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Icons */}
            <div className="hidden md:flex items-center space-x-6">
              <button className="text-vision-navy/70 hover:text-vision-navy"><Search size={20} /></button>
              <Link to="/track-order" className="text-vision-navy/70 hover:text-vision-navy text-xs font-semibold uppercase tracking-wider">Track Order</Link>
              <button onClick={toggleCart} className="relative text-vision-navy hover:text-vision-blue transition-colors">
                <ShoppingBag size={22} />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-vision-blue text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button className="md:hidden z-50" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-0 left-0 w-full h-screen bg-white flex flex-col items-center justify-center space-y-8 md:hidden"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xl font-medium text-vision-navy"
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/track-order" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-medium text-vision-navy">Track Order</Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleCart}
              className="fixed inset-0 bg-vision-navy/20 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
            >
              <div className="p-6 flex items-center justify-between border-b border-gray-100">
                <h2 className="text-xl font-heading font-bold text-vision-navy">Your Cart ({cart.length})</h2>
                <button onClick={toggleCart} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="text-center pt-20">
                    <ShoppingBag size={48} className="mx-auto text-vision-grey mb-4" />
                    <p className="text-vision-grey">Your cart is empty.</p>
                    <button onClick={toggleCart} className="mt-4 text-vision-blue font-semibold hover:underline">Start Shopping</button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={`${item.id}-${item.selectedPower}`} className="flex gap-4">
                      <div className="w-20 h-20 bg-vision-ice rounded-xl overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-vision-navy">{item.name}</h3>
                        <div className="text-sm text-vision-grey mt-1 space-y-0.5">
                          <p>Power: {item.selectedPower}</p>
                          {item.selectedColor && <p>Color: {item.selectedColor}</p>}
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center space-x-3 bg-gray-50 rounded-lg px-2 py-1">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="text-vision-navy text-sm font-bold w-5 hover:text-vision-blue">-</button>
                            <span className="text-sm font-medium">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-vision-navy text-sm font-bold w-5 hover:text-vision-blue">+</button>
                          </div>
                          <p className="font-bold text-vision-navy">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-vision-grey hover:text-red-500 self-start">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-gray-100 bg-vision-light/30">
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between text-vision-grey">
                      <span>Subtotal</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-vision-navy font-bold text-lg">
                      <span>Total</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => { toggleCart(); navigate('/checkout'); }}
                    className="w-full bg-vision-navy text-white py-4 rounded-xl font-semibold hover:bg-vision-blue transition-colors flex items-center justify-center space-x-2"
                  >
                    <span>Proceed to Checkout</span>
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Footer - Hide on Checkout for cleaner look */}
      {!isCheckout && (
        <footer className="bg-white pt-20 pb-10 border-t border-vision-ice">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-5 space-y-6">
              <h3 className="text-2xl font-heading font-bold text-vision-navy">VISIONIQUE<span className="text-vision-blue">.</span></h3>
              <p className="text-vision-grey leading-relaxed max-w-sm">
                Redefining optical luxury with advanced technology and clinical precision. Experience the future of vision care today.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 rounded-full bg-vision-ice flex items-center justify-center text-vision-navy hover:bg-vision-blue hover:text-white transition-colors cursor-pointer"><Facebook size={18} /></div>
                <div className="w-10 h-10 rounded-full bg-vision-ice flex items-center justify-center text-vision-navy hover:bg-vision-blue hover:text-white transition-colors cursor-pointer"><Instagram size={18} /></div>
                <div className="w-10 h-10 rounded-full bg-vision-ice flex items-center justify-center text-vision-navy hover:bg-vision-blue hover:text-white transition-colors cursor-pointer"><Twitter size={18} /></div>
              </div>
            </div>

            <div className="md:col-span-3 space-y-6">
              <h4 className="font-bold text-vision-navy">Quick Links</h4>
              <ul className="space-y-3 text-vision-grey">
                <li><Link to="/about" className="hover:text-vision-blue transition-colors">About Us</Link></li>
                <li><Link to="/shop" className="hover:text-vision-blue transition-colors">Shop Lenses</Link></li>
                <li><Link to="/lens-guide" className="hover:text-vision-blue transition-colors">Lens Guide</Link></li>
                <li><Link to="/contact" className="hover:text-vision-blue transition-colors">Contact Support</Link></li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-6">
              <h4 className="font-bold text-vision-navy">Contact</h4>
              <ul className="space-y-4 text-vision-grey">
                <li className="flex items-start space-x-3">
                  <MapPin size={20} className="mt-0.5 text-vision-blue" />
                  <span>123 Innovation Dr, Suite 400<br />Silicon Valley, CA 94025</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone size={20} className="text-vision-blue" />
                  <span>+1 (800) 123-4567</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Mail size={20} className="text-vision-blue" />
                  <span>support@visionique.com</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-sm text-vision-grey">
            <p>&copy; 2024 VISIONIQUE Inc. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <span className="hover:text-vision-navy cursor-pointer">Privacy Policy</span>
              <span className="hover:text-vision-navy cursor-pointer">Terms of Service</span>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};
