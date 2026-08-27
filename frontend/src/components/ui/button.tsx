import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'success' | 'gold' | 'saffron';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
    const variants = {
      primary:
        'bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold shadow-sm border border-[#2563EB]/40 active:scale-[0.99]',
      saffron:
        'bg-[#E65100] hover:bg-[#CC4400] text-white font-bold shadow-sm border border-[#FF6D00]/40 active:scale-[0.99]',
      gold:
        'bg-[#D97706] hover:bg-[#B45309] text-white font-bold shadow-sm border border-[#F59E0B]/40 active:scale-[0.99]',
      secondary:
        'bg-[#13223E] hover:bg-[#1A2D52] border border-[#213761] text-slate-200 hover:text-white',
      outline:
        'bg-transparent hover:bg-[#101E38] border border-[#263D66] text-slate-200 hover:text-white',
      danger:
        'bg-[#991B1B] hover:bg-[#7F1D1D] border border-red-700 text-white font-medium',
      success:
        'bg-[#047857] hover:bg-[#065F46] border border-emerald-700 text-white font-medium',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-xs rounded-lg',
      md: 'px-4 py-2 text-xs rounded-lg',
      lg: 'px-5 py-2.5 text-sm rounded-lg',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          'inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/50 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
