'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from './ProductCard';

const products = [
    {
        id: 1,
        title: 'Logo Commerce Néon',
        price: 'Sur Devis',
        image: '/images/440487717_2171839459834122_6594110190099504090_n.jpg',
        category: 'PROFESSIONNEL',
        rating: 5.0,
    },
    {
        id: 2,
        title: 'Décoration Murale Rose',
        price: '1200 DH',
        image: '/images/467856744_17903099790064427_8374472036375721063_n.jpg',
        category: 'DÉCO INTÉRIEUR',
        rating: 4.9,
    },
    {
        id: 3,
        title: 'Enseigne Personnalisée',
        price: 'À partir de 800 DH',
        image: '/images/474180675_17909902404064427_1620101574379574361_n.jpg',
        category: 'ARTISTIQUE',
        rating: 5.0,
    },
    {
        id: 4,
        title: 'Néon Événementiel',
        price: 'Location / Vente',
        image: '/images/474930305_17911324257064427_1628916852927095885_n.jpg',
        category: 'ÉVÉNEMENT',
        rating: 4.8,
    },
    {
        id: 5,
        title: 'Enseigne Bar & Lounge',
        price: 'Sur Devis',
        image: '/images/499040135_17923332885064427_2000284672816082705_n.jpg',
        category: 'PROFESSIONNEL',
        rating: 5.0,
    },
    {
        id: 6,
        title: 'Néon Mural Abstrait',
        price: '950 DH',
        image: '/images/561757066_17939085276064427_692173319068701617_n.jpg',
        category: 'ARTISTIQUE',
        rating: 4.9,
    },
    {
        id: 7,
        title: 'Logo Restaurant LED',
        price: 'Sur Devis',
        image: '/images/565247364_17939869101064427_5465650562577161566_n.jpg',
        category: 'PROFESSIONNEL',
        rating: 5.0,
    },
    {
        id: 8,
        title: 'Veilleuse Enfant Néon',
        price: '450 DH',
        image: '/images/609203065_17947568574064427_4464950644529588863_n.jpg',
        category: 'DÉCO INTÉRIEUR',
        rating: 4.8,
    },
];

const FeaturedProducts = () => {
    const [showAll, setShowAll] = useState(false);

    const displayedProducts = showAll ? products : products.slice(0, 4);

    return (
        <section className="py-24 bg-[#0c0617] relative" id="creations">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-black text-white mb-4 uppercase">
                            NOS <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-lime-600">CRÉATIONS</span>
                        </h2>
                        <p className="text-neutral-400 text-lg">Découvrez nos dernières réalisations lumineuses pour nos clients à Agadir.</p>
                    </div>
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="px-8 py-3 rounded-full border border-neutral-800 text-white font-bold hover:bg-white hover:text-black transition-all bg-neutral-900/50 backdrop-blur-md active:scale-95"
                    >
                        {showAll ? 'VOIR MOINS' : 'VOIR TOUT'}
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <AnimatePresence mode="popLayout">
                        {displayedProducts.map((product, index) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{
                                    duration: 0.4,
                                    delay: showAll ? (index >= 4 ? (index - 4) * 0.1 : 0) : 0,
                                    ease: "easeOut"
                                }}
                                layout
                            >
                                <ProductCard product={{ ...product, price: product.price }} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

export default FeaturedProducts;
