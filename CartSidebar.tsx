'use client';

import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../contexts/CartContext';
import { useState } from 'react';

interface CartSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    onCheckout: () => void;
}

const CartSidebar = ({ isOpen, onClose, onCheckout }: CartSidebarProps) => {
    const { items, removeFromCart, updateQuantity, getSubtotal, hasQuoteItems } = useCart();
    const [language] = useState<'fr' | 'en'>('fr'); // TODO: Connect to LanguageContext if exists

    const translations = {
        fr: {
            cart: 'PANIER',
            emptyCart: 'Votre panier est vide',
            emptyDescription: 'Ajoutez des articles pour commencer',
            subtotal: 'Sous-total',
            checkout: 'PASSER COMMANDE',
            requestQuote: 'DEMANDER UN DEVIS',
            quoteNotice: 'Articles sur devis dans le panier',
            contactForQuote: 'Contactez-nous pour un devis personnalisé',
        },
        en: {
            cart: 'CART',
            emptyCart: 'Your cart is empty',
            emptyDescription: 'Add items to get started',
            subtotal: 'Subtotal',
            checkout: 'CHECKOUT',
            requestQuote: 'REQUEST QUOTE',
            quoteNotice: 'Quote items in cart',
            contactForQuote: 'Contact us for a custom quote',
        },
    };

    const t = translations[language];
    const subtotal = getSubtotal();
    const hasQuotes = hasQuoteItems();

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
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                        className="fixed right-0 top-0 h-full w-full sm:w-[450px] bg-[#0c0617] border-l border-lime-500/20 shadow-2xl z-[101] flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-lime-500/20 bg-gradient-to-r from-[#0c0617] to-[#1e1b4b]/50">
                            <h2 className="text-2xl font-black text-white uppercase flex items-center gap-2">
                                <ShoppingBag className="w-6 h-6 text-lime-400" />
                                {t.cart}
                            </h2>
                            <button
                                onClick={onClose}
                                className="p-2 rounded-lg hover:bg-white/10 transition-colors group"
                                aria-label="Close cart"
                            >
                                <X className="w-6 h-6 text-neutral-400 group-hover:text-white transition-colors" />
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-4">
                            {items.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-center">
                                    <ShoppingBag className="w-16 h-16 text-neutral-700 mb-4" />
                                    <h3 className="text-xl font-bold text-neutral-400 mb-2">{t.emptyCart}</h3>
                                    <p className="text-neutral-600">{t.emptyDescription}</p>
                                </div>
                            ) : (
                                <AnimatePresence mode="popLayout">
                                    {items.map((item) => (
                                        <motion.div
                                            key={item.id}
                                            layout
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, x: 100 }}
                                            className="bg-neutral-900/50 border border-neutral-800 rounded-lg p-4 hover:border-lime-500/30 transition-colors"
                                        >
                                            <div className="flex gap-4">
                                                {/* Product Image Placeholder */}
                                                <div className="w-20 h-20 rounded-lg bg-neutral-800 flex-shrink-0 overflow-hidden">
                                                    <div className="w-full h-full flex items-center justify-center">
                                                        <span className="text-xs text-neutral-600 uppercase">{item.category}</span>
                                                    </div>
                                                </div>

                                                {/* Product Info */}
                                                <div className="flex-1 min-w-0">
                                                    <h4 className="text-white font-bold text-sm mb-1 truncate">{item.title}</h4>
                                                    <p className="text-lime-400 font-black text-base mb-2">
                                                        {item.price}
                                                        {item.isQuote && (
                                                            <span className="ml-2 text-xs text-neutral-500 font-normal">({t.quoteNotice})</span>
                                                        )}
                                                    </p>

                                                    {/* Quantity Controls */}
                                                    {!item.isQuote && (
                                                        <div className="flex items-center gap-2">
                                                            <button
                                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                                className="p-1 rounded bg-neutral-800 hover:bg-lime-400 hover:text-black transition-all group"
                                                                aria-label="Decrease quantity"
                                                            >
                                                                <Minus className="w-4 h-4" />
                                                            </button>
                                                            <span className="text-white font-bold w-8 text-center">{item.quantity}</span>
                                                            <button
                                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                                className="p-1 rounded bg-neutral-800 hover:bg-lime-400 hover:text-black transition-all group"
                                                                aria-label="Increase quantity"
                                                            >
                                                                <Plus className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Remove Button */}
                                                <button
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="p-2 rounded-lg hover:bg-red-500/20 transition-colors group self-start"
                                                    aria-label="Remove item"
                                                >
                                                    <Trash2 className="w-5 h-5 text-neutral-500 group-hover:text-red-400 transition-colors" />
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            )}
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <div className="border-t border-lime-500/20 p-6 bg-gradient-to-t from-[#1e1b4b]/30 to-transparent">
                                {/* Subtotal (only if there are non-quote items) */}
                                {subtotal > 0 && (
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-neutral-400 font-medium">{t.subtotal}</span>
                                        <span className="text-white font-black text-xl">{subtotal} DH</span>
                                    </div>
                                )}

                                {/* Quote Notice */}
                                {hasQuotes && (
                                    <div className="mb-4 p-3 bg-lime-500/10 border border-lime-500/30 rounded-lg">
                                        <p className="text-lime-400 text-sm font-medium">{t.contactForQuote}</p>
                                    </div>
                                )}

                                {/* Checkout Button */}
                                {hasQuotes ? (
                                    <a
                                        href="https://wa.me/212XXXXXXXXX" // TODO: Add actual WhatsApp number
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full block text-center px-8 py-4 rounded-lg bg-gradient-to-r from-lime-400 to-lime-500 text-black font-black uppercase tracking-wide hover:from-lime-500 hover:to-lime-600 transition-all shadow-lg hover:shadow-lime-500/50 active:scale-95"
                                    >
                                        {t.requestQuote}
                                    </a>
                                ) : (
                                    <button
                                        onClick={onCheckout}
                                        className="w-full px-8 py-4 rounded-lg bg-gradient-to-r from-lime-400 to-lime-500 text-black font-black uppercase tracking-wide hover:from-lime-500 hover:to-lime-600 transition-all shadow-lg hover:shadow-lime-500/50 active:scale-95"
                                    >
                                        {t.checkout}
                                    </button>
                                )}
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default CartSidebar;
