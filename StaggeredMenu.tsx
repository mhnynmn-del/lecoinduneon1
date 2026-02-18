'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { X, Menu as MenuIcon, Instagram, Facebook, Twitter, ArrowRight } from 'lucide-react';

interface MenuItem {
    label: string;
    ariaLabel: string;
    link: string;
}

interface SocialItem {
    label: string;
    link: string;
}

interface StaggeredMenuProps {
    items: MenuItem[];
    socialItems?: SocialItem[];
    position?: 'left' | 'right';
    displaySocials?: boolean;
    displayItemNumbering?: boolean;
    menuButtonColor?: string;
    openMenuButtonColor?: string;
    changeMenuColorOnOpen?: boolean;
    colors?: string[];
    logoUrl?: string;
    accentColor?: string;
    onMenuOpen?: () => void;
    onMenuClose?: () => void;
    externalToggle?: () => void;
}

export interface StaggeredMenuRef {
    toggleMenu: () => void;
}

const StaggeredMenu = React.forwardRef<StaggeredMenuRef, StaggeredMenuProps>(({
    items,
    socialItems = [],
    position = 'right',
    displaySocials = true,
    displayItemNumbering = true,
    menuButtonColor = '#ffffff',
    openMenuButtonColor = '#ffffff',
    changeMenuColorOnOpen = true,
    colors = ['#0c0617', '#1e1b4b'], // Deep Purple theme
    logoUrl,
    accentColor = '#a3e635', // lime-400
    onMenuOpen,
    onMenuClose,
    externalToggle,
}, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
    const socialRef = useRef<HTMLDivElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);

    const toggleMenu = () => {
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    };

    // Expose toggleMenu to parent component
    React.useImperativeHandle(ref, () => ({
        toggleMenu
    }));

    const openMenu = () => {
        setIsOpen(true);
        onMenuOpen?.();

        document.body.style.overflow = 'hidden';

        const tl = gsap.timeline();

        // Ensure container is visible
        gsap.set(containerRef.current, { visibility: 'visible' });

        tl.to(overlayRef.current, {
            opacity: 1,
            duration: 0.4,
            display: 'block',
            ease: 'power2.out'
        });

        // 3D Entrance Animation
        tl.fromTo(menuRef.current,
            {
                x: position === 'right' ? '100%' : '-100%',
                rotationY: position === 'right' ? 90 : -90,
                transformOrigin: position === 'right' ? 'right center' : 'left center',
                opacity: 0
            },
            {
                x: 0,
                rotationY: 0,
                opacity: 1,
                duration: 1,
                ease: 'power3.out',
            },
            "-=0.3"
        );

        tl.fromTo(
            itemsRef.current.filter(Boolean),
            { x: 100, opacity: 0, rotationX: -30, z: -100 },
            {
                x: 0,
                opacity: 1,
                rotationX: 0,
                z: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: 'back.out(1.5)'
            },
            "-=0.6"
        );

        if (displaySocials && socialRef.current) {
            tl.fromTo(
                socialRef.current,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' },
                "-=0.3"
            );
        }
    };

    const closeMenu = () => {
        document.body.style.overflow = '';

        const tl = gsap.timeline({
            onComplete: () => {
                setIsOpen(false);
                gsap.set(containerRef.current, { visibility: 'hidden' });
                onMenuClose?.();
            }
        });

        tl.to(itemsRef.current.filter(Boolean), {
            x: -20,
            opacity: 0,
            duration: 0.3,
            stagger: 0.03,
            ease: 'power2.in',
        });

        tl.to(menuRef.current, {
            x: position === 'right' ? '100%' : '-100%',
            rotationY: position === 'right' ? 90 : -90,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.in',
        }, "-=0.2");

        tl.to(overlayRef.current, {
            opacity: 0,
            duration: 0.4,
            display: 'none',
            ease: 'power2.in'
        }, "-=0.4");
    };

    return (
        <div ref={containerRef} style={{ visibility: 'hidden' }} className="fixed inset-0 z-[100] pointer-events-none">
            {/* Internal Toggle Button - HIDDEN, controlled externally */}
            {/* Overlay */}
            <div
                ref={overlayRef}
                onClick={closeMenu}
                className="absolute inset-0 bg-black/80 backdrop-blur-md hidden opacity-0 pointer-events-auto cursor-pointer"
            />

            {/* Menu Drawer (Slide Page) */}
            <div
                ref={menuRef}
                style={{
                    background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`,
                    right: position === 'right' ? 0 : 'auto',
                    left: position === 'left' ? 0 : 'auto',
                    perspective: '800px',
                }}
                className="absolute top-0 h-screen w-full max-w-[500px] flex flex-col p-8 md:p-16 pt-32 shadow-[0_0_50px_rgba(0,0,0,0.5)] border-l border-white/5 pointer-events-auto overflow-y-auto gpu-accelerate"
            >
                {/* Branding / Logo Area */}
                <div className="mb-16 flex items-center gap-4">
                    {logoUrl ? (
                        <img src={logoUrl} alt="Logo" className="h-14 w-auto rounded-lg shadow-[0_0_15px_rgba(163,230,53,0.2)]" />
                    ) : (
                        <div className="w-12 h-12 bg-lime-400 rounded-lg flex items-center justify-center font-black text-black text-xl">L</div>
                    )}
                    <div>
                        <h2 className="text-xl font-black text-white tracking-tighter uppercase leading-none">
                            Le Coin du <span className="text-lime-400">Néon</span>
                        </h2>
                        <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold">L&apos;Art de la Lumière</p>
                    </div>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 space-y-4 md:space-y-6">
                    {items.map((item, idx) => (
                        <div
                            key={idx}
                            ref={(el) => { itemsRef.current[idx] = el; }}
                            className="group"
                        >
                            <Link
                                href={item.link}
                                onClick={closeMenu}
                                aria-label={item.ariaLabel}
                                className="flex items-center justify-between group"
                            >
                                <div className="flex items-center gap-4 md:gap-6">
                                    {displayItemNumbering && (
                                        <span className="text-[10px] md:text-xs font-bold text-white/20 group-hover:text-lime-400 transition-colors tracking-widest">
                                            0{idx + 1}/
                                        </span>
                                    )}
                                    <span className="text-4xl md:text-6xl font-black text-white group-hover:text-lime-400 transition-all group-hover:translate-x-4 duration-500 uppercase tracking-tighter hover:drop-shadow-[0_0_15px_rgba(163,230,53,0.5)]">
                                        {item.label}
                                    </span>
                                </div>
                                <ArrowRight className="text-lime-400 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500" />
                            </Link>
                        </div>
                    ))}
                </nav>

                {/* Socials & Contact ("Instagram Page" style) */}
                {displaySocials && (
                    <div ref={socialRef} className="mt-16 pt-10 border-t border-white/5">
                        <div className="bg-white/5 rounded-3xl p-6 border border-white/5 hover:border-lime-400/30 transition-colors group/insta">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 p-[2px]">
                                        <div className="w-full h-full rounded-full bg-[#0c0617] flex items-center justify-center">
                                            <Instagram size={18} className="text-white" />
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-white">@lecoinduneon</h4>
                                        <p className="text-[10px] text-white/40 font-medium">Suivez nos créations</p>
                                    </div>
                                </div>
                                <a
                                    href="https://www.instagram.com/lecoinduneon"
                                    target="_blank"
                                    className="px-4 py-2 bg-lime-400 text-black text-[10px] font-black rounded-full hover:scale-105 transition-transform"
                                >
                                    S&apos;ABONNER
                                </a>
                            </div>

                            <div className="flex gap-4">
                                {socialItems.filter(s => !s.label.toLowerCase().includes('instagram')).map((social, idx) => {
                                    const Icon =
                                        social.label.toLowerCase().includes('facebook') ? Facebook :
                                            social.label.toLowerCase().includes('twitter') ? Twitter : null;

                                    return (
                                        <a
                                            key={idx}
                                            href={social.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/60 hover:text-lime-400 hover:bg-white/10 transition-all"
                                        >
                                            {Icon ? <Icon size={20} /> : <span className="text-[10px] font-bold">{social.label[0]}</span>}
                                        </a>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="mt-8 flex justify-between items-center text-[10px] font-bold text-white/20 uppercase tracking-widest">
                            <span>Agadir, Maroc</span>
                            <span>© 2024 Le Coin du Néon</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
});

StaggeredMenu.displayName = 'StaggeredMenu';

export default StaggeredMenu;
