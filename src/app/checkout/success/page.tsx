'use client';

import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { CheckCircle, ArrowRight, Heart, Users, Smile } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState, Suspense } from 'react';

function SuccessContent() {
    const searchParams = useSearchParams();
    const isSubscription = searchParams.get('subscription') === 'true';
    const [showImpact, setShowImpact] = useState(false);

    useEffect(() => {
        // Animação seqüencial
        setTimeout(() => setShowImpact(true), 800);
    }, []);

    return (
        <div className="container-custom min-h-[80vh] flex flex-col items-center justify-center text-center py-12">

            {/* Ícone Animado */}
            <div className="mb-8 relative">
                <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center text-green-600 animate-scale-up">
                    <CheckCircle size={48} strokeWidth={3} />
                </div>
                {showImpact && (
                    <div className="absolute -top-2 -right-2 w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-yellow-800 shadow-lg animate-bounce-subtle">
                        <Smile size={24} />
                    </div>
                )}
            </div>

            <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-[#1a3a3d] mb-4">
                Obrigado!
            </h1>

            <p className="text-lg text-[var(--color-text-muted)] max-w-md mx-auto mb-10">
                Seu pedido foi confirmado e já enviamos o aviso para os produtores iniciarem a colheita.
            </p>

            {/* Impact Card (Emotional UX) */}
            <div className={`max-w-md w-full bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-1000 transform ${showImpact ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                <div className="bg-[var(--color-primary)] p-6 text-white text-left relative overflow-hidden">
                    <div className="absolute right-0 top-0 opacity-10 transform translate-x-1/3 -translate-y-1/3">
                        <Heart size={150} />
                    </div>

                    <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Seu Impacto Hoje</p>
                    <h3 className="text-2xl font-bold leading-tight mb-4">
                        Você apoiou diretamente <br />
                        <span className="text-yellow-300">3 famílias</span> de produtores.
                    </h3>

                    <div className="flex items-center gap-3 bg-white/10 backdrop-blur rounded-lg p-3">
                        <Users size={20} className="text-yellow-300" />
                        <p className="text-sm font-medium">100% do valor vai para a comunidade.</p>
                    </div>
                </div>

                {isSubscription && (
                    <div className="p-6 bg-yellow-50 text-yellow-800 text-sm font-bold flex items-center gap-3">
                        <Heart className="fill-yellow-600 text-yellow-600" />
                        <span>Sua assinatura garante renda recorrente para o campo!</span>
                    </div>
                )}
            </div>

            <div className="mt-12 flex flex-col md:flex-row gap-4">
                <Link href="/">
                    <Button variant="outline" size="lg">Voltar para Loja</Button>
                </Link>
                <a
                    href="https://wa.me/5575999999999"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-green-500/30"
                >
                    Acompanhar no WhatsApp <ArrowRight size={18} />
                </a>
            </div>
        </div>
    );
}

export default function SuccessPage() {
    return (
        <Suspense fallback={<div>Carregando...</div>}>
            <SuccessContent />
        </Suspense>
    );
}
