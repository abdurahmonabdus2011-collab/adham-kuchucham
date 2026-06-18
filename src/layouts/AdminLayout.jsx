import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';

export default function AdminLayout({ setIsAdmin }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsAdmin(false);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex bg-slate-100 font-sans antialiased">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col justify-between p-6 shrink-0">
        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-black tracking-tight text-cyan-400">MB ADMIN PANEL</h2>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mt-1">Boshqaruv tizimi</p>
          </div>
          
          <nav className="space-y-2">
            <Link to="/admin" className="block bg-slate-800 text-white font-bold p-3 rounded-xl text-sm transition">
              📦 Mahsulotlar paneli
            </Link>
            <Link to="/" className="block text-slate-400 hover:text-white hover:bg-slate-800 font-bold p-3 rounded-xl text-sm transition">
              🏠 Bosh sahifaga qaytish
            </Link>
          </nav>
        </div>

        <button 
          onClick={handleLogout}
          className="w-full bg-rose-600 hover:bg-rose-500 text-white font-bold p-3 rounded-xl text-sm transition"
        >
          Tizimdan chiqish
        </button>
      </aside>

      {/* Admin Kontent qismi */}
      <main className="flex-grow p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}