import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  fullWidth = false,
  className = '',
  ...props
}) => {
  const baseStyle = "font-medium transition-all duration-200 text-sm md:text-base tracking-tight rounded-md flex items-center justify-center";

  const variants = {
    primary: "bg-primary text-black hover:brightness-110 active:scale-95",
    secondary: "bg-card border border-white/10 text-textMain hover:border-primary/50",
    ghost: "text-textMuted hover:text-textMain bg-transparent"
  };

  const widthClass = fullWidth ? "w-full" : "px-6 py-3";

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};