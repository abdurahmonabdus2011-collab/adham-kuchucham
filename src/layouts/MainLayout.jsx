import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LoginModal from '../components/LoginModal';

export default function MainLayout({ isAdmin, setIsAdmin, cart, updateCartQuantity, removeFromCart }) {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 text-slate-900 font-sans antialiased relative">
      <Header 
        onLoginClick={() => setIsLoginOpen(true)} 
        onCartClick={() => setIsCartOpen(true)} 
        isAdmin={isAdmin} 
        setIsAdmin={setIsAdmin} 
        totalItems={totalItems}
      />
      
      <main className="flex-grow max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        <Outlet />
      </main>

      <Footer />

      {isLoginOpen && (
        <LoginModal onClose={() => setIsLoginOpen(false)} setIsAdmin={setIsAdmin} />
      )}

      {/* SAVAT SIDEBAR OYNASI */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-50 flex justify-end">
          <div className="absolute inset-0" onClick={() => setIsCartOpen(false)}></div>
          
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between z-10 p-6">
            <div>
              <div className="flex justify-between items-center border-b pb-4 mb-4">
                <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                  🛒 Xarid Savatingiz <span className="bg-cyan-500 text-white text-xs px-2 py-0.5 rounded-full">{totalItems}</span>
                </h3>
                <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-slate-800 text-xl">✕</button>
              </div>

              <div className="space-y-4 overflow-y-auto max-h-[65vh] pr-2">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-4 bg-slate-50 p-3 rounded-2xl border border-slate-100 items-center justify-between">
                    <img src={item.img} alt={item.name} className="w-16 h-16 object-cover rounded-xl border bg-white" />
                    <div className="flex-grow min-w-0 px-2">
                      <h4 className="font-bold text-sm text-slate-800 truncate">{item.name}</h4>
                      <p className="text-cyan-600 font-extrabold text-xs mt-0.5">{(item.price * item.quantity).toLocaleString()} so'm</p>
                      
                      <div className="flex items-center gap-2 mt-2">
                        <button onClick={() => updateCartQuantity(item.id, -1)} className="w-6 h-6 bg-white border border-gray-200 rounded-md font-bold text-xs flex items-center justify-center hover:bg-gray-100">-</button>
                        <span className="text-xs font-bold text-slate-700">{item.quantity}</span>
                        <button onClick={() => updateCartQuantity(item.id, 1)} className="w-6 h-6 bg-white border border-gray-200 rounded-md font-bold text-xs flex items-center justify-center hover:bg-gray-100">+</button>
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-rose-500 hover:bg-rose-50 p-2 rounded-lg text-sm transition">🗑️</button>
                  </div>
                ))}

                {cart.length === 0 && (
                  <div className="text-center py-12 text-gray-400">
                    <p className="text-3xl mb-2">🛒</p>
                    <p className="text-sm font-medium">Savatingiz hozircha bo'sh.</p>
                  </div>
                )}
              </div>
            </div>

            <div className="border-t pt-4 space-y-4 bg-white">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-gray-500">JAMI SUMMA:</span>
                <span className="text-xl font-black text-slate-900">{totalPrice.toLocaleString()} so'm</span>
              </div>
              <button 
                onClick={() => alert("Buyurtmangiz muvaffaqiyatli qabul qilindi!")}
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-black p-4 rounded-xl text-center shadow-lg transition"
                disabled={cart.length === 0}
              >
                Buyurtmani rasmiylashtirish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}