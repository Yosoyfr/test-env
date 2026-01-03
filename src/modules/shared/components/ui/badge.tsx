import { HTMLAttributes } from 'react';
import { cn } from '@/modules/shared/lib/utils';

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700',
        className,
      )}
      {...props}
    />
  );
}
