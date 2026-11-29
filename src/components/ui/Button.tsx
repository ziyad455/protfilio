import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ElementType } from 'react';
import { motion } from 'motion/react';
import { Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';

export type ButtonProps = (ButtonHTMLAttributes<HTMLButtonElement> | AnchorHTMLAttributes<HTMLAnchorElement>) & {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg' | 'icon';
    isLoading?: boolean;
    animate?: boolean;
    as?: ElementType;
    to?: string;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            className,
            variant = 'primary',
            size = 'md',
            isLoading = false,
            animate = true,
            as = 'button',
            children,
            ...props
        },
        ref
    ) => {
        const baseStyles =
            'inline-flex items-center justify-center rounded-sm font-medium disabled:pointer-events-none disabled:opacity-50 overflow-hidden relative cursor-pointer transition-all duration-300 ease-in-out hover:-translate-y-[2px] active:translate-y-[0px] active:scale-[0.98]';

        const variants = {
            primary: 'bg-accent text-accent-ink hover:bg-primary-strong',
            secondary: 'bg-surface text-ink hover:text-accent',
            outline: 'border border-line text-accent hover:border-accent',
            ghost: 'text-muted hover:bg-surface hover:text-ink',
        };

        const sizes = {
            sm: 'h-9 px-4 text-sm',
            md: 'h-11 px-6 text-base',
            lg: 'h-14 px-8 text-lg',
            icon: 'h-11 w-11 p-2',
        };

        const combinedClassName = cn(
            baseStyles,
            variants[variant],
            sizes[size],
            className
        );

        const MotionComponent = animate ? motion.create(as as any) : (as as any);
        const animationProps = {};

        // Explicitly extract disabled if it exists in props to avoid TS errors when used as an 'a' tag
        const isDisabled = (props as any).disabled || isLoading;

        return (
            <MotionComponent
                ref={ref}
                className={combinedClassName}
                disabled={isDisabled}
                {...animationProps}
                {...props}
            >
                {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                <span className={cn('flex items-center', isLoading && 'opacity-0')}>
                    {children}
                </span>

                {/* Absolute loader overlay to prevent button resizing when swapping text for loader */}
                {isLoading && (
                    <span className="absolute inset-0 flex items-center justify-center">
                        <Loader2 className="h-5 w-5 animate-spin" />
                    </span>
                )}
            </MotionComponent>
        );
    }
);

Button.displayName = 'Button';
