/* Keyla Paguaga
  Added Notification component for success/error toasts.
*/
import React, { useEffect } from 'react';

export default function Notification({ visible, type = 'success', message, onClose, duration = 3500 }) {
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => onClose && onClose(), duration);
    return () => clearTimeout(t);
  }, [visible, duration, onClose]);

  if (!visible) return null;

  const bg = type === 'success' ? 'bg-green-600' : 'bg-red-600';

  return (
    <div className="fixed right-4 top-4 z-50">
      <div className={`${bg} rounded-md px-4 py-2 text-white shadow`}>{message}</div>
    </div>
  );
}
