import React, { forwardRef } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '../../lib/cn';

export interface CardProps extends HTMLMotionProps<'div'> {
  variant?: 'glass' | 'solid' | 'outline' | 'gradient';
  hover?: 'lift' | 'glow' | 'border' | 'none';
  padding?: 'sm' | 'md' | 'lg' | 'none';
  children?: React.ReactNode;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = 'glass',
      hover = 'lift',
      padding = 'md',
      className,
      children,
      ...props
    },
    ref
  ) => {
    // Variant styles
    const variants = {
      glass: cn(
        'bg-white/70 dark:bg-slate-900/50',
        'backdrop-blur-xl backdrop-saturate-[180%]',
        'border border-white/20',
        'shadow-lg'
      ),
      solid: cn(
        'bg-surface-elevated',
        'border border-gray-200',
        'shadow-md'
      ),
      outline: cn(
        'bg-transparent',
        'border-2 border-gray-200',
        'hover:border-primary-light'
      ),
      gradient: cn(
        'bg-gradient-to-br from-white to-gray-50',
        'border border-gray-100',
        'shadow-lg'
      ),
    };

    // Padding styles
    const paddings = {
      none: '',
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8',
    };

    // Hover animation variants
    const hoverAnimations = {
      lift: {
        whileHover: {
          y: -4,
          boxShadow: '0 20px 25px rgba(0, 0, 0, 0.1), 0 8px 10px rgba(0, 0, 0, 0.04)',
          borderColor: 'rgba(255, 255, 255, 0.3)',
          transition: {
            type: 'spring' as const,
            stiffness: 400,
            damping: 25,
          },
        },
      },
      glow: {
        whileHover: {
          boxShadow: '0 0 40px rgba(13, 148, 136, 0.3)',
          transition: {
            duration: 0.3,
          },
        },
      },
      border: {
        whileHover: {
          borderColor: 'rgba(13, 148, 136, 0.5)',
          transition: {
            duration: 0.3,
          },
        },
      },
      none: {},
    };

    return (
      <motion.div
        ref={ref}
        className={cn(
          'rounded-2xl',
          'transition-all duration-300',
          variants[variant],
          paddings[padding],
          className
        )}
        {...(hover !== 'none' && hoverAnimations[hover])}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = 'Card';

// Compound components for card structure
export const CardHeader = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('mb-4', className)}
      {...props}
    >
      {children}
    </div>
  )
);

CardHeader.displayName = 'CardHeader';

export const CardTitle = forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, children, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(
        'text-xl font-semibold text-text-primary',
        'tracking-tight',
        className
      )}
      {...props}
    >
      {children}
    </h3>
  )
);

CardTitle.displayName = 'CardTitle';

export const CardDescription = forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, children, ...props }, ref) => (
    <p
      ref={ref}
      className={cn('text-sm text-text-secondary mt-1', className)}
      {...props}
    >
      {children}
    </p>
  )
);

CardDescription.displayName = 'CardDescription';

export const CardContent = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn('', className)} {...props}>
      {children}
    </div>
  )
);

CardContent.displayName = 'CardContent';

export const CardFooter = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('mt-6 pt-4 border-t border-gray-100', className)}
      {...props}
    >
      {children}
    </div>
  )
);

CardFooter.displayName = 'CardFooter';

export default Card;
