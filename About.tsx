'use client';

import { Sparkles, Palette, Zap } from 'lucide-react';

const About = () => {
    return (
        <section className="py-24 bg-[#0c0617] relative border-t border-white/5" id="sur-mesure">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Text Content */}
                    <div className="lg:w-1/2">
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-8 border-l-4 border-lime-500 pl-6 leading-tight uppercase">
                            Votre Expert en <br />
                            <span className="text-lime-500">Création d&apos;Enseignes</span>
                        </h2>

                        <p className="text-xl text-neutral-300 mb-10 leading-relaxed font-light">
                            &quot;Votre expert en création d&apos;enseignes lumineuses en néon. Des solutions d&apos;affichage uniques et sur mesure pour enseignes commerciales vibrantes, décorations intérieures originales ou pièces artistiques personnalisées.&quot;
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
                                    <Palette className="w-6 h-6 text-indigo-400" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold mb-1 uppercase tracking-wider">Design Unique</h4>
                                    <p className="text-sm text-neutral-500">Chaque pièce est une œuvre d&apos;art originale.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-lime-500/10 rounded-lg border border-lime-500/20">
                                    <Zap className="w-6 h-6 text-lime-400" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold mb-1 uppercase tracking-wider">Haute Qualité</h4>
                                    <p className="text-sm text-neutral-500">Néons durables et basse consommation.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Visual Showcase (Mockup) */}
                    <div className="hidden lg:block lg:w-1/2 relative">
                        <div className="relative aspect-video bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-800 p-8 flex items-center justify-center shadow-[0_0_50px_-10px_rgba(163,230,53,0.1)]">
                            {/* 
                  INTEGRATION POINT: REACT BITS
                  Place for a "Tilted Cover" or "Infinite Scroll" component here 
                */}
                            <div className="text-center">
                                <span className="text-6xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-lime-500 via-white to-indigo-500 drop-shadow-[0_0_20px_rgba(163,230,53,0.8)]">
                                    SUR <br /> MESURE
                                </span>
                            </div>

                            {/* Ambient glow */}
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-lime-500/20 rounded-full blur-3xl"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
