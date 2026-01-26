import React from 'react';
import { AlertCircle } from 'lucide-react';

interface AlertProps {
  type?: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message: string;
  onClose?: () => void;
}

const Alert = React.memo<AlertProps>(function Alert({
  type = 'info',
  title,
  message,
  onClose,
}) {
  const bgColors = {
    success: 'bg-green-50 dark:bg-green-950/20 border-green-300 dark:border-green-800 text-green-900 dark:text-green-100',
    error: 'bg-red-50 dark:bg-red-950/20 border-red-300 dark:border-red-800 text-red-900 dark:text-red-100',
    warning: 'bg-yellow-50 dark:bg-yellow-950/20 border-yellow-300 dark:border-yellow-800 text-yellow-900 dark:text-yellow-100',
    info: 'bg-blue-50 dark:bg-blue-950/20 border-blue-300 dark:border-blue-800 text-blue-900 dark:text-blue-100',
  };

  return (
    <div className={`border rounded-lg p-3 sm:p-4 ${bgColors[type]}`} role="alert">
      <div className="flex items-start gap-2 sm:gap-3">
        <AlertCircle className="h-4 w-4 sm:h-5 sm:h-5 flex-shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          {title && <h3 className="font-semibold text-sm sm:text-base mb-1">{title}</h3>}
          <p className="text-xs sm:text-sm break-words">{message}</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-lg sm:text-xl font-semibold hover:opacity-70 transition-opacity flex-shrink-0 -mt-1 -mr-1 p-1"
            aria-label="Close alert"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
});

export default Alert;

// Toast-like alert function
export const showAlert = (message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info') => {
  // This is a simple implementation. In production, use a toast library like react-hot-toast
  console.log(`[${type.toUpperCase()}] ${message}`);
};
