"use client";

import { motion } from "framer-motion";
import { Check, ArrowUpRight } from "lucide-react";

const plans = [
    {
        name: "EXECUTIVO_200",
        id: "LP_01",
        price: "200",
        description: "Para serventias que buscam digitalização inicial com alta segurança.",
        features: [
            "Processamento de 200 atos/mês",
            "Motor Vision AI Standard",
            "Qualificação Automática",
            "Acervo Digital Criptografado",
            "Dashboard de Produtividade"
        ]
    },
    {
        name: "PLATINUM_500",
        id: "LP_02",
        price: "500",
        highlight: true,
        description: "Estrutura escalar para cartórios de médio e grande porte.",
        features: [
            "Processamento de 500 atos/mês",
            "Prioridade em Fila de Processamento",
            "Auditoria Completa (Logs de Equipe)",
            "Backup Geo-redundante",
            "Relatórios de Performance Mensais",
            "Integração via API (Opcional)"
        ]
    },
    {
        name: "ENTERPRISE",
        id: "LP_03",
        price: "CUSTOM",
        description: "Soluções customizadas para redes e unidades de altíssimo volume.",
        features: [
            "Volume de Atos Sob Demanda",
            "Suporte VIP 24/7 Dedicado",
            "Infraestrutura On-premise ou Cloud Privada",
            "Customização de Workflows",
            "Treinamento Executivo Presencial"
        ]
    }
];

export default function Pricing() {
    return (
        <section id="pricing" className="py-40 px-4 relative bg-[#020202]">
            <div className="container mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-32"
                >
                    <span className="text-cabanta-gold text-[10px] font-black tracking-[0.5em] mb-4 block uppercase underline underline-offset-8 decoration-cabanta-gold/30">INVESTIMENTO & PERFORMANCE</span>
                    <h2 className="text-4xl md:text-6xl font-serif text-white mb-8 tracking-tighter">
                        Planos de Licenciamento <br />
                        <span className="text-gold italic opacity-80 underline decoration-cabanta-gold/20">Alta Disponibilidade.</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 border border-white/5 overflow-hidden">
                    {plans.map((plan, idx) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className={`relative p-12 bg-[#020202] flex flex-col group ${plan.highlight ? "z-10" : ""}`}
                        >
                            {plan.highlight && (
                                <div className="absolute top-0 left-0 w-full h-[2px] bg-cabanta-gold" />
                            )}

                            <div className="flex justify-between items-start mb-16">
                                <div>
                                    <div className="text-zinc-500 text-[10px] font-bold tracking-widest mb-2">ID_REF: {plan.id}</div>
                                    <h3 className="text-2xl font-serif text-white">{plan.name}</h3>
                                </div>
                                <div className="w-10 h-10 border border-white/10 flex items-center justify-center text-zinc-700 font-black text-xs rotate-45 group-hover:rotate-0 transition-transform duration-700">
                                    <div className="-rotate-45 group-hover:rotate-0 transition-transform duration-700">C</div>
                                </div>
                            </div>

                            <div className="mb-12">
                                <div className="flex items-baseline gap-2 mb-4">
                                    <span className="text-5xl md:text-6xl font-serif text-white tracking-tighter">
                                        {plan.price}
                                    </span>
                                    {plan.price !== "CUSTOM" && (
                                        <span className="text-zinc-600 text-xs font-bold uppercase tracking-widest">Atos/Mês</span>
                                    )}
                                </div>
                                <p className="text-zinc-500 text-sm leading-relaxed h-[40px]">
                                    {plan.description}
                                </p>
                            </div>

                            <div className="flex-1 space-y-5 mb-16">
                                {plan.features.map((feature) => (
                                    <div key={feature} className="flex items-start gap-4 text-[11px] text-zinc-400 font-medium tracking-wide">
                                        <div className="w-1.5 h-1.5 rounded-full bg-cabanta-gold mt-1.5 opacity-50 shadow-[0_0_10px_rgba(175,148,79,1)]" />
                                        {feature}
                                    </div>
                                ))}
                            </div>

                            <button
                                className={`w-full py-6 flex items-center justify-between px-8 transition-all duration-700 group/btn ${plan.highlight
                                        ? "bg-cabanta-gold text-black font-black"
                                        : "bg-white/5 text-white border border-white/10 hover:bg-white/10"
                                    }`}
                                onClick={() => window.open("https://wa.me/xyz", "_blank")}
                            >
                                <span className="text-[10px] tracking-[0.3em] uppercase">Contratar Plano</span>
                                <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Background Decor */}
            <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-cabanta-gold/5 blur-[120px] rounded-full" />
        </section>
    );
}
