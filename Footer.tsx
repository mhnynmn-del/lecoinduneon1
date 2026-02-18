'use client';

import { Facebook, Instagram, Twitter, Mail, MapPin, Phone, Clock } from 'lucide-react';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-[#0c0617] border-t border-white/5 pt-20 pb-10 text-neutral-400" id="contact">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">

                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center gap-3 mb-8 group">
                            <img
                                src="/logo.jpg"
                                alt="Le Coin du Néon"
                                className="h-10 w-auto rounded-md shadow-[0_0_10px_rgba(163,230,53,0.2)]"
                            />
                            <span className="text-xl font-bold tracking-tighter text-white uppercase">
                                Le Coin du <span className="text-lime-400">Néon</span>
                            </span>
                        </Link>
                        <p className="text-sm leading-relaxed mb-8 font-light">
                            L&apos;expert en création d&apos;enseignes lumineuses à Agadir. Nous donnons vie à vos idées avec des néons vibrants et durables.
                        </p>
                        <div className="flex space-x-5">
                            <a href="https://www.instagram.com/lecoinduneon" target="_blank" className="text-neutral-500 hover:text-lime-400 transition-all transform hover:scale-110"><Instagram className="w-6 h-6" /></a>
                            <a href="#" className="text-neutral-500 hover:text-indigo-500 transition-all transform hover:scale-110"><Facebook className="w-6 h-6" /></a>
                            <a href="#" className="text-neutral-500 hover:text-lime-400 transition-all transform hover:scale-110"><Twitter className="w-6 h-6" /></a>
                        </div>
                    </div>

                    {/* Boutique */}
                    <div>
                        <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">BOUTIQUE</h4>
                        <ul className="space-y-4 text-sm font-light">
                            <li><Link href="#" className="hover:text-lime-400 transition-colors">Nos Créations</Link></li>
                            <li><Link href="#" className="hover:text-lime-400 transition-colors">Sur Mesure</Link></li>
                            <li><Link href="#" className="hover:text-lime-400 transition-colors">Pour Commerces</Link></li>
                            <li><Link href="#" className="hover:text-lime-400 transition-colors">Art Personnel</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">SUPPORT</h4>
                        <ul className="space-y-4 text-sm font-light">
                            <li><Link href="#" className="hover:text-lime-400 transition-colors">Demander un devis</Link></li>
                            <li><Link href="#" className="hover:text-lime-400 transition-colors">FAQ</Link></li>
                            <li><Link href="#" className="hover:text-lime-400 transition-colors">Livraison</Link></li>
                            <li><Link href="#" className="hover:text-lime-400 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">NOUS TROUVER</h4>
                        <ul className="space-y-5 text-sm font-light">
                            <li className="flex items-start gap-4">
                                <MapPin className="w-5 h-5 text-lime-400 shrink-0" />
                                <span>Rue 2 Mars, <br />Agadir 80000, Maroc</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <Phone className="w-5 h-5 text-indigo-400 shrink-0" />
                                <span>06 79 48 38 66</span>
                            </li>
                            <li className="flex items-start gap-4">
                                <Clock className="w-5 h-5 text-lime-400 shrink-0" />
                                <span>Ouvert à partir de 09:00 <br />du lundi au samedi</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-neutral-900 pt-10 flex flex-col md:flex-row items-center justify-between text-[10px] uppercase tracking-widest text-neutral-600 font-bold">
                    <p>&copy; {new Date().getFullYear()} Le Coin du Néon. Tous droits réservés.</p>
                    <div className="flex space-x-6 mt-6 md:mt-0">
                        <span>Créé par Agadir LED</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
