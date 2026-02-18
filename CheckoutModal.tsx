'use client';

import { X, Lock, CreditCard, MapPin, Mail, Phone, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, FormEvent } from 'react';
import { useCart } from '../contexts/CartContext';
import { getStripe } from '../lib/stripe';

interface CheckoutModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const CheckoutModal = ({ isOpen, onClose }: CheckoutModalProps) => {
    const { items, getSubtotal, clearCart } = useCart();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
    });

    const subtotal = getSubtotal();
    const deliveryFee = 0; // Free delivery in Agadir
    const total = subtotal + deliveryFee;

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            // Validate Morocco address
            const addressLower = formData.address.toLowerCase();
            const moroccoKeywords = ['maroc', 'morocco', 'agadir', 'casablanca', 'rabat', 'tanger', 'marrakech', 'fès', 'fes', 'meknès', 'meknes', 'oujda', 'kenitra', 'tetouan', 'safi', 'temara', 'mohammedia', 'khouribga', 'el jadida', 'beni mellal', 'nador', 'taza', 'settat'];

            const hasMorocco = moroccoKeywords.some(keyword => addressLower.includes(keyword));

            if (!hasMorocco) {
                setError('Désolé, nous ne livrons qu\'au Maroc uniquement.');
                setIsLoading(false);
                return;
            }

            // Call API to create Stripe Checkout Session
            const response = await fetch('/api/checkout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    items,
                    customerInfo: formData,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Erreur lors du paiement');
            }

            // Redirect to Stripe Checkout using session URL
            if (data.sessionUrl) {
                window.location.href = data.sessionUrl;
            } else {
                throw new Error('URL de session Stripe introuvable');
            }
        } catch (err: any) {
            setError(err.message || 'Une erreur est survenue');
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* Backdrop */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[110]"
                    />
                )}
            </AnimatePresence>

            {/* Modal */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed inset-0 z-[111] flex items-center justify-center p-4 overflow-y-auto"
                    >
                        <div className="bg-[#0c0617] border border-lime-500/20 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                            {/* Header */}
                            <div className="sticky top-0 bg-gradient-to-r from-[#0c0617] to-[#1e1b4b]/50 border-b border-lime-500/20 p-6 flex items-center justify-between">
                                <h2 className="text-2xl font-black text-white uppercase">
                                    <CreditCard className="inline w-6 h-6 mr-2 text-lime-400" />
                                    Paiement Sécurisé
                                </h2>
                                <button
                                    onClick={onClose}
                                    className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                                    aria-label="Close checkout"
                                >
                                    <X className="w-6 h-6 text-neutral-400" />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="p-6 space-y-6">
                                {/* Security Badge */}
                                <div className="bg-lime-500/10 border border-lime-500/30 rounded-lg p-4 flex items-center gap-3">
                                    <Lock className="w-5 h-5 text-lime-400" />
                                    <p className="text-lime-400 text-sm font-medium">
                                        Paiement 100% sécurisé via Stripe
                                    </p>
                                </div>

                                {/* Agadir Only Notice */}
                                <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-lg p-4">
                                    <p className="text-indigo-300 text-sm font-medium">
                                        📍 Livraison disponible uniquement à Agadir
                                    </p>
                                </div>

                                {/* Order Summary */}
                                <div className="bg-neutral-900/50 border border-neutral-800 rounded-lg p-4">
                                    <h3 className="text-white font-bold mb-3 uppercase text-sm">Résumé de la commande</h3>
                                    <div className="space-y-2">
                                        {items.filter(item => !item.isQuote).map((item) => (
                                            <div key={item.id} className="flex justify-between text-sm">
                                                <span className="text-neutral-400">
                                                    {item.title} x{item.quantity}
                                                </span>
                                                <span className="text-white font-medium">{item.price}</span>
                                            </div>
                                        ))}
                                        <div className="border-t border-neutral-700 pt-2 mt-2">
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-neutral-400">Sous-total</span>
                                                <span className="text-white">{subtotal} DH</span>
                                            </div>
                                            <div className="flex justify-between text-sm mb-2">
                                                <span className="text-neutral-400">Livraison</span>
                                                <span className="text-lime-400 font-medium">Gratuite</span>
                                            </div>
                                            <div className="flex justify-between font-bold text-lg border-t border-neutral-700 pt-2">
                                                <span className="text-white">Total</span>
                                                <span className="text-lime-400">{total} DH</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Customer Form */}
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="flex items-center gap-2 text-white font-medium mb-2 text-sm">
                                            <User className="w-4 h-4 text-lime-400" />
                                            Nom complet *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 rounded-lg text-white focus:border-lime-500 focus:outline-none transition-colors"
                                            placeholder="Votre nom"
                                        />
                                    </div>

                                    <div>
                                        <label className="flex items-center gap-2 text-white font-medium mb-2 text-sm">
                                            <Mail className="w-4 h-4 text-lime-400" />
                                            Email *
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 rounded-lg text-white focus:border-lime-500 focus:outline-none transition-colors"
                                            placeholder="votre@email.com"
                                        />
                                    </div>

                                    <div>
                                        <label className="flex items-center gap-2 text-white font-medium mb-2 text-sm">
                                            <Phone className="w-4 h-4 text-lime-400" />
                                            Téléphone *
                                        </label>
                                        <input
                                            type="tel"
                                            required
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 rounded-lg text-white focus:border-lime-500 focus:outline-none transition-colors"
                                            placeholder="+212 6XX XXX XXX"
                                        />
                                    </div>

                                    <div>
                                        <label className="flex items-center gap-2 text-white font-medium mb-2 text-sm">
                                            <MapPin className="w-4 h-4 text-lime-400" />
                                            Adresse de livraison (Maroc) *
                                        </label>
                                        <textarea
                                            required
                                            value={formData.address}
                                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                            rows={3}
                                            className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 rounded-lg text-white focus:border-lime-500 focus:outline-none transition-colors resize-none"
                                            placeholder="Rue, quartier, ville, Maroc"
                                        />
                                    </div>

                                    {/* Error Message */}
                                    {error && (
                                        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                                            <p className="text-red-400 text-sm font-medium">{error}</p>
                                        </div>
                                    )}

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full px-8 py-4 rounded-lg bg-gradient-to-r from-lime-400 to-lime-500 text-black font-black uppercase tracking-wide hover:from-lime-500 hover:to-lime-600 transition-all shadow-lg hover:shadow-lime-500/50 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isLoading ? (
                                            <span className="flex items-center justify-center gap-2">
                                                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                                                Chargement...
                                            </span>
                                        ) : (
                                            `Payer ${total} DH`
                                        )}
                                    </button>

                                    <p className="text-neutral-500 text-xs text-center">
                                        En cliquant, vous acceptez nos conditions de vente et serez redirigé vers Stripe pour un paiement sécurisé.
                                    </p>
                                </form>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default CheckoutModal;
