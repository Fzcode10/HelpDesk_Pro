import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Filter } from 'lucide-react';
import type { SelectOption } from '../../types';
import { cn } from '../../utils/cn';

export interface FilterDropdownProps<T extends string = string> {
  label: string;
  options: SelectOption<T>[];
  selectedValues: T[];
  onChange: (values: T[]) => void;
  multiple?: boolean;
  showIcon?: boolean;
  className?: string;
}

export function FilterDropdown<T extends string = string>({
  label,
  options,
  selectedValues,
  onChange,
  multiple = true,
  showIcon = true,
  className,
}: FilterDropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleToggle = (value: T) => {
    if (!multiple) {
      onChange(selectedValues.includes(value) ? [] : [value]);
      setIsOpen(false);
      return;
    }

    if (selectedValues.includes(value)) {
      onChange(selectedValues.filter((item) => item !== value));
    } else {
      onChange([...selectedValues, value]);
    }
  };

  return (
    <div ref={containerRef} className={cn('relative inline-block', className)}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={cn(
          'inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-sm font-medium transition-colors whitespace-nowrap',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
          selectedValues.length > 0
            ? 'border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
        )}
      >
        {showIcon && <Filter className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
        <span>{label}</span>
        {selectedValues.length > 0 && (
          <span className="rounded-full bg-indigo-600 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-white">
            {selectedValues.length}
          </span>
        )}
        <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-multiselectable={multiple}
          className="absolute left-0 z-40 mt-2 min-w-[13rem] rounded-xl border border-slate-200 bg-white py-1.5 shadow-lg"
        >
          <div className="max-h-60 overflow-y-auto">
            {options.map((option) => {
              const isSelected = selectedValues.includes(option.value);
              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  disabled={option.disabled}
                  onClick={() => handleToggle(option.value)}
                  className={cn(
                    'flex w-full items-center justify-between gap-2 px-3.5 py-2 text-left text-sm transition-colors',
                    'disabled:opacity-50 disabled:cursor-not-allowed',
                    isSelected
                      ? 'bg-indigo-50/60 font-medium text-indigo-700'
                      : 'text-slate-700 hover:bg-slate-50'
                  )}
                >
                  <span className="truncate">{option.label}</span>
                  {isSelected && (
                    <Check className="h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
          {selectedValues.length > 0 && (
            <div className="mt-1 border-t border-slate-100 px-3 pt-1.5">
              <button
                type="button"
                onClick={() => onChange([])}
                className="w-full rounded-md py-1 text-center text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              >
                Clear filter
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

