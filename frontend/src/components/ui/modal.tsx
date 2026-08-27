import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';

interface ModalProps extends HTMLAttributes<HTMLDivElement> {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export const Modal = forwardRef<HTMLDivElement, ModalProps>(
  ({ className, isOpen, onClose, title, children, ...props }, ref) => {
    if (!isOpen) return null;
    
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
        <div 
          ref={ref} 
          className={cn(
            "bg-slate-900 border border-slate-800 text-slate-100 rounded-2xl shadow-2xl w-full max-w-lg p-6 relative overflow-hidden", 
            className
          )} 
          {...props}
        >
          <button 
            onClick={onClose} 
            className="absolute right-4 top-4 p-1.5 rounded-lg bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="h-4 w-4" />
          </button>
          {title && <h2 className="text-lg font-black text-white mb-4 pr-8">{title}</h2>}
          {children}
        </div>
      </div>
    );
  }
);
Modal.displayName = "Modal";
