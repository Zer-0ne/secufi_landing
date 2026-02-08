import React, { forwardRef } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '../../lib/cn';

export interface BadgeProps extends Omit<HTMLMotionProps<'span'>, 'size'> {
  variant?: 'success' | 'warning' | 'info' | 'neutral';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  pulse?: boolean;
  children?: React.ReactNode;
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      variant = 'neutral',
      size = 'md',
      icon,
      pulse = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    // Variant styles
    const variants = {
      success: cn(
        'bg-emerald-100 text-emerald-700',
        'border border-emerald-200'
      ),
      warning: cn(
        'bg-amber-100 text-amber-700',
        'border border-amber-200'
      ),
      info: cn(
        'bg-blue-100 text-blue-700',
        'border border-blue-200'
      ),
      neutral: cn(
        'bg-gray-100 text-gray-700',
        'border border-gray-200'
      ),
    };

    // Size styles
    const sizes = {
      sm: 'px-2 py-1 text-xs',
      md: 'px-3 py-1.5 text-sm',
    };

    return (
      <motion.span
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center',
          'font-medium rounded-full',
          'transition-all duration-200',
          variants[variant],
          sizes[size],
          pulse && 'animate-pulse',
          className
        )}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 25,
        }}
        {...props}
      >
        {icon && <span className="mr-1">{icon}</span>}
        {children}
      </motion.span>
    );
  }
);

Badge.displayName = 'Badge';

export default Badge;
