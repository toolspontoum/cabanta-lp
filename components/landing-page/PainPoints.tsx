"use client";

import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";

const diagnostics = [
    {
        label: "FALHA OPERACIONAL",
        title: "Vulnerabilidade no Preenchimento",
        description: "O preenchimento manual de documentos é a principal causa de erros na qualificação, resultando em notas devolutivas e retrabalho desnecessário.",
        impact: "Risco Jurídico Elevado"
    },
    {
        label: "GARGALO DE TEMPO",
        title: "Morosidade no Atendimento",
        description: "Processos burocráticos e repetitivos consomem o tempo da equipe, impedindo o foco na análise jurídica complexa e na experiência do cliente.",
        impact: "Limite de Produtividade"
    },
    {
        label: "SEGURANÇA JURÍDICA",
        title: "Blindagem de Dados Notariais",
        description: "A falta de centralização digital aumenta o risco de perda de informações e dificulta o cumprimento rigoroso das normas de compliance e LGPD.",
        impact: "Exposição de Dados"
    }
];

export default function PainPoints() {
    return (
        <section id="pain-points" className="py-40 px-4 relative bg-[#020202]/80 backdrop-blur-md">
            <div className="container mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-32 flex flex-col items-center text-center"
                >
                    <h2 className="text-4xl md:text-6xl font-serif text-white mb-8 tracking-tighter">
                        Por que sua serventia ainda <br />
                        <span className="text-zinc-600">opera de forma manual?</span>
                    </h2>
                    <p className="text-zinc-500 max-w-2xl text-lg font-light tracking-wide lg:px-20">
                        Identificamos os principais pontos de fricção que impedem a escala e a segurança das serventias modernas no Brasil.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-px lg:bg-white/5 lg:border lg:border-white/5 items-stretch">
                    {diagnostics.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.15 }}
                            className="bg-[#020202] p-12 relative group flex flex-col h-full"
                        >
                            <div className="flex justify-between items-start mb-14">
                                <div className="space-y-1">
                                    <div className="text-zinc-700 text-[10px] font-bold tracking-[0.2em] uppercase">{item.label}</div>
                                </div>
                                <div className="w-10 h-10 border border-white/5 flex items-center justify-center text-zinc-800 opacity-20 group-hover:opacity-100 transition-all">
                                    <AlertCircle className="w-5 h-5" />
                                </div>
                            </div>

                            <div className="flex-grow">
                                <h3 className="text-2xl font-serif text-white mb-6 tracking-tight">
                                    {item.title}
                                </h3>
                                <p className="text-zinc-600 text-sm leading-relaxed mb-10">
                                    {item.description}
                                </p>
                            </div>

                            <div className="mt-auto flex items-center gap-3 pt-8 border-t border-white/5">
                                <div className="w-1 h-1 bg-red-950 rounded-full" />
                                <span className="text-[10px] text-zinc-800 font-black uppercase tracking-widest">{item.impact}</span>
                            </div>

                            <div className="absolute top-0 right-0 w-[1px] h-0 bg-red-950 group-hover:h-full transition-all duration-1000" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
