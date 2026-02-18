'use client';

import { ShoppingCart, Star, Zap, Check } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { MouseEvent, useState } from 'react';
import { useCart } from '../contexts/CartContext';

interface Product {
    id: number;
    title: string;
    price: string;
    image: string;
    category: string;
    rating: number;
}

interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const { addToCart } = useCart();
    const [isAdding, setIsAdding] = useState(false);
    const [justAdded, setJustAdded] = useState(false);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const isQuoteProduct = product.price.toLowerCase().includes('devis') ||
        product.price.toLowerCase().includes('quote');

    const handleAddToCart = () => {
        console.log('🛒 Add to Cart clicked for:', product.title);
        console.log('📦 Product data:', { id: product.id, title: product.title, price: product.price, isQuote: isQuoteProduct });

        setIsAdding(true);

        try {
            addToCart({
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                category: product.category,
                isQuote: isQuoteProduct,
            });
            console.log('✅ Item added to cart successfully');
        } catch (error) {
            console.error('❌ Error adding to cart:', error);
        }

        setTimeout(() => {
            setIsAdding(false);
            setJustAdded(true);
            setTimeout(() => setJustAdded(false), 2000);
        }, 300);
    };

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateY,
                rotateX,
                transformStyle: "preserve-3d",
            }}
            className="group relative bg-neutral-900/50 border border-neutral-800 rounded-xl overflow-hidden hover:border-lime-500/50 transition-colors duration-300 hover:shadow-[0_0_30px_-5px_rgba(163,230,53,0.3)]"
        >
            {/* 3D Inner Content */}
            <div style={{ transform: "translateZ(50px)", transformStyle: "preserve-3d" }}>
                <div className="aspect-square relative overflow-hidden bg-neutral-800/50">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 to-lime-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Placeholder for Product Image */}
                    <div className="w-full h-full flex items-center justify-center text-neutral-700">
                        <Zap className="w-12 h-12 opacity-20 group-hover:text-lime-500 group-hover:opacity-50 transition-all duration-500 transform group-hover:scale-110" />
                    </div>



                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[10px] font-bold text-white tracking-widest uppercase">
                        {product.category}
                    </div>

                    {/* Quote Badge */}
                    {isQuoteProduct && (
                        <div className="absolute top-4 right-4 bg-lime-500/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-black tracking-widest uppercase">
                            SUR DEVIS
                        </div>
                    )}
                </div>

                <div className="p-6" style={{ transform: "translateZ(30px)" }}>
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-white font-bold group-hover:text-lime-400 transition-colors uppercase tracking-wide">
                            {product.title}
                        </h3>
                        <div className="flex items-center gap-1 text-yellow-500">
                            <Star className="w-3 h-3 fill-current" />
                            <span className="text-[10px] font-bold">{product.rating}</span>
                        </div>
                    </div>
                    <p className="text-lime-400 font-black text-lg mb-4">{product.price}</p>

                    {/* Add to Cart Button - Always Visible */}
                    <button
                        onClick={handleAddToCart}
                        disabled={isAdding}
                        className={`w-full px-4 py-3 rounded-lg font-bold uppercase tracking-wide text-sm transition-all duration-300 flex items-center justify-center gap-2 ${justAdded
                                ? 'bg-green-500 text-white'
                                : 'bg-lime-400 text-black hover:bg-lime-500 hover:scale-105 active:scale-95'
                            } disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-lime-400/50`}
                    >
                        {justAdded ? (
                            <>
                                <Check className="w-5 h-5" />
                                <span>Ajouté!</span>
                            </>
                        ) : isAdding ? (
                            <>
                                <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                                <span>Ajout...</span>
                            </>
                        ) : (
                            <>
                                <ShoppingCart className="w-5 h-5" />
                                <span>Ajouter au panier</span>
                            </>
                        )}
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
