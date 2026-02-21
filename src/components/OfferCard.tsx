'use client';

import { Offer, Producer, useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/Button';
import { Clock, MapPin, Check, User } from 'lucide-react';
import { useState } from 'react';

interface OfferCardProps {
    offer: Offer;
}

export function OfferCard({ offer }: OfferCardProps) {
    const { producers, addOrder } = useAppStore();
    const producer = producers.find(p => p.id === offer.producerId);
    const [reserved, setReserved] = useState(false);

    // Format Relative Time (e.g., "Há 2 horas")
    const getTimeAgo = (dateStr: string) => {
        const date = new Date(dateStr);
        const now = new Date();
        const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

        if (diffInSeconds < 60) return 'Agora mesmo';
        if (diffInSeconds < 3600) return `Há ${Math.floor(diffInSeconds / 60)} min`;
        if (diffInSeconds < 86400) return `Há ${Math.floor(diffInSeconds / 3600)} horas`;
        return 'Ontem';
    };

    const handleReserve = () => {
        // Simula reserva rápida - Fluxo "Eu Quero"
        setReserved(true);
        // Na prática, adicionaria ao carrinho e já abriria modal ou whatsapp
        // Aqui vamos simular checkout direto
        addOrder({
            userId: 'u1',
            total: offer.price,
            items: [{
                offerId: offer.id,
                productName: offer.productName,
                quantity: 1,
                price: offer.price,
                priceAtPurchase: offer.price,
                producerId: offer.producerId
            }],
            isSubscription: false
        });
    };

    if (!producer) return null;

    return (
        <div className="bg-white border-b border-gray-100 p-4 last:border-0 hover:bg-gray-50 transition-colors">
            {/* Header: Producer & Time */}
            <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 overflow-hidden border border-gray-100">
                        {/* Placeholder Avatar */}
                        <User size={20} />
                    </div>
                    <div>
                        <h3 className="font-bold text-[#1a3a3d] text-sm leading-tight">{producer.name}</h3>
                        <p className="text-xs text-[var(--color-text-muted)] flex items-center gap-0.5">
                            <MapPin size={10} /> {producer.location}
                        </p>
                    </div>
                </div>
                <div className="text-xs text-[var(--color-text-muted)] font-medium flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded-full">
                    <Clock size={10} />
                    {getTimeAgo(offer.createdAt)}
                </div>
            </div>

            {/* Content: Product & Description */}
            <div className="pl-[3.25rem]">
                <div className="mb-2">
                    <h4 className="text-lg font-bold text-[#1a3a3d]">{offer.productName}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{offer.description}</p>
                </div>

                {/* Offer Details (Price & Qty) */}
                <div className="flex items-center gap-4 mb-3">
                    <span className="font-bold text-[#1a3a3d] text-base">
                        R$ {offer.price.toFixed(2)} <span className="text-xs font-normal text-gray-400">/ {offer.unit}</span>
                    </span>
                    {offer.type === 'PROMO' && (
                        <span className="text-[10px] font-bold text-white bg-orange-500 px-2 py-0.5 rounded-full uppercase tracking-wider">
                            Promoção
                        </span>
                    )}
                    {offer.availableQuantity < 5 && (
                        <span className="text-[10px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full animate-pulse">
                            Só {offer.availableQuantity} restam
                        </span>
                    )}
                </div>

                {/* Initial Interaction */}
                {reserved ? (
                    <div className="flex items-center gap-2 text-green-600 font-bold bg-green-50 p-2 rounded-lg animate-fade-in">
                        <Check size={18} />
                        Reserva enviada!
                    </div>
                ) : (
                    <div className="flex gap-2">
                        <Button onClick={handleReserve} size="sm" className="shadow-sm">
                            Eu Quero
                        </Button>
                        <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-600">
                            Perguntar
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}
