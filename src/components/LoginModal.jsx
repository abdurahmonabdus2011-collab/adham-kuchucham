import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginModal({ onClose, setIsAdmin }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Sodda tekshirish: login va parol ikkalasi ham 'admin' bo'lsa kiradi
    if (username === 'admin' && password === 'admin') {
      setIsAdmin(true);
      onClose();
      navigate('/admin');
    } else {
      setError('Login yoki parol noto\'g\'ri! (admin / admin deb yozing)');
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0" onClick={onClose}></div>
      
      <div className="relative bg-white w-full max-w-md p-6 rounded-3xl shadow-2xl z-10 border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center border-b pb-4 mb-6">
          <h3 className="text-xl font-black text-slate-900">Tizimga kirish 👤</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-slate-800 text-xl">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">Foydalanuvchi nomi</label>
            <input 
              type="text" 
              placeholder="admin" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm outline-none focus:border-cyan-500 font-medium"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">Maxfiy parol</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm outline-none focus:border-cyan-500 font-medium"
              required
            />
          </div>

          {error && <p className="text-xs font-bold text-rose-500 bg-rose-50 p-3 rounded-xl border border-rose-100">{error}</p>}

          <button 
            type="submit" 
            className="w-full bg-slate-950 hover:bg-slate-850 text-white font-black p-3.5 rounded-xl text-sm transition mt-2 shadow-lg shadow-slate-950/10"
          >
            Kirish
          </button>
        </form>
      </div>
    </div>
  );
}