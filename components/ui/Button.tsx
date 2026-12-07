import { ButtonHTMLAttributes, forwardRef } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50 h-12 px-8 py-2',
          variant === 'primary' && 'bg-[#0B3B2E] text-white hover:bg-[#0B3B2E]/90',
          variant === 'outline' && 'border border-[#0B3B2E] text-[#0B3B2E] hover:bg-[#0B3B2E]/10',
          variant === 'ghost' && 'hover:bg-[#0B3B2E]/10 text-[#0B3B2E]',
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';