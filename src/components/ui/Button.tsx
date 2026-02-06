import React, { useState, forwardRef } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '../../lib/cn';

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'size'> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  magnetic?: boolean;
  children?: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      icon,
      iconPosition = 'right',
      loading = false,
      magnetic = false,
      className,
      children,
      onMouseMove,
      onMouseLeave,
      disabled,
      ...props
    },
    ref
  ) => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    // Magnetic hover effect
    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (magnetic && !disabled) {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.1;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.1;
        setPosition({ x, y });
        setIsHovering(true);
      }
      onMouseMove?.(e);
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (magnetic) {
        setPosition({ x: 0, y: 0 });
        setIsHovering(false);
      }
      onMouseLeave?.(e);
    };

    // Variant styles
    const variants = {
      primary: cn(
        'bg-gradient-to-br from-accent to-primary',
        'text-white font-semibold',
        'shadow-md hover:shadow-glow-accent',
        'border-none',
        'disabled:opacity-50 disabled:cursor-not-allowed'
      ),
      secondary: cn(
        'bg-surface-elevated',
        'text-text-primary font-semibold',
        'shadow-md hover:shadow-lg',
        'border border-gray-200',
        'hover:border-primary-light',
        'disabled:opacity-50 disabled:cursor-not-allowed'
      ),
      ghost: cn(
        'bg-transparent',
        'text-text-primary font-medium',
        'hover:bg-surface',
        'border-none',
        'disabled:opacity-50 disabled:cursor-not-allowed'
      ),
      outline: cn(
        'bg-transparent',
        'text-primary font-semibold',
        'border-2 border-primary',
        'hover:bg-primary hover:text-white',
        'disabled:opacity-50 disabled:cursor-not-allowed'
      ),
    };

    // Size styles
    const sizes = {
      sm: 'px-4 py-2 text-sm rounded-lg',
      md: 'px-8 py-4 text-base rounded-xl',
      lg: 'px-10 py-5 text-lg rounded-2xl',
    };

    return (
      <motion.button
        ref={ref}
        className={cn(
          'relative inline-flex items-center justify-center',
          'transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
          variants[variant],
          sizes[size],
          className
        )}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        disabled={disabled || loading}
        whileHover={!disabled ? { scale: 1.02 } : undefined}
        whileTap={!disabled ? { scale: 0.98 } : undefined}
        animate={
          magnetic && isHovering
            ? {
                x: position.x,
                y: position.y,
              }
            : { x: 0, y: 0 }
        }
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 25,
        }}
        {...props}
      >
        {/* Loading spinner */}
        {loading && (
          <svg
            className="animate-spin -ml-1 mr-3 h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}

        {/* Left icon */}
        {icon && iconPosition === 'left' && !loading && (
          <span className="mr-2">{icon}</span>
        )}

        {/* Button content */}
        <span>{children}</span>

        {/* Right icon */}
        {icon && iconPosition === 'right' && !loading && (
          <motion.span
            className="ml-2"
            animate={{ x: isHovering ? 4 : 0 }}
            transition={{ duration: 0.2 }}
          >
            {icon}
          </motion.span>
        )}

        {/* Ripple effect on click */}
        {!disabled && (
          <motion.span
            className="absolute inset-0 rounded-[inherit] pointer-events-none"
            initial={{ scale: 0, opacity: 0.5 }}
            whileTap={{
              scale: 2,
              opacity: 0,
              transition: { duration: 0.4 },
            }}
            style={{
              background:
                variant === 'primary'
                  ? 'rgba(255, 255, 255, 0.3)'
                  : 'rgba(13, 148, 136, 0.2)',
            }}
          />
        )}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
