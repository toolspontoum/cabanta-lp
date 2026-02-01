"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, Layers, ScanText, FileText } from "lucide-react";

const steps = [
    {
        tag: "ETAPA 01",
        label: "INGESTÃO DE DADOS",
        title: "Upload Inteligente",
        description: "Arraste documentos (RG, CNH, Certidões) para o sistema. O motor Vision AI inicia o processamento paralelo instantaneamente.",
        detail: "Suporte a PDF, JPG, PNG e XML.",
        icon: Layers
    },
    {
        tag: "ETAPA 02",
        label: "MOTOR DE ANÁLISE",
        title: "Extração & Triangulação",
        description: "A IA proprietária extrai dados biográficos e faz a triangulação forense de informações para garantir erro zero na qualificação.",
        detail: "Processamento via Gemini 1.5 Flash.",
        icon: ScanText
    },
    {
        tag: "ETAPA 03",
        label: "RESULTADO FINAL",
        title: "Lavratura Automática",
        description: "Os dados validados são injetados em modelos jurídicos blindados. Sua minuta está pronta para revisão técnica e assinatura.",
        detail: "Economia de até 35min por ato.",
        icon: FileText
    }
];

export default function Workflow() {
    return (
        <section id="workflow" className="py-40 px-4 relative overflow-hidden bg-[#020202]">
            <div className="container mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-32"
                >
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-[1px] bg-cabanta-gold" />
                        <span className="text-cabanta-gold text-[10px] font-black tracking-[0.5em] uppercase">Engenharia de Processo</span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-serif text-white mb-8 max-w-4xl tracking-tight leading-tight">
                        Acelerando a Lavratura Notarial <br />
                        <span className="text-gold opacity-80">com Precisão Forense.</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-white/5 border border-white/5">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="bg-[#020202] p-12 relative group hover:bg-zinc-950/50 transition-colors duration-700"
                        >
                            <div className="mb-16 flex justify-between items-start">
                                <div>
                                    <div className="text-cabanta-gold text-[10px] font-black tracking-[0.3em] mb-2">{step.tag}</div>
                                    <div className="text-zinc-600 text-[9px] font-bold tracking-[0.2em] uppercase">{step.label}</div>
                                </div>
                                <step.icon className="w-6 h-6 text-zinc-800 group-hover:text-cabanta-gold transition-colors duration-700" />
                            </div>

                            <h3 className="text-2xl font-serif text-white mb-6 group-hover:translate-x-2 transition-transform duration-500">
                                {step.title}
                            </h3>
                            <p className="text-zinc-500 text-sm leading-relaxed mb-10 min-h-[80px]">
                                {step.description}
                            </p>

                            <div className="flex items-center justify-between pt-8 border-t border-white/5">
                                <span className="text-[10px] text-zinc-700 font-bold uppercase tracking-widest">{step.detail}</span>
                                <ChevronRight className="w-4 h-4 text-zinc-800 group-hover:text-cabanta-gold group-hover:translate-x-1 transition-all" />
                            </div>

                            {/* Step indicator (bottom line) */}
                            <div className="absolute bottom-0 left-0 w-0 h-1 bg-cabanta-gold group-hover:w-full transition-all duration-700" />
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Cinematic Overlays */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cabanta-gold/5 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-32 h-full bg-gradient-to-r from-black to-transparent opacity-50" />
        </section>
    );
}
