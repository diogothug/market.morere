'use client';

import { useToast } from '@/context/ToastContext';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import clsx from 'clsx';

const typeConfig = {
    success: {
        icon: CheckCircle,
        bg: 'bg-[var(--color-success)]',
        text: 'text-white',
    },
    error: {
        icon: XCircle,
        bg: 'bg-[var(--color-error)]',
        text: 'text-white',
    },
    info: {
        icon: Info,
        bg: 'bg-[var(--color-primary)]',
        text: 'text-white',
    },
};

export function ToastContainer() {
    const { toasts, removeToast } = useToast();

    if (toasts.length === 0) return null;

    return (
        <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
            {toasts.map(toast => {
                const config = typeConfig[toast.type];
                const Icon = config.icon;

                return (
                    <div
                        key={toast.id}
                        className={clsx(
                            'pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg min-w-[280px] max-w-[400px]',
                            'animate-slide-up',
                            config.bg,
                            config.text
                        )}
                        role="alert"
                    >
                        <Icon size={18} className="shrink-0" />
                        <p className="text-sm font-medium flex-1">{toast.message}</p>
                        <button
                            onClick={() => removeToast(toast.id)}
                            className="shrink-0 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
                            aria-label="Fechar notificação"
                        >
                            <X size={16} />
                        </button>
                    </div>
                );
            })}
        </div>
    );
}
