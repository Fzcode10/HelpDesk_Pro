import type { InputHTMLAttributes } from 'react';
import { useEffect, useId, useRef } from 'react';
import { cn } from '../../utils/cn';

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  description?: string;
  error?: string;
  indeterminate?: boolean;
}

export function Checkbox({
  label,
  description,
  error,
  indeterminate = false,
  id,
  className,
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-start gap-2.5">
        <input
          ref={inputRef}
          id={checkboxId}
          type="checkbox"
          className={cn(
            'mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 accent-indigo-600',
            'focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1',
            'disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer',
            className
          )}
          {...props}
        />
        {(label || description) && (
          <div className="text-sm leading-5">
            {label && (
              <label
                htmlFor={checkboxId}
                className="font-medium text-slate-700 cursor-pointer select-none"
              >
                {label}
              </label>
            )}
            {description && (
              <p className="text-xs text-slate-500 mt-0.5">{description}</p>
            )}
          </div>
        )}
      </div>
      {error && (
        <p className="text-xs text-red-600 pl-6" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
