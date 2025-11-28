import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter, Star, ChevronDown } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

const Shop: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<number>(100);

  const categories = ['All', 'Daily', 'Monthly', 'Colored', 'Toric', 'Fashion'];

  const filteredProducts = PRODUCTS.filter(product => {
    const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory;
    const priceMatch = product.price <= priceRange;
    return categoryMatch && priceMatch;
  });

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-vision-light py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-heading font-bold text-vision-navy mb-4">Shop Premium Lenses</h1>
          <div className="flex items-center text-sm text-vision-grey space-x-2">
            <Link to="/" className="hover:text-vision-blue">Home</Link>
            <span>/</span>
            <span className="text-vision-navy font-medium">Shop</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Sidebar Filters */}
        <div className="hidden md:block space-y-8 sticky top-24 self-start">
          <div className="flex items-center gap-2 text-vision-navy font-bold text-lg border-b border-gray-100 pb-4">
            <Filter size={20} /> Filters
          </div>

          <div>
            <h3 className="font-semibold text-vision-navy mb-4">Category</h3>
            <div className="space-y-3">
              {categories.map(cat => (
                <label key={cat} className="flex items-center space-x-3 cursor-pointer group">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${selectedCategory === cat ? 'border-vision-blue' : 'border-gray-300'}`}>
                    {selectedCategory === cat && <div className="w-2 h-2 rounded-full bg-vision-blue" />}
                  </div>
                  <input
                    type="radio"
                    name="category"
                    className="hidden"
                    onChange={() => setSelectedCategory(cat)}
                  />
                  <span className={`${selectedCategory === cat ? 'text-vision-blue' : 'text-vision-grey'} group-hover:text-vision-blue transition-colors`}>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-vision-navy mb-4">Price Range</h3>
            <input
              type="range"
              min="0"
              max="100"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-vision-blue"
            />
            <div className="flex justify-between text-sm text-vision-grey mt-2">
              <span>$0</span>
              <span>Max: ${priceRange}</span>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="md:col-span-3">
            <div className="flex justify-between items-center mb-8">
                <p className="text-vision-grey">Showing <span className="font-bold text-vision-navy">{filteredProducts.length}</span> results</p>
                <div className="flex items-center gap-2 text-sm font-medium text-vision-navy cursor-pointer">
                    Sort by: Featured <ChevronDown size={16} />
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                    <Link to={`/product/${product.id}`} key={product.id} className="group flex flex-col">
                        <div className="bg-vision-light rounded-2xl p-6 relative overflow-hidden mb-4 transition-all duration-300 hover:shadow-soft border border-transparent hover:border-vision-ice">
                             <div className="aspect-square relative flex items-center justify-center">
                                <img src={product.image} alt={product.name} className="object-cover w-full h-full rounded-xl group-hover:scale-105 transition-transform duration-500" />
                             </div>
                             {product.isNew && <span className="absolute top-4 left-4 bg-vision-navy text-white text-[10px] font-bold px-2 py-1 rounded">NEW</span>}
                        </div>
                        <h3 className="text-lg font-bold text-vision-navy group-hover:text-vision-blue transition-colors">{product.name}</h3>
                        <div className="flex items-center gap-1 text-sm text-vision-grey mb-2">
                            <Star size={14} fill="#FFC107" className="text-yellow-400" />
                            <span>{product.rating} ({product.reviews})</span>
                        </div>
                        <div className="mt-auto flex justify-between items-center">
                            <span className="text-xl font-bold text-vision-navy">${product.price.toFixed(2)}</span>
                            <span className="text-vision-blue text-sm font-semibold group-hover:underline">View Details</span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
