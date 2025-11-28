import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Droplets, ShieldCheck, Feather, Star } from 'lucide-react';
import { PRODUCTS, TESTIMONIALS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-b from-vision-ice via-white to-white overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-20 right-0 w-[800px] h-[800px] bg-gradient-to-br from-vision-blue/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-vision-soft-blue/10 to-transparent rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-vision-light border border-vision-blue/20 text-vision-blue text-xs font-bold tracking-wider uppercase">
              New Collection 2024
            </span>
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-vision-navy leading-tight">
              See the World.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vision-blue to-vision-navy">Sharper. Clearer.</span>
            </h1>
            <p className="text-lg text-vision-grey max-w-md leading-relaxed">
              Premium contact lenses designed for comfort, clarity, and style. Experience modern clinical luxury.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/shop" className="px-8 py-4 bg-vision-navy text-white rounded-full font-semibold hover:bg-vision-blue transition-all duration-300 shadow-lg hover:shadow-glow flex items-center justify-center gap-2">
                Shop Lenses <ArrowRight size={18} />
              </Link>
              <Link to="/lens-guide" className="px-8 py-4 bg-white text-vision-navy border border-gray-200 rounded-full font-semibold hover:bg-gray-50 transition-all duration-300 flex items-center justify-center">
                Try Fit Test
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[600px] flex items-center justify-center"
          >
            {/* Mockup of a high-end lens image */}
            <div className="relative z-10 w-full h-full">
                <img
                    src="https://picsum.photos/id/445/800/800"
                    alt="Model wearing contact lenses"
                    className="object-cover w-full h-full rounded-[40px] shadow-soft"
                />
                 {/* Glass overlay card */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="absolute bottom-10 -left-6 md:left-10 glass-panel p-6 rounded-2xl max-w-xs shadow-lg"
                >
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-vision-blue/10 rounded-full text-vision-blue">
                            <ShieldCheck size={20} />
                        </div>
                        <span className="font-bold text-vision-navy">Clinical Grade</span>
                    </div>
                    <p className="text-xs text-vision-grey">Certified safe for daily use by top ophthalmologists.</p>
                </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tech Highlights */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-vision-navy mb-4">Science Meets Style</h2>
                <p className="text-vision-grey max-w-xl mx-auto">Our lenses are engineered with proprietary technology to ensure your eyes stay healthy and hydrated.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { icon: Droplets, title: "AquaFlex Hydration", desc: "Retains 98% moisture for 16 hours of comfort." },
                    { icon: ShieldCheck, title: "UV Protection Shield", desc: "Blocks 99% of UVB and 96% of UVA rays." },
                    { icon: Feather, title: "Feather-Lite Comfort", desc: "Ultra-thin design for a barely-there feel." }
                ].map((item, idx) => (
                    <motion.div
                        whileHover={{ y: -10 }}
                        key={idx}
                        className="p-8 rounded-3xl bg-vision-light border border-vision-ice hover:shadow-soft transition-all duration-300"
                    >
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-vision-blue shadow-sm mb-6">
                            <item.icon size={28} />
                        </div>
                        <h3 className="text-xl font-bold text-vision-navy mb-3">{item.title}</h3>
                        <p className="text-vision-grey leading-relaxed">{item.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-24 bg-vision-ice/30">
        <div className="max-w-7xl mx-auto px-6">
            <div className="flex justify-between items-end mb-12">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-vision-navy">Trending Now</h2>
                <Link to="/shop" className="text-vision-blue font-semibold hover:text-vision-navy transition-colors flex items-center gap-2">View All <ArrowRight size={16}/></Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {PRODUCTS.slice(0, 4).map((product) => (
                    <Link to={`/product/${product.id}`} key={product.id} className="group bg-white rounded-2xl p-4 shadow-sm hover:shadow-soft transition-all duration-300">
                        <div className="relative aspect-square overflow-hidden rounded-xl mb-4 bg-vision-light">
                            <img src={product.image} alt={product.name} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                            {product.isNew && <span className="absolute top-3 left-3 bg-vision-navy text-white text-[10px] font-bold px-2 py-1 rounded">NEW</span>}
                        </div>
                        <h3 className="font-bold text-vision-navy group-hover:text-vision-blue transition-colors truncate">{product.name}</h3>
                        <p className="text-sm text-vision-grey mb-3">{product.category}</p>
                        <div className="flex justify-between items-center">
                            <span className="font-bold text-lg text-vision-navy">${product.price.toFixed(2)}</span>
                            <span className="text-xs text-vision-grey flex items-center gap-1"><Star size={12} fill="#FFC107" className="text-yellow-400" /> {product.rating}</span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-vision-navy text-center mb-16">Trusted by Thousands</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {TESTIMONIALS.map((t) => (
                    <div key={t.id} className="p-8 rounded-3xl bg-vision-light relative">
                        <div className="flex gap-4 items-center mb-6">
                            <img src={t.avatar} alt={t.name} className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm" />
                            <div>
                                <h4 className="font-bold text-vision-navy">{t.name}</h4>
                                <p className="text-sm text-vision-blue">{t.role}</p>
                            </div>
                        </div>
                        <p className="text-vision-grey italic text-lg">"{t.content}"</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto bg-gradient-to-r from-vision-navy to-vision-blue rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">Ready to Transform Your Vision?</h2>
                <p className="text-vision-ice/80 text-lg mb-10 max-w-2xl mx-auto">Join the Visionique family and experience clarity like never before. Get 20% off your first order with code VISION20.</p>
                <Link to="/shop" className="inline-block px-10 py-4 bg-white text-vision-navy rounded-full font-bold hover:bg-vision-ice transition-colors shadow-lg">Shop Now</Link>
            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
