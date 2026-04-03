import React, { useState, useEffect } from 'react';
import { ShoppingCart, MapPin, Menu, X, ChevronRight, Clock, Star, User, Bike, Store } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const CATEGORIES = [
  { name: 'Buckets', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=300&h=300' },
  { name: 'Chicken', image: 'https://images.unsplash.com/photo-1569691899455-88464f6d3cb1?auto=format&fit=crop&q=80&w=300&h=300' },
  { name: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=300&h=300' },
  { name: 'Sides', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=300&h=300' },
  { name: 'Drinks', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=300&h=300' },
];

const POPULAR_ITEMS = [
  { id: 1, name: 'Family Feast Bucket', price: 24.99, rating: 4.8, reviews: 1240, image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=600&h=500', tag: 'Best Seller' },
  { id: 2, name: 'Zinger Burger Combo', price: 9.99, rating: 4.6, reviews: 856, image: 'https://images.unsplash.com/photo-1615719413546-198b25453f85?auto=format&fit=crop&q=80&w=600&h=500', tag: 'Popular' },
  { id: 3, name: 'Spicy Wings (6pc)', price: 6.49, rating: 4.9, reviews: 2100, image: 'https://images.unsplash.com/photo-1569691899455-88464f6d3cb1?auto=format&fit=crop&q=80&w=600&h=500', tag: 'Spicy' },
  { id: 4, name: 'Large Fries', price: 3.99, rating: 4.5, reviews: 432, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=600&h=500' },
];

const DEALS = [
  { id: 1, title: '50% OFF First Order', desc: 'Use code: CHICKEN50', bg: 'bg-kfc-red', text: 'text-white' },
  { id: 2, title: 'Free Delivery', desc: 'On orders over $20', bg: 'bg-black', text: 'text-white' },
  { id: 3, title: '2 for 1 Burgers', desc: 'Tuesdays only!', bg: 'bg-amber-400', text: 'text-black' },
];

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-12 h-12 bg-kfc-red text-white font-black text-2xl flex items-center justify-center rounded-sm italic shadow-lg">
              KFC
            </div>
          </div>

          {/* Desktop Nav */}
          <div className={`hidden md:flex items-center gap-8 font-bold ${isScrolled ? 'text-gray-800' : 'text-white'}`}>
            <a href="#" className="hover:text-kfc-red transition-colors">Menu</a>
            <a href="#" className="hover:text-kfc-red transition-colors">Deals</a>
            <a href="#" className="hover:text-kfc-red transition-colors">Rewards</a>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3 md:gap-4">
            <button className={`hidden md:flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-full transition-colors ${isScrolled ? 'bg-gray-100 text-gray-800 hover:bg-gray-200' : 'bg-white/20 text-white backdrop-blur-sm hover:bg-white/30'}`}>
              <MapPin size={18} className={isScrolled ? "text-kfc-red" : "text-white"} />
              <span>Find Store</span>
            </button>
            
            <button className={`hidden sm:flex p-2.5 rounded-full transition-colors ${isScrolled ? 'bg-gray-100 text-gray-800 hover:bg-gray-200' : 'bg-white/20 text-white backdrop-blur-sm hover:bg-white/30'}`}>
              <User size={20} />
            </button>
            
            <button className="relative p-2.5 rounded-full bg-kfc-red text-white hover:bg-red-700 transition-colors shadow-md">
              <ShoppingCart size={20} />
              <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                3
              </span>
            </button>

            <button 
              className={`md:hidden p-2 rounded-full ${isScrolled ? 'text-gray-800 hover:bg-gray-100' : 'text-white hover:bg-white/20'}`}
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-50 md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-4/5 max-w-sm bg-white z-50 shadow-2xl flex flex-col md:hidden"
            >
              <div className="p-5 flex justify-between items-center border-b border-gray-100">
                <div className="w-10 h-10 bg-kfc-red text-white font-black text-xl flex items-center justify-center rounded-sm italic">
                  KFC
                </div>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-gray-500 hover:bg-gray-100 rounded-full">
                  <X size={24} />
                </button>
              </div>
              <div className="p-5 flex-1 overflow-y-auto">
                <div className="flex flex-col gap-6 font-black text-2xl uppercase italic text-gray-800">
                  <a href="#" className="hover:text-kfc-red transition-colors">Menu</a>
                  <a href="#" className="hover:text-kfc-red transition-colors">Deals</a>
                  <a href="#" className="hover:text-kfc-red transition-colors">Rewards</a>
                  <a href="#" className="hover:text-kfc-red transition-colors">Find a KFC</a>
                </div>
                <div className="mt-10 pt-6 border-t border-gray-100">
                  <button className="w-full py-4 bg-gray-100 rounded-xl font-bold text-gray-800 flex items-center justify-center gap-2 mb-4">
                    <User size={20} /> Sign In / Register
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function Hero() {
  return (
    <div className="relative bg-kfc-dark pt-28 pb-20 lg:pt-36 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 opacity-50">
        <img src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=2000" alt="Fried Chicken Background" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 py-1.5 px-4 bg-kfc-red text-white text-xs font-bold uppercase tracking-wider rounded-full mb-6 shadow-lg shadow-red-500/30">
              <Clock size={14} /> Limited Time Offer
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black text-white mb-6 leading-[0.9] uppercase italic tracking-tight">
              Finger <br/><span className="text-kfc-red">Lickin'</span><br/> Good.
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-md font-medium">
              Get our signature 12-piece bucket with 4 sides and 4 biscuits for just $24.99.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-kfc-red hover:bg-red-700 text-white font-black py-4 px-8 rounded-full text-lg transition-transform hover:scale-105 flex items-center justify-center gap-2 shadow-xl shadow-red-500/20 uppercase italic">
                Order Now <ChevronRight size={20} />
              </button>
              <button className="bg-white/10 hover:bg-white/20 text-white font-bold py-4 px-8 rounded-full text-lg backdrop-blur-md transition-colors border border-white/20">
                View Menu
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function OrderTypeToggle() {
  const [type, setType] = useState('delivery');
  return (
    <div className="bg-white rounded-full shadow-xl p-1.5 flex items-center max-w-md mx-auto relative z-20 -mt-8 border border-gray-100 w-[90%]">
      <button
        onClick={() => setType('delivery')}
        className={`flex-1 py-3 px-6 rounded-full text-sm font-bold flex items-center justify-center gap-2 transition-all duration-300 ${type === 'delivery' ? 'bg-kfc-red text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'}`}
      >
        <Bike size={18} /> Delivery
      </button>
      <button
        onClick={() => setType('pickup')}
        className={`flex-1 py-3 px-6 rounded-full text-sm font-bold flex items-center justify-center gap-2 transition-all duration-300 ${type === 'pickup' ? 'bg-kfc-red text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'}`}
      >
        <Store size={18} /> Pickup
      </button>
    </div>
  );
}

function Categories() {
  return (
    <section className="py-12 bg-kfc-light">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-black uppercase italic mb-6 text-gray-900">Explore Menu</h2>
        <div className="flex overflow-x-auto pb-4 gap-4 hide-scrollbar">
          {CATEGORIES.map((cat, i) => (
            <div key={i} className="flex-shrink-0 w-24 md:w-32 group cursor-pointer">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden mb-3 border-4 border-white shadow-md group-hover:border-kfc-red transition-colors relative">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
              </div>
              <p className="text-center font-bold text-gray-800 group-hover:text-kfc-red transition-colors">{cat.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PopularItems() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-black uppercase italic text-gray-900">Most Popular</h2>
            <p className="text-gray-500 mt-2">The dishes everyone is talking about.</p>
          </div>
          <a href="#" className="hidden md:flex items-center gap-1 text-kfc-red font-bold hover:underline">
            View All <ChevronRight size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {POPULAR_ITEMS.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-shadow overflow-hidden group flex flex-col">
              <div className="relative h-48 overflow-hidden bg-gray-100">
                {item.tag && (
                  <span className="absolute top-3 left-3 bg-kfc-red text-white text-xs font-bold px-2 py-1 rounded-md z-10 uppercase tracking-wider">
                    {item.tag}
                  </span>
                )}
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-1 mb-2">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  <span className="text-sm font-bold text-gray-700">{item.rating}</span>
                  <span className="text-xs text-gray-400">({item.reviews})</span>
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-1">{item.name}</h3>
                <p className="text-sm text-gray-500 mb-4 flex-1">Includes 2 sides and a drink.</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xl font-black text-gray-900">${item.price}</span>
                  <button className="bg-gray-900 hover:bg-kfc-red text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                    <ShoppingCart size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <button className="w-full md:hidden mt-8 py-3 rounded-full border-2 border-gray-900 text-gray-900 font-bold flex items-center justify-center gap-2">
          View All Menu <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}

function DealsSection() {
  return (
    <section className="py-16 bg-kfc-light">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-black uppercase italic mb-8 text-gray-900">Exclusive Deals</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DEALS.map((deal) => (
            <div key={deal.id} className={`${deal.bg} ${deal.text} rounded-2xl p-8 relative overflow-hidden group cursor-pointer shadow-sm hover:shadow-md transition-shadow`}>
              <div className="relative z-10">
                <h3 className="text-2xl font-black uppercase italic mb-2">{deal.title}</h3>
                <p className="mb-6 opacity-90">{deal.desc}</p>
                <button className={`font-bold py-2 px-6 rounded-full text-sm hover:scale-105 transition-transform ${deal.bg === 'bg-amber-400' ? 'bg-black text-white' : 'bg-white text-black'}`}>
                  Claim Offer
                </button>
              </div>
              {/* Decorative background element */}
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-kfc-dark text-white pt-16 pb-24 md:pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="w-12 h-12 bg-kfc-red text-white font-black text-2xl flex items-center justify-center rounded-sm italic mb-6">
              KFC
            </div>
            <p className="text-gray-400 text-sm mb-6">
              Finger Lickin' Good chicken delivered right to your door. Order online now!
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-kfc-red transition-colors cursor-pointer">
                <span className="font-bold">f</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-kfc-red transition-colors cursor-pointer">
                <span className="font-bold">X</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-kfc-red transition-colors cursor-pointer">
                <span className="font-bold">ig</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4">Menu</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Buckets</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Meals</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Burgers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sides & Desserts</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Drinks</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Get Help</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">KFC Feedback</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Download App</h4>
            <p className="text-gray-400 text-sm mb-4">Get exclusive deals and order faster.</p>
            <div className="flex flex-col gap-3">
              <button className="bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg px-4 py-2 flex items-center gap-3 transition-colors">
                <div className="w-6 h-6 bg-white rounded-full"></div>
                <div className="text-left">
                  <div className="text-[10px] text-gray-300">Download on the</div>
                  <div className="text-sm font-bold">App Store</div>
                </div>
              </button>
              <button className="bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg px-4 py-2 flex items-center gap-3 transition-colors">
                <div className="w-6 h-6 bg-white rounded-full"></div>
                <div className="text-left">
                  <div className="text-[10px] text-gray-300">GET IT ON</div>
                  <div className="text-sm font-bold">Google Play</div>
                </div>
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            © 2026 KFC Corporation. All Rights Reserved.
          </p>
          <div className="flex gap-4 text-gray-500 text-xs">
            <a href="#" className="hover:text-white">Terms of Use</a>
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function MobileCartBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 p-4 z-40 pb-6">
      <button className="w-full bg-kfc-red text-white font-black uppercase italic py-3.5 rounded-xl shadow-lg flex items-center justify-between px-6 hover:bg-red-700 transition-colors">
        <span className="flex items-center gap-2">
          <ShoppingCart size={20} />
          <span>3 Items</span>
        </span>
        <span>View Cart • $41.47</span>
      </button>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-kfc-light font-sans text-gray-900">
      <Navbar />
      <main>
        <Hero />
        <OrderTypeToggle />
        <Categories />
        <PopularItems />
        <DealsSection />
      </main>
      <Footer />
      <MobileCartBar />
    </div>
  );
}
