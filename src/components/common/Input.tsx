import React from 'react';
import { Input as ShadcnInput } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface InputProps extends React.ComponentProps<'input'> {
  label?: string;
  icon?: React.ReactNode;
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, icon, error, className, id, ...props }, ref) => {
    const inputElement = (
      <div className={cn('relative w-full', icon && 'has-[input]:pl-10')}>
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none flex items-center justify-center">
            {icon}
          </div>
        )}
        <ShadcnInput
          ref={ref}
          id={id}
          className={cn(icon && 'pl-10', error && 'border-red-500 focus-visible:ring-red-500', className)}
          {...props}
        />
        {error && (
          <p className="text-sm text-red-500 mt-1">{error}</p>
        )}
      </div>
    );

    if (label) {
      return (
        <div className="space-y-2 w-full">
          <Label htmlFor={id}>{label}</Label>
          {inputElement}
        </div>
      );
    }

    return inputElement;
  }
);

Input.displayName = 'Input';

export { Input };
