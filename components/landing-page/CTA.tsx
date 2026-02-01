"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function CTA() {
    return (
        <section id="cta" className="py-40 px-4 relative overflow-hidden">
            <div className="container mx-auto max-w-7xl">
                <div className="relative p-12 md:p-24 border border-white/5 bg-[#020202] overflow-hidden group">
                    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#af944f10_1px,transparent_1px),linear-gradient(to_bottom,#af944f10_1px,transparent_1px)] bg-[size:40px_40px]" />

                    <div className="relative z-10 flex flex-col items-center text-center">
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-5xl md:text-8xl font-serif text-white mb-10 tracking-tighter leading-none"
                        >
                            Inicie a Transição para a <br />
                            <span className="text-gold italic underline decoration-cabanta-gold/20 underline-offset-[20px]">Modernização.</span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="text-zinc-500 max-w-2xl text-xl font-light mb-16 tracking-wide"
                        >
                            Fale com um de nossos consultores e descubra como o Cabanta pode elevar a escala e a segurança da sua serventia em tempo recorde.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6 }}
                            className="flex flex-col sm:flex-row items-center gap-8 w-full justify-center"
                        >
                            <button
                                onClick={() => window.open("https://wa.me/xyz", "_blank")}
                                className="group relative px-16 py-7 bg-cabanta-gold text-black font-black tracking-[0.4em] text-[11px] uppercase transition-all duration-700 hover:bg-cabanta-gold-light overflow-hidden flex items-center gap-4"
                            >
                                SOLICITAR APRESENTAÇÃO EXECUTIVA
                                <ChevronRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                                <div className="absolute inset-x-0 bottom-0 h-[2px] bg-white/20 transform translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700" />
                            </button>
                        </motion.div>
                    </div>

                    <div className="absolute top-0 left-0 w-2 h-2 border-l border-t border-cabanta-gold/40" />
                    <div className="absolute top-0 right-0 w-2 h-2 border-r border-t border-cabanta-gold/40" />
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-l border-b border-cabanta-gold/40" />
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-r border-b border-cabanta-gold/40" />
                </div>

                <div className="mt-12 flex justify-between items-center text-[9px] text-zinc-800 font-mono font-bold tracking-[0.4em] px-4">
                    <span>CABANTA_EST_2026</span>
                    <span className="hidden md:block italic">GESTÃO NOTARIAL DE ALTO PADRÃO</span>
                    <span>ACESSO_RESTRITO_01</span>
                </div>
            </div>
        </section>
    );
}
