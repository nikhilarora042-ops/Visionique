import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, Check, ShoppingBag, Plus, Minus, ShieldCheck, Truck } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { useCart } from '../CartContext';
import { motion } from 'framer-motion';

const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === Number(id));
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [selectedPower, setSelectedPower] = useState("-0.50");
  const [selectedColor, setSelectedColor] = useState(product?.colors ? product.colors[0] : undefined);
  const [activeTab, setActiveTab] = useState<'features' | 'reviews'>('features');

  if (!product) return <div className="min-h-screen flex items-center justify-center">Product not found</div>;

  const powers = Array.from({ length: 20 }, (_, i) => (-(i + 1) * 0.5).toFixed(2));

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image Section */}
          <div className="bg-vision-light rounded-[40px] p-8 flex items-center justify-center relative overflow-hidden h-[500px] lg:h-[600px]">
             <motion.img
                key={selectedColor}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover rounded-2xl shadow-lg mix-blend-multiply"
             />
             <div className="absolute bottom-8 left-0 right-0 flex justify-center space-x-4">
                {/* Thumbnails placeholder */}
                <div className="w-2 h-2 rounded-full bg-vision-navy"></div>
                <div className="w-2 h-2 rounded-full bg-vision-grey/50"></div>
                <div className="w-2 h-2 rounded-full bg-vision-grey/50"></div>
             </div>
          </div>

          {/* Details Section */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-vision-ice text-vision-blue text-xs font-bold rounded-full uppercase tracking-wider">{product.category}</span>
                <div className="flex items-center text-yellow-400 text-sm">
                    <Star size={14} fill="currentColor" />
                    <span className="text-vision-grey ml-1">{product.rating} ({product.reviews} reviews)</span>
                </div>
              </div>
              <h1 className="text-4xl font-heading font-bold text-vision-navy mb-2">{product.name}</h1>
              <p className="text-2xl font-bold text-vision-blue">${product.price.toFixed(2)} <span className="text-sm text-vision-grey font-normal">/ box</span></p>
            </div>

            <p className="text-vision-grey leading-relaxed">{product.description}</p>

            <div className="space-y-6 border-t border-b border-gray-100 py-6">
                {/* Color Selection */}
                {product.colors && (
                    <div>
                        <h4 className="font-semibold text-vision-navy mb-3">Select Shade</h4>
                        <div className="flex gap-3">
                            {product.colors.map(color => (
                                <button
                                    key={color}
                                    onClick={() => setSelectedColor(color)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedColor === color ? 'bg-vision-navy text-white shadow-lg' : 'bg-gray-50 text-vision-navy hover:bg-gray-100'}`}
                                >
                                    {color}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Power Selection */}
                <div>
                    <h4 className="font-semibold text-vision-navy mb-3">Power (SPH)</h4>
                    <select
                        value={selectedPower}
                        onChange={(e) => setSelectedPower(e.target.value)}
                        className="w-full md:w-1/2 p-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-vision-blue/20 cursor-pointer"
                    >
                        {powers.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                </div>

                {/* Quantity */}
                <div>
                    <h4 className="font-semibold text-vision-navy mb-3">Quantity</h4>
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center bg-gray-50 rounded-xl p-1">
                            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-white rounded-lg transition-colors"><Minus size={16} /></button>
                            <span className="w-12 text-center font-bold text-vision-navy">{quantity}</span>
                            <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-white rounded-lg transition-colors"><Plus size={16} /></button>
                        </div>
                        <span className="text-sm text-vision-grey">Total: <strong className="text-vision-navy">${(product.price * quantity).toFixed(2)}</strong></span>
                    </div>
                </div>
            </div>

            <div className="flex gap-4">
                <button
                    onClick={() => addToCart(product, selectedPower, quantity, selectedColor)}
                    className="flex-1 bg-vision-navy text-white py-4 rounded-xl font-bold text-lg hover:bg-vision-blue transition-all duration-300 shadow-lg hover:shadow-glow flex items-center justify-center gap-2"
                >
                    <ShoppingBag size={20} /> Add to Cart
                </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm text-vision-grey">
                <div className="flex items-center gap-2"><Truck size={18} className="text-vision-blue"/> Free Shipping over $50</div>
                <div className="flex items-center gap-2"><ShieldCheck size={18} className="text-vision-blue"/> 100% Authentic</div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-20">
            <div className="flex border-b border-gray-200 mb-8">
                <button
                    onClick={() => setActiveTab('features')}
                    className={`pb-4 px-6 font-semibold text-lg transition-colors ${activeTab === 'features' ? 'text-vision-navy border-b-2 border-vision-navy' : 'text-vision-grey hover:text-vision-navy'}`}
                >
                    Key Features
                </button>
                <button
                    onClick={() => setActiveTab('reviews')}
                    className={`pb-4 px-6 font-semibold text-lg transition-colors ${activeTab === 'reviews' ? 'text-vision-navy border-b-2 border-vision-navy' : 'text-vision-grey hover:text-vision-navy'}`}
                >
                    Reviews ({product.reviews})
                </button>
            </div>

            {activeTab === 'features' ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {product.features.map((feature, idx) => (
                        <div key={idx} className="p-6 bg-vision-light rounded-2xl flex items-start gap-4">
                            <div className="mt-1 p-1 bg-vision-blue rounded-full text-white"><Check size={12} /></div>
                            <div>
                                <h4 className="font-bold text-vision-navy">{feature}</h4>
                                <p className="text-sm text-vision-grey mt-1">Designed for optimal performance.</p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-10 text-vision-grey bg-gray-50 rounded-2xl">
                    <p>Reviews coming soon. Rated {product.rating}/5 stars.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
