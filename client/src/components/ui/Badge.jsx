import React from 'react';

const variants = {
  default: 'bg-slate-100 text-slate-700',
  brand: 'bg-brand-100 text-brand-700',
  success: 'bg-emerald-100 text-emerald-700',
  warning: 'bg-amber-100 text-amber-700',
  error: 'bg-red-100 text-red-700',
  veg: 'bg-green-100 text-green-800',
  'non-veg': 'bg-red-100 text-red-800',
  vegan: 'bg-purple-100 text-purple-800',
};

const Badge = ({
  children,
  variant = 'default',
  className = '',
  ...props
}) => {
  const variantClass = variants[variant] || variants.default;
  
  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${variantClass} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};

export default Badge;
