import clsx from 'clsx';
import { HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'flat' | 'elevated';
}

const variantStyles: Record<string, string> = {
    default: 'bg-white/75 backdrop-blur-md border border-white/50 shadow-sm',
    flat: 'bg-white border border-[var(--color-border)]',
    elevated: 'bg-white shadow-md border border-[var(--color-border)]/50',
};

export function Card({ className, children, variant = 'default', ...props }: CardProps) {
    return (
        <div
            className={clsx(
                'rounded-xl transition-shadow duration-200',
                variantStyles[variant],
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
