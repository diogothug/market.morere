import { render, screen } from '@testing-library/react';
import Home from './page';
import { vi, describe, it, expect, beforeEach } from 'vitest';

// ── Mocks ──
vi.mock('next/image', () => ({
    default: (props: any) => <img {...props} alt={props.alt} />,
}));

const mockSetIsCartOpen = vi.fn();
const mockAddItem = vi.fn();

// Toast Mock
const mockAddToast = vi.fn();
vi.mock('@/context/ToastContext', () => ({
    useToast: () => ({
        addToast: mockAddToast,
    }),
}));

vi.mock('@/context/CartContext', () => ({
    useCart: () => ({
        setIsCartOpen: mockSetIsCartOpen,
        itemCount: 2,
        items: [],
        addItem: mockAddItem,
    }),
}));

vi.mock('@/lib/mocks', () => ({
    MOCK_CYCLES: [
        {
            id: 'c1',
            status: 'OPEN',
            alias: 'Ciclo Teste',
            deliveryDate: new Date('2024-01-01'),
            ordersClose: new Date('2023-12-30'),
        }
    ],
    MOCK_AVAILABILITY: [
        {
            id: 'a1',
            cycleId: 'c1',
            price: 10,
            curatedPrice: 10,
            qtyAvailable: 50,
            qtyReserved: 5,
            productId: 'p1',
            product: {
                id: 'p1',
                name: 'Produto Teste',
                category: 'Hortifruti',
                unit: 'kg',
                image: '/test.jpg',
                description: 'Descrição teste',
                producerId: 'p1',
                basePrice: 10,
            }
        },
        {
            id: 'a2',
            cycleId: 'c1',
            price: 8,
            curatedPrice: null,
            qtyAvailable: 30,
            qtyReserved: 2,
            productId: 'p2',
            product: {
                id: 'p2',
                name: 'Produto Segundo',
                category: 'Hortifruti',
                unit: 'un',
                image: '/test2.jpg',
                description: 'Descrição segunda',
                producerId: 'p1',
                basePrice: 8,
            }
        }
    ],
}));

vi.mock('lucide-react', () => ({
    ShoppingBag: (props: any) => <div data-testid="icon-shopping-bag" {...props} />,
    Plus: (props: any) => <div data-testid="icon-plus" {...props} />,
    Check: (props: any) => <div data-testid="icon-check" {...props} />,
    Leaf: (props: any) => <div data-testid="icon-leaf" {...props} />,
    Search: (props: any) => <div data-testid="icon-search" {...props} />,
    Truck: (props: any) => <div data-testid="icon-truck" {...props} />,
    Clock: (props: any) => <div data-testid="icon-clock" {...props} />,
    ArrowRight: (props: any) => <div data-testid="icon-arrow-right" {...props} />,
    Heart: (props: any) => <div data-testid="icon-heart" {...props} />,
    MapPin: (props: any) => <div data-testid="icon-map-pin" {...props} />,
    Star: (props: any) => <div data-testid="icon-star" {...props} />,
    AlertCircle: (props: any) => <div data-testid="icon-alert-circle" {...props} />,
}));

// ── Test Suite ──
describe('Home Page', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    // ── Estrutura Principal ──

    it('deve renderizar a navbar com logo e nome do app', () => {
        render(<Home />);
        const elements = screen.getAllByText(/Morere\.prod/);
        expect(elements.length).toBeGreaterThan(0);
    });

    it('deve renderizar o título do hero e o ciclo ativo', () => {
        render(<Home />);
        expect(screen.getByText('Ciclo da Semana')).toBeDefined();
        expect(screen.getByText('Ciclo Teste')).toBeDefined();
    });

    it('deve exibir a data de entrega do ciclo formatada', () => {
        render(<Home />);
        const dateText = screen.getByText((content) =>
            content.includes('Entregas:')
        );
        expect(dateText).toBeDefined();
    });

    // ── Produtos ──

    it('deve renderizar o título da seção de produtos', () => {
        render(<Home />);
        expect(screen.getByText('Da Terra')).toBeDefined();
    });

    it('deve renderizar todos os produtos disponíveis', () => {
        render(<Home />);
        expect(screen.getByText('Produto Teste')).toBeDefined();
        expect(screen.getByText('Produto Segundo')).toBeDefined();
    });

    it('deve exibir o preço correto dos produtos', () => {
        render(<Home />);
        expect(screen.getByText('R$ 10.00')).toBeDefined();
        expect(screen.getByText('R$ 8.00')).toBeDefined();
    });

    it('deve exibir o badge de contagem de itens disponíveis', () => {
        render(<Home />);
        expect(screen.getByText('2 itens disponíveis')).toBeDefined();
    });

    // ── Carrinho ──

    it('deve exibir o contador do carrinho na navbar', () => {
        render(<Home />);
        expect(screen.getByText('2')).toBeDefined();
    });

    it('deve ter o botão de abrir carrinho acessível', () => {
        render(<Home />);
        const cartButton = screen.getByLabelText('Abrir carrinho');
        expect(cartButton).toBeDefined();
    });

    // ── Categorias ──

    it('deve renderizar tags de categorias quando houver produtos', () => {
        render(<Home />);
        const elements = screen.getAllByText('Hortifruti');
        expect(elements.length).toBeGreaterThanOrEqual(1);
    });

    // ── Footer ──

    it('deve renderizar o footer com texto do app', () => {
        render(<Home />);
        expect(screen.getByText('Conectando produtores locais diretamente a você.')).toBeDefined();
    });
});
