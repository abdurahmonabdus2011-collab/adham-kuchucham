import React, { useState, useEffect } from 'react';
import { API_URL } from '../App';

export default function Home({ products = [], refreshProducts }) {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // 🔥 FRONTENDDA RASMLARNI MOSLAB BERUVCHI BAZA (Boyadaka haqiqiy linklar)
  const imageMap = {
    "maymoq": "https://images.unsplash.com/photo-1559251606-c623743a6d76?w=500", 
    "ulugbek": "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=500", 
    "lg kir yuvish mashinasi": "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=500",
    "o'zbek tili lug'ati": "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500",
    "sut": "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500",
    "avtomobil yog'i": "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=500",
    "yotoq xonasi to'plami": "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=500",
    "dasturlash asoslari": "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500",
    "non": "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500",
    "yuz kremi": "https://images.unsplash.com/photo-1608248597481-496100c8c836?w=500",
    "telefon": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500", // Telefon uchun
    "musr max": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" // Krossovka uchun boyagi link
  };

  // Serverdan kategoriyalarni yuklash
  const fetchCategories = async () => {
    try {
      const res = await fetch(`${API_URL}/categories`);
      if (res.ok) {
        const json = await res.json();
        setCategories(json.data || json || []);
      }
    } catch (error) {
      console.error("Kategoriyalarni yuklashda xato:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, [products]);

  // Saralash
  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => {
        const catId = typeof p.category === 'object' ? p.category?._id : p.category;
        return catId === selectedCategory;
      });

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 bg-white min-h-screen">
      
      {/* TEPADAGI FILTRLAR (Huddi skrinshotingizdagidek ko'p) */}
      <div className="flex flex-wrap gap-2 items-center justify-center py-4 border-b">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-full text-xs font-bold transition ${
            selectedCategory === 'all'
              ? 'bg-cyan-500 text-slate-950 shadow-sm'
              : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
          }`}
        >
          ✨ Hamma mahsulotlar
        </button>
        {categories.map((cat) => (
          <button
            key={cat._id}
            onClick={() => setSelectedCategory(cat._id)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition ${
              selectedCategory === cat._id
                ? 'bg-cyan-500 text-slate-950 shadow-sm'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
          }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* MAHSULOTLAR JADVALI */}
      <div className="space-y-4">
        <h2 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <span>🔥</span> Yangi mahsulotlar
        </h2>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-12 border border-dashed rounded-2xl bg-slate-50">
            <p className="text-sm text-slate-400">Bu kategoriyada hozircha hech qanday mahsulot topilmadi.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const catName = typeof product.category === 'object' ? product.category?.name : 'Kategoriya yo\'q';
              
              // 💡 🚀 RASMNI NOMIGA QARAB FRONTENDDA TANLASH LOGIKASI
              const productNameLower = product.name?.toLowerCase().trim();
              const displayImage = imageMap[productNameLower] || "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"; // Agar topilmasa krossovka rasmi
              
              return (
                <div key={product._id} className="border border-slate-100 rounded-3xl p-4 space-y-4 bg-white shadow-sm hover:shadow-md transition flex flex-col justify-between">
                  <div>
                    {/* Mana shu yerda displayImage o'zgaruvchisini qo'ydik, rasm ochiladi! */}
                    <img 
                      src={displayImage} 
                      alt={product.name} 
                      className="w-full h-48 object-cover rounded-2xl bg-slate-50"
                    />
                    <div className="mt-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-600 bg-cyan-50 px-2 py-0.5 rounded">
                        {catName}
                      </span>
                      <h3 className="font-bold text-slate-900 mt-1.5 text-sm line-clamp-2 h-10">{product.name}</h3>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-slate-900 font-black text-sm">{product.price?.toLocaleString()} so'm</p>
                    <button className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-2 rounded-xl text-xs transition flex items-center justify-center gap-1">
                      <span>+</span> Savatga
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}