import type { InputHTMLAttributes } from 'react';
import { useId } from 'react';
import type { SelectOption } from '../../types';
import { cn } from '../../utils/cn';

export interface RadioProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  description?: string;
}

export function Radio({
  label,
  description,
  id,
  className,
  ...props
}: RadioProps) {
  const generatedId = useId();
  const radioId = id ?? generatedId;

  return (
    <div className="flex items-start gap-2.5">
      <input
        id={radioId}
        type="radio"
        className={cn(
          'mt-0.5 h-4 w-4 border-slate-300 text-indigo-600 accent-indigo-600',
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
              htmlFor={radioId}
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
  );
}

export interface RadioGroupProps<T extends string = string> {
  label?: string;
  name: string;
  options: SelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
  orientation?: 'vertical' | 'horizontal';
  error?: string;
  className?: string;
}

export function RadioGroup<T extends string = string>({
  label,
  name,
  options,
  value,
  onChange,
  orientation = 'vertical',
  error,
  className,
}: RadioGroupProps<T>) {
  return (
    <fieldset className={cn('w-full', className)}>
      {label && (
        <legend className="mb-2 text-sm font-medium text-slate-700">
          {label}
        </legend>
      )}
      <div
        className={cn(
          'flex',
          orientation === 'vertical' ? 'flex-col gap-2.5' : 'flex-wrap gap-5'
        )}
      >
        {options.map((option) => (
          <Radio
            key={option.value}
            name={name}
            value={option.value}
            checked={value === option.value}
            disabled={option.disabled}
            onChange={() => onChange(option.value)}
            label={option.label}
            description={option.description}
          />
        ))}
      </div>
      {error && (
        <p className="mt-1.5 text-xs text-red-600" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}

