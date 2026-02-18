'use client';

import Link from 'next/link';
import { ShoppingCart, Zap } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import StaggeredMenu, { type StaggeredMenuRef } from './StaggeredMenu';
import CartSidebar from './CartSidebar';
import CheckoutModal from './CheckoutModal';
import { useCart } from '../contexts/CartContext';

const Header = () => {
    const [isMobile, setIsMobile] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const menuRef = useRef<StaggeredMenuRef>(null);
    const { getItemCount } = useCart();
    const cartItemCount = getItemCount();

    useEffect(() => {
        // FORCED: Always show mobile menu for user preview
        const checkMobile = () => setIsMobile(true);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const navLinks = [
        { label: 'Accueil', ariaLabel: 'Aller à l\'accueil', link: '/' },
        { label: 'Nos Créations', ariaLabel: 'Voir nos créations', link: '#creations' },
        { label: 'Sur Mesure', ariaLabel: 'Demande sur mesure', link: '#sur-mesure' },
        { label: 'Contact', ariaLabel: 'Nous contacter', link: '#contact' },
    ];

    const socialItems = [
        { label: 'Instagram', link: 'https://www.instagram.com/lecoinduneon' },
        { label: 'Facebook', link: '#' },
        { label: 'Twitter', link: '#' }
    ];

    const handleCheckout = () => {
        setIsCartOpen(false);
        setIsCheckoutOpen(true);
    };

    return (
        <>
            <header className="fixed top-0 left-0 w-full z-50 bg-[#0c0617]/80 backdrop-blur-md border-b border-white/5">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <img
                            src="/logo.jpg"
                            alt="Le Coin du Néon"
                            className="h-10 md:h-12 w-auto rounded-lg shadow-[0_0_15px_rgba(163,230,53,0.3)] group-hover:shadow-[0_0_20px_rgba(163,230,53,0.5)] transition-all"
                        />
                        <span className="text-lg md:text-xl font-bold tracking-tighter text-white hidden sm:block">
                            LE COIN DU <span className="text-lime-400">NÉON</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.link}
                                className="text-neutral-300 hover:text-lime-400 transition-colors text-sm font-medium uppercase tracking-wide hover:drop-shadow-[0_0_5px_rgba(163,230,53,0.5)]"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Icons */}
                    <div className="flex items-center space-x-4">
                        {/* Large Visible Bolt Button */}
                        {isMobile && (
                            <button
                                onClick={() => menuRef.current?.toggleMenu()}
                                className="p-3 rounded-lg bg-lime-400 hover:bg-lime-500 transition-all active:scale-95 shadow-lg hover:shadow-[0_0_20px_rgba(163,230,53,0.6)] group"
                                aria-label="Toggle menu"
                            >
                                <Zap className="w-6 h-6 text-black transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" fill="currentColor" />
                            </button>
                        )}

                        <button
                            onClick={() => setIsCartOpen(true)}
                            className="text-neutral-300 hover:text-lime-400 transition-colors relative group mr-0"
                        >
                            <ShoppingCart className="w-6 h-6" />
                            {cartItemCount > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-lime-500 text-[10px] text-black font-bold group-hover:bg-lime-400 transition-colors animate-pulse">
                                    {cartItemCount}
                                </span>
                            )}
                        </button>

                        {/* Staggered Menu for Tablet and Mobile */}
                        {isMobile && (
                            <StaggeredMenu
                                ref={menuRef}
                                position="left"
                                items={navLinks}
                                socialItems={socialItems}
                                displaySocials
                                displayItemNumbering={true}
                                menuButtonColor="#ffffff"
                                openMenuButtonColor="#fff"
                                changeMenuColorOnOpen={true}
                                colors={['#0c0617', '#1e1b4b']}
                                accentColor="#a3e635"
                                logoUrl="/logo.jpg"
                                onMenuOpen={() => setIsMenuOpen(true)}
                                onMenuClose={() => setIsMenuOpen(false)}
                            />
                        )}
                    </div>
                </div>
            </header>

            {/* Cart Sidebar */}
            <CartSidebar
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                onCheckout={handleCheckout}
            />

            {/* Checkout Modal */}
            <CheckoutModal
                isOpen={isCheckoutOpen}
                onClose={() => setIsCheckoutOpen(false)}
            />
        </>
    );
};

export default Header;
