import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-slate-950 text-slate-400 text-xs border-t border-slate-900 mt-24">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-slate-900">
        
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-tr from-cyan-500 to-blue-600 text-white font-black text-xs w-7 h-7 rounded-lg flex items-center justify-center">
              MB
            </div>
            <span className="text-base font-black tracking-tight text-white">MEGA BOZOR</span>
          </div>
          <p className="text-gray-500 leading-relaxed text-[11px]">
            O'zbekistondagi eng yirik onlayn gipermarketlardan biri. Biz mijozlarimizga sifatli texnika va uy jihozlarini eng hamyonbop narxlarda yetkazib beramiz.
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white tracking-wide">Xaridorlarga</h4>
          <ul className="space-y-2 text-[11px] font-medium">
            <li><span className="hover:text-cyan-400 cursor-pointer transition">Yetkazib berish shartlari</span></li>
            <li><span className="hover:text-cyan-400 cursor-pointer transition">Muddatli to'lov (Rassrochka)</span></li>
            <li><span className="hover:text-cyan-400 cursor-pointer transition">Kafolat va qaytarish</span></li>
            <li><span className="hover:text-cyan-400 cursor-pointer transition">Ko'p beriladigan savollar (FAQ)</span></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white tracking-wide">Katalog</h4>
          <ul className="space-y-2 text-[11px] font-medium">
            <li><span className="hover:text-cyan-400 cursor-pointer transition">Smartfon va Gadjetlar</span></li>
            <li><span className="hover:text-cyan-400 cursor-pointer transition">Maishiy texnika</span></li>
            <li><span className="hover:text-cyan-400 cursor-pointer transition">Kiyim-kechaklar</span></li>
            <li><span className="hover:text-cyan-400 cursor-pointer transition">Uy va Ofis mebellari</span></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-bold text-white tracking-wide">Aloqa markazi</h4>
          <div className="space-y-1">
            <p className="text-white font-black text-sm">+998 (71) 123-45-67</p>
            <p className="text-gray-500 text-[10px]">Har kuni uzluksiz: 09:00 - 21:00</p>
          </div>
          <div className="flex gap-2">
            <span className="w-8 h-8 bg-slate-900 hover:bg-cyan-500 hover:text-slate-950 text-white flex items-center justify-center rounded-xl font-bold cursor-pointer transition">TG</span>
            <span className="w-8 h-8 bg-slate-900 hover:bg-pink-600 text-white flex items-center justify-center rounded-xl font-bold cursor-pointer transition">IG</span>
            <span className="w-8 h-8 bg-slate-900 hover:bg-blue-600 text-white flex items-center justify-center rounded-xl font-bold cursor-pointer transition">FB</span>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="text-center sm:text-left">
          <p className="font-bold text-slate-400 text-xs">© 2026 MEGA BOZOR MCHJ.</p>
          <p className="text-[10px] text-gray-600 mt-0.5">Barcha huquqlar himoyalangan. Saytdagi narxlar va ma'lumotlar ommaviy oferta hisoblanmaydi.</p>
        </div>

        <div className="flex flex-wrap gap-2 items-center justify-center">
          <span className="bg-slate-900 text-slate-300 px-2.5 py-1 rounded-lg font-black tracking-wider text-[10px] border border-slate-800">CLICK</span>
          <span className="bg-slate-900 text-cyan-400 px-2.5 py-1 rounded-lg font-black tracking-wider text-[10px] border border-slate-800">PAYME</span>
          <span className="bg-slate-900 text-slate-300 px-2.5 py-1 rounded-lg font-bold tracking-wide text-[10px] border border-slate-800">UZCARD</span>
          <span className="bg-slate-900 text-amber-500 px-2.5 py-1 rounded-lg font-black text-[10px] border border-slate-800">VISA</span>
        </div>
      </div>

    </footer>
  );
}