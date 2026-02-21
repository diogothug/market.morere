import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { CheckoutForm } from './CheckoutForm';
import { vi, describe, it, expect, beforeEach } from 'vitest';

// ── Mocks ──

const mockPush = vi.fn();
vi.mock('next/navigation', () => ({
    useRouter: () => ({ push: mockPush }),
}));

const mockClearCart = vi.fn();
const mockItems = [
    {
        availabilityId: 'a1',
        productName: 'Bolo de Aipim',
        unit: 'un',
        price: 15.0,
        quantity: 2,
        image: '/bolo.jpg',
    },
    {
        availabilityId: 'a2',
        productName: 'Rúcula Orgânica',
        unit: 'maço',
        price: 3.5,
        quantity: 3,
        image: '/rucula.jpg',
    },
];

vi.mock('@/context/CartContext', () => ({
    useCart: () => ({
        items: mockItems,
        subtotal: 40.5,
        clearCart: mockClearCart,
    }),
}));

const mockAddOrder = vi.fn();
vi.mock('@/store/useAppStore', () => ({
    useAppStore: () => ({
        addOrder: mockAddOrder,
    }),
}));

const mockAddToast = vi.fn();
vi.mock('@/context/ToastContext', () => ({
    useToast: () => ({
        addToast: mockAddToast,
    }),
}));

vi.mock('lucide-react', () => ({
    Send: (props: any) => <span data-testid="icon-send" {...props} />,
    MessageCircle: (props: any) => <span data-testid="icon-message" {...props} />,
    Loader2: (props: any) => <span data-testid="icon-loader" {...props} />,
}));

// ── Testes ──

describe('CheckoutForm', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    // ── Renderização Inicial ──

    it('deve renderizar campos obrigatórios do formulário', () => {
        render(<CheckoutForm />);

        expect(screen.getByLabelText('Nome Completo')).toBeDefined();
        expect(screen.getByLabelText('WhatsApp / Telefone')).toBeDefined();
        expect(screen.getByLabelText('Endereço de Entrega')).toBeDefined();
    });

    it('deve exibir os 3 métodos de pagamento', () => {
        render(<CheckoutForm />);

        expect(screen.getByText('💸 PIX')).toBeDefined();
        expect(screen.getByText('💵 Dinheiro')).toBeDefined();
        expect(screen.getByText('💳 Cartão')).toBeDefined();
    });

    it('deve exibir o total correto no botão de confirmar', () => {
        render(<CheckoutForm />);

        expect(screen.getByText(/R\$ 40\.50/)).toBeDefined();
    });

    it('deve renderizar a opção de assinatura semanal', () => {
        render(<CheckoutForm />);

        expect(screen.getByText('🌱 Quero receber toda semana!')).toBeDefined();
    });

    // ── Interação ──

    it('deve permitir preencher nome e telefone', () => {
        render(<CheckoutForm />);

        const nameInput = screen.getByLabelText('Nome Completo') as HTMLInputElement;
        const phoneInput = screen.getByLabelText('WhatsApp / Telefone') as HTMLInputElement;

        fireEvent.change(nameInput, { target: { value: 'João Silva' } });
        fireEvent.change(phoneInput, { target: { value: '75999991234' } });

        expect(nameInput.value).toBe('João Silva');
        expect(phoneInput.value).toBe('75999991234');
    });

    it('deve trocar o método de pagamento ao clicar', () => {
        render(<CheckoutForm />);

        const dinheiroBtn = screen.getByText('💵 Dinheiro');
        fireEvent.click(dinheiroBtn);

        // O botão selecionado deve ter classes do estado ativo
        expect(dinheiroBtn.className).toContain('bg-[var(--color-primary)]');
    });

    it('deve permitir marcar a checkbox de assinatura', () => {
        render(<CheckoutForm />);

        // Buscar o checkbox pela label associada
        const subscriptionLabel = screen.getByText('🌱 Quero receber toda semana!');
        const checkbox = subscriptionLabel.closest('label')?.querySelector('input[type="checkbox"]') as HTMLInputElement;

        expect(checkbox.checked).toBe(false);
        fireEvent.click(checkbox);
        expect(checkbox.checked).toBe(true);
    });

    // ── Submissão ──

    it('deve chamar addOrder e clearCart ao submeter o formulário', async () => {
        render(<CheckoutForm />);

        // Preencher campos obrigatórios
        fireEvent.change(screen.getByLabelText('Nome Completo'), { target: { value: 'Maria' } });
        fireEvent.change(screen.getByLabelText('WhatsApp / Telefone'), { target: { value: '75999' } });
        fireEvent.change(screen.getByLabelText('Endereço de Entrega'), { target: { value: 'Rua A' } });

        // Submeter
        const submitButton = screen.getByRole('button', { name: /Confirmar Pedido/i });
        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(mockAddOrder).toHaveBeenCalledTimes(1);
        }, { timeout: 3000 });

        await waitFor(() => {
            expect(mockClearCart).toHaveBeenCalledTimes(1);
        });
    });

    it('deve redirecionar para success após submissão', async () => {
        render(<CheckoutForm />);

        fireEvent.change(screen.getByLabelText('Nome Completo'), { target: { value: 'Maria' } });
        fireEvent.change(screen.getByLabelText('WhatsApp / Telefone'), { target: { value: '75999' } });
        fireEvent.change(screen.getByLabelText('Endereço de Entrega'), { target: { value: 'Rua A' } });

        const submitButton = screen.getByRole('button', { name: /Confirmar Pedido/i });
        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(mockPush).toHaveBeenCalledWith('/checkout/success?subscription=false');
        }, { timeout: 3000 });
    });

    // ── Acessibilidade ──

    it('deve ter IDs únicos em todos os campos de input', () => {
        render(<CheckoutForm />);

        const ids = ['checkout-name', 'checkout-phone', 'checkout-address', 'checkout-neighborhood', 'checkout-notes'];
        ids.forEach(id => {
            expect(document.getElementById(id)).not.toBeNull();
        });
    });

    it('deve ter o formulário com id para testes automatizados', () => {
        render(<CheckoutForm />);
        expect(document.getElementById('checkout-form')).not.toBeNull();
    });

    // ── Mensagem Emocional ──

    it('deve exibir mensagem emocional sobre o produtor local', () => {
        render(<CheckoutForm />);
        expect(screen.getByText(/produtor local começa a preparar/)).toBeDefined();
    });

    it('deve exibir a explicação sobre WhatsApp para confirmação', () => {
        render(<CheckoutForm />);
        expect(screen.getByText(/Enviaremos a confirmação por WhatsApp/)).toBeDefined();
    });
});
