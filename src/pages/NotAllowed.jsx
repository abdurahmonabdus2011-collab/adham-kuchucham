import React from 'react';
import { Link } from 'react-router-dom';

export default function NotAllowed() {
  return (
    <div className="text-center py-20 space-y-4">
      <span className="text-6xl block">🔒</span>
      <h2 className="text-3xl font-black text-slate-900">Ruxsat berilmagan!</h2>
      <p className="text-gray-500 max-w-sm mx-auto">Sizda ushbu sahifaga kirish huquqi yo'q.</p>
      <Link to="/" className="inline-block bg-slate-950 text-white font-bold px-6 py-2.5 rounded-xl text-sm">
        Bosh sahifaga qaytish
      </Link>
    </div>
  );
}