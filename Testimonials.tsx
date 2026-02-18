'use client';

import { Star, Quote } from 'lucide-react';

const reviews = [
    {
        name: 'Client Satisfait',
        role: 'Avis Vérifié',
        text: "Des créations lumineuses de nouveaux styles ! Très bon service et service après-vente. Je recommande 5/5.",
        stars: 5,
    },
    {
        name: 'Walid Khatem',
        role: 'Local Guide',
        text: "It's a trusted company. Excellent travail sur mon enseigne personnalisée.",
        stars: 5,
    },
    {
        name: 'Софья Амри',
        role: 'Cliente',
        text: "Magnifique ! Le néon rose a transformé mon salon. Service rapide.",
        stars: 5,
    },
];

const Testimonials = () => {
    return (
        <section className="py-24 bg-neutral-900/20 relative overflow-hidden backdrop-blur-3xl border-y border-neutral-900">
            <div className="container mx-auto px-4">
                <div className="text-center mb-20">
                    <div className="inline-block px-3 py-1 bg-yellow-500/10 border border-yellow-500/20 rounded-full text-yellow-500 text-xs font-bold mb-4">
                        NOTE 5.0/5 SUR GOOGLE
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black text-white mb-4 uppercase">
                        CE QUE DISENT <span className="text-lime-500">NOS CLIENTS</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <div
                            key={index}
                            className="bg-neutral-950/60 p-10 rounded-3xl border border-neutral-800 hover:border-lime-500/30 transition-all duration-500 relative group"
                        >
                            <Quote className="absolute top-8 right-8 w-10 h-10 text-neutral-800 group-hover:text-lime-500/20 transition-colors" />

                            <div className="flex text-yellow-500 mb-6">
                                {[...Array(review.stars)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-current" />
                                ))}
                            </div>

                            <p className="text-lg text-neutral-300 italic mb-8 leading-relaxed font-light">
                                &quot;{review.text}&quot;
                            </p>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center font-bold text-lime-500">
                                    {review.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="text-white font-bold">{review.name}</h4>
                                    <p className="text-xs text-neutral-500 uppercase tracking-widest">{review.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
