import React, { forwardRef } from 'react';
import { cn } from '../../lib/cn';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Show shimmer animation
   * @default true
   */
  shimmer?: boolean;
}

/**
 * Skeleton component for loading states
 * Matches the layout of content with animated shimmer effect
 *
 * @example
 * ```tsx
 * <Skeleton className="h-4 w-full" />
 * <Skeleton className="h-32 w-32 rounded-full" shimmer={false} />
 * ```
 */
const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  ({ shimmer = true, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-lg bg-gray-200',
          shimmer &&
            'animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]',
          className
        )}
        {...props}
      />
    );
  }
);

Skeleton.displayName = 'Skeleton';

export default Skeleton;
