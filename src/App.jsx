import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import NotAllowed from './pages/NotAllowed';

export const API_URL = "https://zzonaback-production.up.railway.app/api";

export default function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [cart, setCart] = useState([]);
  const [isAdmin, setIsAdmin] = useState(true);
  const [loading, setLoading] = useState(true);

  // 🚀 SINGAN RASMLARNI BACKENDDA AVTOMATIK HAQIQIY LINKLARGA ALMASHTIRISH SKRIPTI
  const autoFixProductImages = async (fetchedProducts) => {
    // Har bitta mahsulot nomiga mos chiroyli rasmlar to'plami
    const imageMap = {
      "maymoq": "https://images.unsplash.com/photo-1559251606-c623743a6d76?w=500", // Ayiqcha/O'yinchoq rasm
      "ulugbek": "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=500", // Anime/O'yinchoq rasm
      "lg kir yuvish mashinasi": "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=500",
      "o'zbek tili lug'ati": "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500",
      "sut": "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500",
      "avtomobil yog'i": "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=500",
      "yotoq xonasi to'plami": "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=500",
      "dasturlash asoslari": "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500",
      "non": "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500",
      "yuz kremi": "https://images.unsplash.com/photo-1608248597481-496100c8c836?w=500"
    };

    for (let product of fetchedProducts) {
      const imgStr = String(product.img || '').trim();
      
      // 🔥 AGAR RASM MAYDONIDA HAQIQIY INTERNET LINKI (http) BO'LMASA — UNI YANGILAYMIZ!
      if (!imgStr.startsWith('http://') && !imgStr.startsWith('https://')) {
        const productNameLower = product.name?.toLowerCase().trim();
        // Agar ro'yxatda yo'q mahsulot bo'lsa, krossovka rasmini vaqtincha qo'yadi
        const fallbackImage = imageMap[productNameLower] || "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500";

        console.log(`🔧 ${product.name} uchun rasm serverda tahrirlanmoqda...`);

        try {
          const catId = typeof product.category === 'object' ? product.category?._id : product.category;

          // Backend bazasini (MongoDB) PUT so'rovi orqali yangilash
          await fetch(`${API_URL}/products/${product._id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: product.name,
              price: product.price,
              category: catId,
              img: fallbackImage, // Mana shu yerda internet linki ketadi
              desc: product.desc || "Ajoyib mahsulot"
            })
          });
        } catch (err) {
          console.error("Rasmni avto-tahrirlashda xato:", err);
        }
      }
    }
  };

  // 1. Mahsulotlarni serverdan olish
  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_URL}/products`);
      if (res.ok) {
        const json = await res.json();
        const fetchedProducts = json.data || [];
        setProducts(fetchedProducts);
        
        // Mahsulotlar kelishi bilan singan rasmlarni bazada to'g'rilash skriptini chaqiramiz
        await autoFixProductImages(fetchedProducts);
      }
    } catch (error) {
      console.error("Mahsulotlar yuklanishida xato:", error);
    }
  };

  // 2. Kategoriyalarni serverdan olish
  const fetchCategories = async () => {
    try {
      const res = await fetch(`${API_URL}/categories`);
      if (res.ok) {
        const json = await res.json();
        setCategories(json.data || []);
      }
    } catch (error) {
      console.error("Kategoriyalar yuklanishida xato:", error);
    }
  };

  useEffect(() => {
    const loadAllData = async () => {
      setLoading(true);
      await Promise.all([fetchProducts(), fetchCategories()]);
      setLoading(false);
    };
    loadAllData();
  }, []);

  const addToCart = (product) => {
    const existingItem = cart.find(item => item._id === product._id);
    if (existingItem) {
      setCart(cart.map(item => item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateCartQuantity = (id, amount) => {
    setCart(cart.map(item => {
      if (item._id === id) {
        const newQty = item.quantity + amount;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item._id !== id));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white font-bold">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="tracking-wide text-sm text-slate-400">MEGA BOZOR yuklanmoqda va rasmlar tuzatilmoqda...</p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout isAdmin={isAdmin} setIsAdmin={setIsAdmin} cart={cart} updateCartQuantity={updateCartQuantity} removeFromCart={removeFromCart} />}>
          <Route index element={<Home products={products} categories={categories} addToCart={addToCart} />} />
        </Route>
        <Route path="/admin" element={isAdmin ? <AdminLayout setIsAdmin={setIsAdmin} /> : <Navigate to="/not-allowed" replace />}>
          <Route index element={<AdminDashboard products={products} refreshProducts={fetchProducts} />} />
        </Route>
        <Route path="/not-allowed" element={<NotAllowed />} />
      </Routes>
    </BrowserRouter>
  );
}