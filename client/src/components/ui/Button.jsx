import React from 'react';

const baseStyles = 'inline-flex items-center justify-center gap-2 rounded-2xl font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-200';

const variantStyles = {
  primary: 'bg-brand-600 text-white shadow-card hover:bg-brand-500 hover:shadow-soft',
  secondary: 'border border-slate-200 bg-white/70 text-slate-700 hover:border-brand-200 hover:text-brand-700',
  ghost: 'text-slate-600 hover:text-brand-600 hover:bg-brand-50/60',
  gradient: 'bg-gradient-to-r from-brand-500 via-accent-400 to-brand-600 text-white shadow-soft hover:brightness-105',
};

const sizeStyles = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-base',
  lg: 'px-6 py-3 text-lg',
  xl: 'px-8 py-4 text-lg',
};

const Button = ({
  as: Component = 'button',
  children,
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  className = '',
  ...props
}) => {
  const variantClass = variantStyles[variant] || variantStyles.primary;
  const sizeClass = sizeStyles[size] || sizeStyles.md;

  return (
    <Component className={`${baseStyles} ${variantClass} ${sizeClass} ${className}`} {...props}>
      {leftIcon && <span className="shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </Component>
  );
};

export default Button;
