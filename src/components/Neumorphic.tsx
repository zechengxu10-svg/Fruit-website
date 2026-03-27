import React from 'react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface NeumorphicProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  glass?: boolean;
}

export const Card = ({ children, className, glass, ...props }: NeumorphicProps) => {
  return (
    <div 
      className={cn(
        "rounded-[32px] p-6 transition-all duration-300",
        glass 
          ? "bg-white/40 backdrop-blur-xl border border-white/60 shadow-nm-flat" 
          : "bg-nm-bg shadow-nm-flat border border-white/20",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const InsetContainer = ({ children, className, ...props }: NeumorphicProps) => {
  return (
    <div 
      className={cn(
        "rounded-2xl p-4 bg-nm-bg shadow-nm-inset border border-white/10",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const DeepInsetContainer = ({ children, className, ...props }: NeumorphicProps) => {
  return (
    <div 
      className={cn(
        "rounded-3xl p-6 bg-nm-bg shadow-nm-deep-inset border border-white/5",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = ({ children, className, variant = 'secondary', size = 'md', ...props }: ButtonProps) => {
  const variants = {
    primary: "bg-nm-accent text-white shadow-nm-flat hover:shadow-nm-hover active:shadow-nm-inset",
    secondary: "bg-nm-bg text-nm-ink shadow-nm-flat hover:shadow-nm-hover active:shadow-nm-inset",
    ghost: "bg-transparent text-nm-muted hover:text-nm-ink hover:bg-white/10"
  };

  const sizes = {
    sm: "px-4 py-2 text-xs rounded-xl",
    md: "px-6 py-3 text-sm rounded-2xl font-bold",
    lg: "px-8 py-4 text-base rounded-3xl font-extrabold"
  };

  return (
    <button 
      className={cn(
        "flex items-center justify-center gap-2 transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export const IconButton = ({ children, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  return (
    <button 
      className={cn(
        "w-12 h-12 flex items-center justify-center rounded-2xl bg-nm-bg shadow-nm-flat text-nm-ink transition-all duration-200 hover:shadow-nm-hover active:shadow-nm-inset active:scale-90",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export const Modal = ({ isOpen, onClose, children }: ModalProps) => {
  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
    >
      <div className="absolute inset-0 bg-nm-bg/80 backdrop-blur-xl" onClick={onClose} />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="relative w-full max-w-5xl max-h-full overflow-y-auto rounded-[48px] bg-nm-bg shadow-nm-flat border border-white/40 p-8 md:p-12"
      >
        <div className="absolute top-8 right-8 z-10">
          <IconButton onClick={onClose} className="!w-10 !h-10">
            <X size={20} />
          </IconButton>
        </div>
        {children}
      </motion.div>
    </motion.div>
  );
};

import { X } from 'lucide-react';
