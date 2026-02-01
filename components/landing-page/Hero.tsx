"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import dynamic from "next/dynamic";

// Dynamic import for Three.js component to prevent SSR issues
const ParticleSphere = dynamic(() => import("./ParticleSphere"), { ssr: false });

export default function Hero() {
    const scrollToCTA = () => {
        const element = document.querySelector("#cta");
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden">
            <div className="container mx-auto max-w-7xl px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="z-10 text-center lg:text-left"
                >
                    <div className="mb-8 flex items-center justify-center lg:justify-start gap-4">
                        <div className="w-12 h-[1px] bg-cabanta-gold" />
                        <span className="text-cabanta-gold text-[10px] font-black tracking-[0.5em] uppercase">IA Para Cartórios e Serventias</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl lg:text-7xl font-serif text-white mb-8 tracking-tighter leading-[0.9]">
                        Geração Automatizada <br />
                        <span className="text-gold italic">de Atos com IA.</span>
                    </h1>

                    <p className="text-zinc-500 text-lg md:text-xl font-light mb-12 max-w-xl leading-relaxed tracking-wide mx-auto lg:mx-0">
                        O Cabanta utiliza inteligência artificial avançada para redigir, conferir e processar atos notariais em segundos, extraindo dados críticos e automatizando a minuta final com precisão jurídica absoluta.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-8">
                        <button
                            onClick={scrollToCTA}
                            className="group relative px-12 py-6 bg-cabanta-gold text-black font-black tracking-[0.3em] text-[10px] uppercase transition-all duration-700 hover:bg-white overflow-hidden flex items-center gap-3"
                        >
                            INICIAR MODERNIZAÇÃO
                            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>

                        <div className="hidden sm:flex items-center gap-3 text-zinc-700 text-[10px] font-black tracking-widest uppercase">
                            <div className="w-2 h-2 rounded-full bg-green-900 animate-pulse" />
                            Sistemas Online
                        </div>
                    </div>
                </motion.div>

                {/* Right Content - 3D Sphere */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, delay: 0.2 }}
                    className="relative order-first lg:order-last"
                >
                    <ParticleSphere />

                    {/* Decorative markings around sphere */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] border border-white/5 rounded-full pointer-events-none hidden lg:block" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] border border-white/5 rounded-full pointer-events-none opacity-50 hidden lg:block" />
                </motion.div>
            </div>

            {/* Visual background element */}
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        </section>
    );
}
