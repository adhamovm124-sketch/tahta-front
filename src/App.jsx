import React, { useState } from 'react';
import { ShoppingCart, Hammer, Ruler, Trees, Star, Truck, ShieldCheck, ChevronRight, X, Layers, Trash2 } from 'lucide-react';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [currentPage, setCurrentPage] = useState('home');
  const [isContactOpen, setIsContactOpen] = useState(false);

  const products = [
    {
      id: 1,
      name: "Stropila uchun taxta",
      price: 1800000,
      priceStr: "1 800 000 UZS / m³",
      image: "/timber_stack_1.png",
      iconBg: "bg-blue-50",
      icon: <Trees className="w-7 h-7 text-blue-600" />,
      description: "Tom yopish va og'ir konstruksiyalar uchun mo'ljallangan mustahkam qarag'ay (sosna) taxtasi.",
      features: ["Rossiya yog'ochi", "Quritilgan (quruq)", "Chirishga chidamli"],
    },
    {
      id: 2,
      name: "Pol uchun taxta (Shpuntli)",
      price: 2100000,
      priceStr: "2 100 000 UZS / m³",
      image: "/timber_stack_2.png",
      iconBg: "bg-emerald-50",
      icon: <Ruler className="w-7 h-7 text-emerald-600" />,
      description: "Sifatli va tekis ishlangan shpuntli pol taxtalari. Xonalarga issiqlik va tabiiy ko'rinish beradi.",
      features: ["Silliq yuzali", "Tirqishsiz yotadi", "Ekologik toza"],
    },
    {
      id: 3,
      name: "Reyka va brusoklar",
      price: 1500000,
      priceStr: "1 500 000 UZS / m³",
      image: "/timber_stack_3.png",
      iconBg: "bg-amber-50",
      icon: <Hammer className="w-7 h-7 text-amber-600" />,
      description: "Turli xil qurilish ishlari, obshivka va ramkalar yasash uchun yuqori sifatli reykalar.",
      features: ["O'lchamlari aniq", "Yorilmagan", "Qulay narx"],
    }
  ];

  const addToCart = (product) => {
    const existing = cartItems.find(item => item.id === product.id);
    if (existing) {
      setCurrentPage('cart');
      return;
    }
    setCartItems(prev => [...prev, { ...product, quantity: 1 }]);
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity: newQuantity } : item));
  };

  const cartTotalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-blue-200">
      {/* Navbar */}
      <nav className="fixed w-full bg-white/80 backdrop-blur-md border-b border-gray-200 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <div className="bg-blue-600 p-2.5 rounded-xl">
                <Layers className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-emerald-500">
                Taxta.uz
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              <button onClick={() => setCurrentPage('home')} className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Bosh sahifa</button>
              <button onClick={() => setCurrentPage('home')} className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Mahsulotlar</button>
              <button onClick={() => setCurrentPage('home')} className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Afzalliklar</button>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setCurrentPage('cart')}
                className={`p-2 rounded-full transition-colors relative ${currentPage === 'cart' ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <ShoppingCart className="w-6 h-6" />
                {cartTotalCount > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
                    {cartTotalCount}
                  </span>
                )}
              </button>
              <button 
                onClick={() => setIsContactOpen(true)}
                className="hidden md:block px-6 py-2.5 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all active:scale-95">
                Bog'lanish
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Contact Modal */}
      {isContactOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsContactOpen(false)}></div>
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Biz bilan bog'lanish</h2>
              <button onClick={() => setIsContactOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              Savollaringiz bo'lsa yoki tezkor buyurtma berishni istasangiz, bizga Telegram orqali yozing. Biz qisqa fursatda sizga javob beramiz!
            </p>

            <a 
              href="https://t.me/Shax_1144" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 bg-[#0088cc] text-white font-bold rounded-2xl hover:bg-[#0077b3] hover:shadow-lg hover:shadow-[#0088cc]/30 transition-all active:scale-95"
            >
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.888-.662 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
              Telegram: @Shax_1144
            </a>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className={currentPage === 'cart' ? 'pt-24 pb-12' : ''}>
        {currentPage === 'home' ? (
          <>
            {/* Hero Section */}
            <section id="home" className="pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 overflow-hidden relative flex items-center justify-center">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-blue-100 to-transparent rounded-full blur-3xl opacity-50 -z-10"></div>
              <div className="max-w-7xl mx-auto text-center w-full">
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
                  Barcha ehtiyojlar uchun yuqori sifatli <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500">
                    yog'och materiallari
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                  Qurilish, zinalar, mebel (stul va stollar), taxta eshiklar hamda derazalar yasash uchun mo'ljallangan mustahkam, quruq va sifatli taxtalarni xarid qiling.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a href="#products" className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-2xl hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-200 transition-all flex items-center justify-center gap-2 group">
                    Mahsulotlarni ko'rish
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <button 
                    onClick={() => setIsContactOpen(true)}
                    className="px-8 py-4 bg-white text-gray-800 font-semibold rounded-2xl hover:bg-gray-50 hover:shadow-lg border border-gray-200 transition-all flex items-center justify-center gap-2"
                  >
                    Biz bilan bog'lanish
                  </button>
                </div>
              </div>
            </section>

            {/* Products Section */}
            <section id="products" className="py-24 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Bizning Mahsulotlar</h2>
                  <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-emerald-500 mx-auto rounded-full"></div>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {products.map((product) => (
                    <div key={product.id} className="bg-white border border-gray-100 rounded-3xl overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full">
                      <div className="h-56 w-full overflow-hidden relative">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="p-8 flex flex-col flex-grow relative">
                        <div className={`absolute -top-10 left-8 w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 ${product.iconBg}`}>
                          {product.icon}
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2 mt-4">{product.name}</h3>
                        <p className="text-gray-600 mb-6 min-h-[48px]">{product.description}</p>
                        
                        <ul className="space-y-3 mb-8 flex-grow">
                          {product.features.map((feature, index) => (
                            <li key={index} className="flex items-center text-gray-600">
                              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-3 shrink-0"></div>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-auto pt-6 border-t border-gray-100 flex flex-col gap-4">
                          <div className="flex flex-col">
                            <span className="text-sm font-medium text-gray-400 mb-1">Narxi:</span>
                            <span className="text-2xl font-extrabold text-gray-900 tracking-tight">{product.priceStr}</span>
                          </div>
                          {cartItems.some(item => item.id === product.id) ? (
                      <button 
                        onClick={() => setCurrentPage('cart')}
                        className="w-full py-3.5 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-200 active:scale-95 transition-all flex items-center justify-center gap-2 group/btn"
                      >
                        <ShoppingCart className="w-5 h-5" />
                        <span>Savatchada (O'tish)</span>
                      </button>
                    ) : (
                      <button 
                        onClick={() => addToCart(product)}
                        className="w-full py-3.5 bg-gray-900 text-white font-semibold rounded-xl hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-200 active:scale-95 transition-all flex items-center justify-center gap-2 group/btn"
                      >
                        <ShoppingCart className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                        <span>Sotib olish</span>
                      </button>
                    )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-24 bg-gray-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-3 gap-12 text-center">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 hover:scale-110 transition-transform">
                      <Truck className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">Tezkor Yetkazib Berish</h3>
                    <p className="text-gray-600">O'zbekiston bo'ylab eng qisqa vaqtlarda ishonchli va tezkor yetkazib berish xizmati.</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 hover:scale-110 transition-transform">
                      <ShieldCheck className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">Yuqori Sifat</h3>
                    <p className="text-gray-600">Barcha mahsulotlar xalqaro sifat standartlariga javob beradigan materiallardan tayyorlangan.</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-6 hover:scale-110 transition-transform">
                      <Star className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">Kafolatlangan Xizmat</h3>
                    <p className="text-gray-600">Bizning barcha doskalarimiz uchun rasmiy kafolat taqdim etiladi va doimiy xizmat ko'rsatamiz.</p>
                  </div>
                </div>
              </div>
            </section>
          </>
        ) : (
          /* Cart Page */
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[calc(100vh-80px-200px)]">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Sizning savatchangiz</h1>
            
            {cartItems.length === 0 ? (
              <div className="text-center py-24 bg-white rounded-3xl border border-gray-100 shadow-sm">
                <div className="bg-gray-50 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-6">
                  <ShoppingCart className="w-16 h-16 text-gray-400" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Savatcha hozircha bo'sh</h2>
                <p className="text-gray-500 mb-8 max-w-md mx-auto">Siz hali hech qanday mahsulot tanlamadingiz. Bosh sahifaga qaytib, kerakli taxtalarni tanlashingiz mumkin.</p>
                <button 
                  onClick={() => setCurrentPage('home')} 
                  className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all active:scale-95"
                >
                  Mahsulotlarni ko'rish
                </button>
              </div>
            ) : (
              <div className="flex flex-col lg:flex-row gap-10">
                {/* Cart Items List */}
                <div className="flex-1 space-y-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row gap-6 items-center">
                      <div className="w-full sm:w-40 h-40 shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-2xl" />
                      </div>
                      <div className="flex-1 w-full flex flex-col text-center sm:text-left">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h3>
                        <p className="text-blue-600 font-extrabold text-lg mb-6">{item.priceStr}</p>
                        
                        <div className="mt-auto flex items-center justify-center sm:justify-start gap-6">
                          <div className="flex items-center bg-gray-50 rounded-xl border border-gray-200 p-1">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)} 
                              className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-white hover:shadow-sm rounded-lg transition-all"
                            >-</button>
                            <span className="w-12 text-center font-bold text-gray-900">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)} 
                              className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-white hover:shadow-sm rounded-lg transition-all"
                            >+</button>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)} 
                            className="flex items-center gap-2 p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors font-medium"
                          >
                            <Trash2 className="w-5 h-5" />
                            <span className="hidden sm:inline">O'chirish</span>
                          </button>
                        </div>
                      </div>
                      <div className="hidden md:flex flex-col items-end justify-center shrink-0 min-w-[150px] bg-gray-50 p-4 rounded-2xl h-full">
                        <p className="text-sm font-medium text-gray-500 mb-1">Jami:</p>
                        <p className="text-xl font-extrabold text-gray-900 whitespace-nowrap">{(item.price * item.quantity).toLocaleString()} UZS</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Summary Sidebar */}
                <div className="lg:w-[400px]">
                  <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-lg sticky top-28">
                    <h3 className="text-2xl font-bold text-gray-900 mb-8">Buyurtma xulosasi</h3>
                    <div className="space-y-4 mb-8 text-lg">
                      <div className="flex justify-between text-gray-600">
                        <span>Mahsulotlar soni:</span>
                        <span className="font-bold text-gray-900">{cartTotalCount} ta</span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span>Yetkazib berish:</span>
                        <span className="text-emerald-600 font-bold bg-emerald-50 px-3 py-1 rounded-lg text-sm">Bepul</span>
                      </div>
                      <div className="border-t border-gray-100 pt-6 mt-6 flex flex-col gap-2">
                        <span className="text-gray-500 font-medium">Jami to'lov:</span>
                        <span className="text-3xl font-extrabold text-blue-600">{cartTotalPrice.toLocaleString()} UZS</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => setIsContactOpen(true)}
                      className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all active:scale-95 text-lg"
                    >
                      Rasmiylashtirish
                    </button>
                    <button 
                      onClick={() => setCurrentPage('home')}
                      className="w-full py-4 mt-3 bg-white text-gray-700 font-bold rounded-2xl hover:bg-gray-50 border border-gray-200 transition-all active:scale-95 text-lg"
                    >
                      Xaridni davom ettirish
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <Layers className="w-6 h-6 text-blue-500" />
              <span className="text-xl font-bold text-white">Taxta.uz</span>
            </div>
            <p className="text-sm">© 2026 Taxta.uz. Barcha huquqlar himoyalangan.</p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-white transition-colors">Telegram</a>
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">Facebook</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
