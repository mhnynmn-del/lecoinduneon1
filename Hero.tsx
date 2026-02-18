'use client';

import FaultyTerminal from './FaultyTerminal';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-[#0c0617]">

            {/* React Bits Background Integration */}
            <div className="absolute inset-0 z-0 opacity-40">
                <FaultyTerminal
                    scale={2}
                    digitSize={1.5}
                    scanlineIntensity={0.2}
                    glitchAmount={1.5}
                    flickerAmount={0.8}
                    noiseAmp={0.1}
                    chromaticAberration={0.5}
                    dither={0.2}
                    curvature={0.1}
                    tint="#a3e635" // Neon Lime tint
                    mouseReact={true}
                    mouseStrength={0.4}
                    brightness={0.8}
                    dpr={1}
                />
            </div>

            {/* Overlay Gradient */}
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0c0617] via-transparent to-[#0c0617]/50 pointer-events-none" />

            {/* Hero Content */}
            <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-lime-500/30 bg-lime-500/10 text-lime-400 text-xs font-bold tracking-widest uppercase mb-8"
                >
                    <Sparkles className="w-4 h-4" />
                    Experts en Néon Luminous à Agadir
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="text-5xl md:text-7xl lg:text-9xl font-black text-white tracking-tight mb-8 leading-none overflow-visible"
                >
                    L&apos;ART DU NÉON <br />
                    <motion.span
                        animate={{
                            textShadow: [
                                "0 0 10px rgba(163,230,53,0.3)",
                                "0 0 20px rgba(163,230,53,0.6)",
                                "0 0 10px rgba(163,230,53,0.3)"
                            ]
                        }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 via-indigo-500 to-indigo-700 inline-block"
                    >
                        PERSONNALISÉ
                    </motion.span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="text-lg md:text-2xl text-neutral-300 max-w-3xl mx-auto mb-12 font-light tracking-wide leading-relaxed"
                >
                    Illuminez votre espace avec des créations uniques.
                    Des enseignes vibrantes pour commerces aux pièces artistiques sur mesure.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <button className="group relative px-10 py-5 bg-transparent overflow-hidden rounded-full border border-lime-500 text-lime-400 font-bold tracking-wider hover:text-neutral-950 transition-colors duration-300">
                        <span className="absolute inset-0 w-full h-full bg-lime-500/10 group-hover:bg-lime-500 transition-all duration-300 ease-out"></span>
                        <span className="relative flex items-center gap-2 text-lg">
                            DEMANDER UN DEVIS <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                        </span>
                        <span className="absolute inset-0 rounded-full ring-2 ring-lime-500/50 blur-sm group-hover:blur-md transition-all"></span>
                    </button>

                    <button className="px-10 py-5 text-white font-bold tracking-wider hover:text-lime-400 transition-colors">
                        NOS CRÉATIONS
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
