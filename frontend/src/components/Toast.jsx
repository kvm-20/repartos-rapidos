import { useEffect } from 'react';

export default function Toast({ msg, type = 'success' }) {
  const bg = type === 'error' ? 'bg-danger' : 'bg-[#1a1a2e]';
  return (
    <div
      className={`fixed bottom-7 right-7 ${bg} text-white px-5 py-3 rounded-xl text-sm font-medium z-[9999] shadow-modal
        animate-[fadeInUp_0.3s_ease]`}
      style={{ animation: 'fadeInUp 0.3s ease' }}
    >
      {msg}
    </div>
  );
}
