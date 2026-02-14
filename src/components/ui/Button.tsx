import { ButtonHTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
    leftIcon?: ReactNode;
}

const variantStyles: Record<string, string> = {
    primary:
        'bg-[var(--color-primary)] text-white shadow-sm hover:bg-[var(--color-primary-light)] hover:-translate-y-px active:translate-y-0',
    secondary:
        'bg-transparent border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10',
    ghost:
        'bg-transparent text-[var(--color-text-muted)] hover:bg-black/5 hover:text-[var(--color-text-main)]',
    outline:
        'bg-transparent border border-[var(--color-border)] text-[var(--color-text-main)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]',
};

const sizeStyles: Record<string, string> = {
    sm: 'text-sm py-1.5 px-3 rounded-md gap-1.5',
    md: 'text-sm py-2 px-4 rounded-lg gap-2',
    lg: 'text-base py-3 px-6 rounded-lg gap-2',
};

export function Button({
    children,
    className,
    variant = 'primary',
    size = 'md',
    isLoading,
    leftIcon,
    disabled,
    ...props
}: ButtonProps) {
    return (
        <button
            className={clsx(
                'inline-flex items-center justify-center font-medium cursor-pointer',
                'transition-all duration-200',
                'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
                variantStyles[variant],
                sizeStyles[size],
                className
            )}
            disabled={isLoading || disabled}
            {...props}
        >
            {isLoading && <Loader2 className="animate-spin w-4 h-4" />}
            {!isLoading && leftIcon && <span>{leftIcon}</span>}
            {children}
        </button>
    );
}
