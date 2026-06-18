import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Header({ onLoginClick, onCartClick, isAdmin, setIsAdmin, totalItems }) {
  const navigate = useNavigate();
  const [searchFocused, setSearchFocused] = useState(false);
  const favCount = 0; 

  const handleLogout = () => {
    setIsAdmin(false);
    navigate('/');
  };

  return (
    <header className="w-full bg-slate-900 text-white shadow-2xl sticky top-0 z-40 border-b border-slate-800">
      
      {/* TOP BAR */}
      <div className="w-full bg-slate-950 border-b border-slate-800/50 text-[11px] font-medium text-gray-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">📞 +998 (71) 123-45-67</span>
            <span className="hidden md:inline bg-slate-800 text-cyan-400 px-2 py-0.5 rounded font-bold">24/7 Yetkazib berish</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-amber-400 cursor-pointer transition">Bugungi chegirmalar</span>
            <span className="hover:text-white cursor-pointer transition">Yordam markazi</span>
            <span className="text-slate-700">|</span>
            <span className="text-gray-300">Toshkent respublikasi</span>
          </div>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex justify-between items-center gap-4">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-700 text-white font-black text-xl w-11 h-11 rounded-2xl flex items-center justify-center shadow-xl shadow-cyan-500/20 transform group-hover:rotate-6 transition duration-300">
            MB
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-white via-slate-200 to-cyan-400 bg-clip-text text-transparent group-hover:to-cyan-300 transition leading-none">
              MEGA BOZOR
            </span>
            <span className="text-[9px] text-cyan-500 font-bold tracking-widest uppercase mt-0.5">Onlayn Gipermarket</span>
          </div>
        </Link>

        {/* QIDIRUV PANELI */}
        <div className={`hidden md:flex flex-grow max-w-xl items-center bg-slate-950/60 border ${searchFocused ? 'border-cyan-500 ring-2 ring-cyan-500/10' : 'border-slate-800'} rounded-2xl px-4 h-12 transition-all duration-200`}>
          <span className="text-gray-400 text-base">🔍</span>
          <input 
            type="text" 
            placeholder="Katalog bo'yicha mahsulotlarni qidirish..." 
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className="bg-transparent w-full p-3 text-sm text-white outline-none placeholder-gray-500 font-medium"
          />
          <button className="bg-slate-800 text-xs font-bold text-gray-300 px-2.5 py-1 rounded-md border border-slate-700 hover:text-white transition">
            Ctrl+K
          </button>
        </div>

        {/* NAVIGATSIYA */}
        <nav className="flex items-center gap-3 sm:gap-4 shrink-0">
          <Link to="/" className="hidden lg:inline-block text-sm font-bold text-slate-300 hover:text-cyan-400 transition px-2 py-1">
            Asosiy
          </Link>

          {/* SEVIMLILAR */}
          <button className="relative p-2.5 bg-slate-800/40 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-xl transition text-slate-300 hover:text-rose-400 group">
            <span className="text-base block group-hover:scale-110 transition">❤️</span>
          </button>

          {/* INTERAKTIV SAVAT TUGMASI */}
          <button 
            onClick={onCartClick} 
            className="relative flex items-center gap-2 bg-gradient-to-b from-slate-800 to-slate-900 hover:from-slate-750 border border-slate-800 hover:border-slate-700 p-2.5 px-4 rounded-xl transition shadow-md group"
          >
            <span className="text-base group-hover:scale-110 transition">🛒</span>
            <span className="hidden sm:inline text-sm font-bold text-slate-200 group-hover:text-white transition">Savat</span>
            {totalItems > 0 ? (
              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-md animate-pulse">
                {totalItems}
              </span>
            ) : (
              <span className="text-slate-500 text-xs font-bold hidden sm:inline">(0)</span>
            )}
          </button>

          <span className="text-slate-800 text-lg hidden sm:inline">|</span>

          {/* ADMIN VA PROFILE TUGMASI */}
          {isAdmin && (
            <Link to="/admin" className="bg-gradient-to-r from-emerald-500/10 to-teal-600/10 border border-emerald-500/30 text-emerald-400 hover:border-emerald-500 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition tracking-wide shadow-sm">
              Dashboard 🛠️
            </Link>
          )}

          {isAdmin ? (
            <button onClick={handleLogout} className="bg-gradient-to-r from-rose-500 to-red-600 hover:opacity-95 text-white font-bold px-4.5 py-2.5 rounded-xl transition text-xs sm:text-sm shadow-lg tracking-wide">
              Chiqish
            </button>
          ) : (
            <button onClick={onLoginClick} className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black px-5 py-2.5 rounded-xl transition text-xs sm:text-sm shadow-xl tracking-wide">
              Kirish 👤
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}