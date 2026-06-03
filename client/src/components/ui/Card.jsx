import React from 'react';

const baseClass = 'gradient-surface rounded-4xl p-6 shadow-card transition duration-300 hover:shadow-soft hover:-translate-y-1';

const variants = {
  default: baseClass,
  subtle: 'rounded-4xl p-6 bg-white/80 border border-white/60 shadow-card',
  outline: 'rounded-3xl p-6 border border-slate-200 bg-white/70',
  glass: 'glass-card',
};

const Card = ({
  children,
  variant = 'default',
  className = '',
  as: Tag = 'div',
  ...props
}) => {
  const classes = `${variants[variant] || variants.default} ${className}`;
  return (
    <Tag className={classes} {...props}>
      {children}
    </Tag>
  );
};

export default Card;
