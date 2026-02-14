import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import clsx from 'clsx';
import { CartProvider } from '@/context/CartContext';
import { CartSidebar } from '@/components/CartSidebar';
import { ToastProvider } from '@/context/ToastContext';
import { ToastContainer } from '@/components/ui/Toast';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: 'Morere.prod | Marketplace Local',
  description: 'Conectando produtores locais diretamente a você.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={clsx(inter.variable, playfair.variable, 'bg-[var(--color-bg)] text-[var(--color-text-main)] antialiased')}>
        <ToastProvider>
          <CartProvider>
            {children}
            <CartSidebar />
          </CartProvider>
          <ToastContainer />
        </ToastProvider>
      </body>
    </html>
  );
}
