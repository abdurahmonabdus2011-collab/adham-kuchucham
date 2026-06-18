import React, { useState, useEffect } from 'react';
import { API_URL } from '../App';

export default function AdminDashboard({ products = [], refreshProducts }) {
  // Mahsulotlar uchun holatlar
  const [newProduct, setNewProduct] = useState({ name: '', price: '', category: '', img: '', desc: '' });
  const [editingProduct, setEditingProduct] = useState(null);
  
  // Barcha kategoriyalar ro'yxati
  const [allCategories, setAllCategories] = useState([]);

  // Yangi kategoriya qo'shish uchun holatlar
  const [newCategoryName, setNewCategoryName] = useState('');
  const [catLoading, setCatLoading] = useState(false);

  // Serverdan barcha kategoriyalarni yuklash
  const fetchDashboardCategories = async () => {
    try {
      const res = await fetch(`${API_URL}/categories`);
      if (res.ok) {
        const json = await res.json();
        setAllCategories(json.data || json || []);
      }
    } catch (err) {
      console.error("Kategoriyalarni yuklashda xato:", err);
    }
  };

  useEffect(() => {
    fetchDashboardCategories();
  }, [products]);

  // 1. Yangi mahsulot qo'shish (POST)
  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!newProduct.category) {
      alert("Iltimos, mahsulot uchun kategoriyani tanlang!");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newProduct.name,
          price: Number(newProduct.price),
          category: newProduct.category,
          img: newProduct.img,
          desc: newProduct.desc || "Ajoyib mahsulot"
        })
      });
      if (res.ok) {
        setNewProduct({ name: '', price: '', category: '', img: '', desc: '' });
        refreshProducts();
        alert("📦 Mahsulot muvaffaqiyatli qo'shildi!");
      } else {
        alert("Mahsulot qo'shishda xatolik yuz berdi.");
      }
    } catch (error) {
      console.error("Mahsulot qo'shishda xato:", error);
    }
  };

  // 2. Mahsulotni o'chirish (DELETE)
  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Haqiqatan ham bu mahsulotni o'chirmoqchisiz?")) return;
    try {
      const res = await fetch(`${API_URL}/products/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        refreshProducts();
        alert("Mahsulot o'chirildi!");
      }
    } catch (error) {
      console.error("O'chirishda xato:", error);
    }
  };

  // 🔥 3. KATEGORIYANI O'CHIRISH (DELETE)
  const handleDeleteCategory = async (id, name) => {
    if (!window.confirm(`Haqiqatan ham "${name}" kategoriyasini o'chirmoqchisiz? Ichidagi mahsulotlar ham ta'sirlanishi mumkin.`)) return;
    try {
      const res = await fetch(`${API_URL}/categories/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        alert("🗑️ Kategoriya muvaffaqiyatli o'chirildi!");
        fetchDashboardCategories(); // Ro'yxatni yangilash
        if (typeof refreshProducts === 'function') refreshProducts(); // Asosiy sahifani ham yangilash
      } else {
        alert("Kategoriyani o'chirishda xatolik! Server o'chira olmadi.");
      }
    } catch (error) {
      console.error("Kategoriyani o'chirishda xato:", error);
    }
  };

  // 4. Mahsulotni tahrirlash (PUT)
  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    try {
      const catId = typeof editingProduct.category === 'object' ? editingProduct.category?._id : editingProduct.category;
      
      const res = await fetch(`${API_URL}/products/${editingProduct._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...editingProduct,
          category: catId
        })
      });
      if (res.ok) {
        setEditingProduct(null);
        refreshProducts();
        alert("Mahsulot muvaffaqiyatli yangilandi!");
      }
    } catch (error) {
      console.error("Yangilashda xato:", error);
    }
  };

  // 5. Yangi kategoriya qo'shish (POST)
  const handleAddCategory = async (e) => {
    e.preventDefault();
    const cleanName = newCategoryName.trim();
    if (!cleanName) return;

    const exists = allCategories.some(cat => cat.name?.toLowerCase().trim() === cleanName.toLowerCase());
    if (exists) {
      alert(`⚠️ "${cleanName}" kategoriyasi allaqachon mavjud!`);
      setNewCategoryName('');
      return;
    }

    setCatLoading(true);
    try {
      const res = await fetch(`${API_URL}/categories`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: cleanName })
      });

      if (res.ok) {
        setNewCategoryName('');
        alert("🎉 Yangi kategoriya muvaffaqiyatli qo'shildi!");
        await fetchDashboardCategories();
        if (typeof refreshProducts === 'function') refreshProducts();
      } else {
        alert("Kategoriya qo'shishda server xato berdi.");
      }
    } catch (error) {
      console.error("Kategoriya qo'shishda xato:", error);
    } finally {
      setCatLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6 bg-slate-50 min-h-screen">
      
      {/* Sarlavha */}
      <div className="border-b pb-4">
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Admin Dashboard 🛠️</h1>
        <p className="text-xs text-slate-500 mt-1">Do'kon ma'lumotlari va kategoriyalarni boshqarish joyi.</p>
      </div>

      {/* Tahrirlash oynasi (Modal) */}
      {editingProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 rounded-2xl max-w-md w-full space-y-4 shadow-xl">
            <h3 className="text-base font-bold text-slate-900">✏️ Mahsulotni tahrirlash</h3>
            <form onSubmit={handleUpdateProduct} className="space-y-3">
              <input
                type="text"
                value={editingProduct.name}
                onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                className="w-full border p-2.5 rounded-xl text-sm focus:outline-none focus:border-cyan-500"
                required
              />
              <input
                type="number"
                value={editingProduct.price}
                onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                className="w-full border p-2.5 rounded-xl text-sm focus:outline-none focus:border-cyan-500"
                required
              />
              <input
                type="text"
                value={editingProduct.img}
                onChange={(e) => setEditingProduct({ ...editingProduct, img: e.target.value })}
                className="w-full border p-2.5 rounded-xl text-sm focus:outline-none focus:border-cyan-500"
                required
              />
              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setEditingProduct(null)} className="w-1/2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2 rounded-xl text-xs transition">
                  Bekor qilish
                </button>
                <button type="submit" className="w-1/2 bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-2 rounded-xl text-xs transition">
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 🏷️ 1. YANGI KATEGORIYA QO'SHISH VA O'CHIRISH BLOKI */}
      <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <span className="text-lg">🏷️</span>
          <h3 className="text-sm font-bold text-slate-900">Kategoriyalar boshqaruvi</h3>
        </div>
        
        {/* Qo'shish formasi */}
        <form onSubmit={handleAddCategory} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Kategoriya nomini yozing..."
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            className="flex-grow border p-2.5 rounded-xl text-xs focus:outline-none focus:border-cyan-500 transition bg-slate-50"
            required
          />
          <button
            type="submit"
            disabled={catLoading}
            className={`sm:w-44 font-bold p-2.5 rounded-xl transition text-xs shadow-sm ${
              catLoading 
                ? 'bg-slate-300 text-slate-500 cursor-not-allowed' 
                : 'bg-slate-900 hover:bg-slate-800 text-white'
            }`}
          >
            {catLoading ? "Qo'shilmoqda..." : "➕ Kategoriya qo'shish"}
          </button>
        </form>

        {/* 🔥 KATEGORIYALARNI O'CHIRISH UCHUN KICHKINA BADGE BUTTONLAR RO'YXATI */}
        <div className="pt-2">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Mavjud kategoriyalar (O'chirish uchun x ustiga bosing):</p>
          <div className="flex flex-wrap gap-2">
            {allCategories.map((cat) => (
              <div 
                key={cat._id} 
                className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 px-2.5 py-1 rounded-xl text-xs font-semibold transition"
              >
                <span>{cat.name}</span>
                <button
                  type="button"
                  onClick={() => handleDeleteCategory(cat._id, cat.name)}
                  className="text-rose-500 hover:text-rose-700 font-bold hover:bg-rose-50 w-4 h-4 flex items-center justify-center rounded-full transition text-[10px]"
                  title="Kategoriyani o'chirish"
                >
                  ✕
                </button>
              </div>
            ))}
            {allCategories.length === 0 && (
              <p className="text-xs text-slate-400 italic">Hozircha kategoriyalar yo'q.</p>
            )}
          </div>
        </div>
      </div>

      {/* 📦 2. YANGI MAHSULOT QO'SHISH FORMASI */}
      <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <span className="text-lg">📦</span>
          <h3 className="text-sm font-bold text-slate-900">Yangi mahsulot qo'shish</h3>
        </div>
        
        <form onSubmit={handleAddProduct} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="Mahsulot nomi"
            value={newProduct.name}
            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
            className="border p-2.5 rounded-xl text-xs focus:outline-none focus:border-cyan-500 transition"
            required
          />
          <input
            type="number"
            placeholder="Narxi (so'm)"
            value={newProduct.price}
            onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
            className="border p-2.5 rounded-xl text-xs focus:outline-none focus:border-cyan-500 transition"
            required
          />
          
          <select
            value={newProduct.category}
            onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
            className="border p-2.5 rounded-xl text-xs focus:outline-none focus:border-cyan-500 transition bg-white text-slate-700"
            required
          >
            <option value="">-- Kategoriyani tanlang --</option>
            {allCategories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Rasm URL havolasi"
            value={newProduct.img}
            onChange={(e) => setNewProduct({ ...newProduct, img: e.target.value })}
            className="border p-2.5 rounded-xl text-xs focus:outline-none focus:border-cyan-500 transition"
            required
          />
          <textarea
            placeholder="Mahsulot haqida batafsil ma'lumot"
            value={newProduct.desc}
            onChange={(e) => setNewProduct({ ...newProduct, desc: e.target.value })}
            className="border p-2.5 rounded-xl text-xs focus:outline-none focus:border-cyan-500 transition sm:col-span-2 h-16 resize-none"
          />
          <button
            type="submit"
            className="sm:col-span-2 bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold p-2.5 rounded-xl transition text-xs shadow-sm"
          >
            + Mahsulotni bazaga qo'shish
          </button>
        </form>
      </div>

      {/* 📊 JADVAL */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-3 border-b bg-slate-100">
          <h3 className="font-bold text-slate-800 text-xs">Ombordagi mavjud mahsulotlar ({products.length} ta)</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 border-b font-bold uppercase tracking-wider">
                <th className="p-3">Rasm</th>
                <th className="p-3">Nomi</th>
                <th className="p-3">Kategoriya</th>
                <th className="p-3">Narxi</th>
                <th className="p-3 text-center">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {products.map((p) => {
                const catName = typeof p.category === 'object' ? p.category?.name : p.category;
                return (
                  <tr key={p._id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3">
                      <img src={p.img} alt={p.name} className="w-8 h-8 object-cover rounded-lg border bg-slate-100" />
                    </td>
                    <td className="p-3 font-bold text-slate-900">{p.name}</td>
                    <td className="p-3 text-slate-500">
                      <span className="bg-slate-100 text-slate-700 text-[10px] px-2 py-0.5 rounded font-medium">
                        {catName || "Yo'q"}
                      </span>
                    </td>
                    <td className="p-3 font-black text-slate-900">{p.price?.toLocaleString()} so'm</td>
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => setEditingProduct(p)}
                          className="bg-amber-50 hover:bg-amber-100 text-amber-700 font-bold text-[11px] px-2 py-1 rounded-lg transition"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(p._id)}
                          className="bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-[11px] px-2 py-1 rounded-lg transition"
                        >
                          🗑️ Del
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}