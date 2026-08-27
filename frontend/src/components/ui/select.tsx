import { SelectHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, options, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">{label}</label>}
        <select
          className={cn(
            "flex h-11 w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30",
            error && "border-rose-500",
            className
          )}
          ref={ref}
          {...props}
        >
          <option value="" disabled className="bg-slate-950 text-slate-400">Select an option...</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-slate-950 text-slate-100 py-1">
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p className="mt-1 text-xs text-rose-400 font-medium">{error}</p>}
      </div>
    );
  }
);
Select.displayName = "Select";
