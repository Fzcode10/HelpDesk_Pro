import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';

export interface LoadingStateProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  fullHeight?: boolean;
  className?: string;
}

const iconSizes: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-8 w-8',
};

export function LoadingState({
  message = 'Loading...',
  size = 'md',
  fullHeight = false,
  className,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex flex-col items-center justify-center gap-3 px-4 py-12 text-center',
        fullHeight && 'min-h-[320px]',
        className
      )}
    >
      <Loader2
        className={cn('animate-spin text-indigo-600', iconSizes[size])}
        aria-hidden="true"
      />
      {message && <p className="text-sm font-medium text-slate-600">{message}</p>}
    </div>
  );
}

