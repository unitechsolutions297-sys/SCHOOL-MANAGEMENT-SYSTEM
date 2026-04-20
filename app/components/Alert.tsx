'use client';

import { ReactNode } from 'react';

interface AlertProps {
  type: 'success' | 'error' | 'info' | 'warning';
  children: ReactNode;
  onClose?: () => void;
}

export function Alert({ type, children, onClose }: AlertProps) {
  const colors = {
    success: 'bg-green-100 text-green-800 border-green-300',
    error: 'bg-red-100 text-red-800 border-red-300',
    info: 'bg-blue-100 text-blue-800 border-blue-300',
    warning: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  };

  return (
    <div
      className={`border px-4 py-3 rounded-lg flex justify-between items-center ${colors[type]}`}
    >
      <span>{children}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="text-lg font-bold hover:opacity-70"
        >
          ×
        </button>
      )}
    </div>
  );
}
