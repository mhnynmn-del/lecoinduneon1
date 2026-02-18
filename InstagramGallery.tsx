'use client';

import { Instagram, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import DomeGallery from './DomeGallery';

const InstagramGallery = () => {
    return (
        <section className="py-24 bg-[#0c0617] relative overflow-hidden border-t border-white/5">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
                        NOTRE PORTFOLIO <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-indigo-500 drop-shadow-[0_0_10px_rgba(163,230,53,0.3)]">INSTAGRAM</span>
                    </h2>
                    <h3 className="text-xl md:text-2xl font-bold text-neutral-200 mb-2">Inspirations & Réalisations</h3>
                    <p className="text-neutral-400">
                        Suivez-nous sur <span className="text-lime-400 font-medium">@lecoinduneon</span> pour voir nos dernières créations à Agadir.
                    </p>
                </div>

                {/* 3D Dome Gallery Grid */}
                <div className="relative w-full h-[600px] md:h-[800px] mb-16 rounded-3xl overflow-hidden border border-neutral-800 bg-neutral-900/20">
                    <DomeGallery
                        fit={0.8}
                        minRadius={600}
                        maxVerticalRotationDeg={0}
                        segments={34}
                        dragDampening={2}
                        grayscale={false}
                    />

                    {/* Subtle overlay for better label readability */}
                    <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0c0617] to-transparent pointer-events-none z-10" />
                </div>

                {/* Action Button */}
                <div className="flex justify-center">
                    <Link
                        href="https://www.instagram.com/lecoinduneon"
                        target="_blank"
                        className="group relative inline-flex items-center gap-3 px-8 py-4 bg-transparent rounded-full font-bold text-white tracking-wider overflow-hidden border border-lime-500/50 hover:border-lime-500 transition-all duration-300 shadow-[0_4px_15px_-3px_rgba(163,230,53,0.3)] hover:shadow-[0_8px_25px_-5px_rgba(163,230,53,0.5)]"
                    >
                        {/* Gradient background on hover */}
                        <span className="absolute inset-0 w-0 bg-gradient-to-r from-lime-600 via-indigo-600 to-indigo-900 group-hover:w-full transition-all duration-500 ease-out -z-10 opacity-80"></span>

                        <Instagram className="w-5 h-5" />
                        <span>VOIR PLUS SUR INSTAGRAM</span>
                        <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />

                        {/* Subtle glow under button */}
                        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-2 bg-lime-500/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    </Link>
                </div>
            </div>

            {/* Background decoration */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-indigo-900/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
        </section>
    );
};

export default InstagramGallery;
