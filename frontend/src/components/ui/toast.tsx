import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { AlertCircle, CheckCircle, Info, XCircle } from 'lucide-react';

interface ToastProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'success' | 'error' | 'warning' | 'info';
  title: string;
  description?: string;
  onClose?: () => void;
}

export const Toast = forwardRef<HTMLDivElement, ToastProps>(
  ({ className, variant = 'info', title, description, onClose, ...props }, ref) => {
    const icons = {
      success: <CheckCircle className="h-5 w-5 text-green-500" />,
      error: <XCircle className="h-5 w-5 text-red-500" />,
      warning: <AlertCircle className="h-5 w-5 text-yellow-500" />,
      info: <Info className="h-5 w-5 text-blue-500" />,
    };

    return (
      <div ref={ref} className={cn("flex w-full max-w-sm overflow-hidden bg-white rounded-lg shadow-md border", className)} {...props}>
        <div className="flex items-center justify-center w-12 bg-gray-50 border-r">
          {icons[variant]}
        </div>
        <div className="px-4 py-2 -mx-3 flex-1">
          <div className="mx-3">
            <span className="font-semibold text-gray-800">{title}</span>
            {description && <p className="text-sm text-gray-600">{description}</p>}
          </div>
        </div>
      </div>
    );
  }
);
Toast.displayName = "Toast";
