"use client";

import { motion } from "framer-motion";
import { Cpu, Globe, Database, Fingerprint, Activity, Terminal } from "lucide-react";

const features = [
    {
        icon: Database,
        title: "Conferência Inteligente",
        description: "Cruzamento automático entre documentos físicos e bases digitais para uma validação de identidade inabalável."
    },
    {
        icon: Globe,
        title: "Gestão em Nuvem",
        description: "Criptografia avançada para garantir o sigilo de seus atos e minutas, com acesso seguro de qualquer lugar."
    },
    {
        icon: Activity,
        title: "Métricas Operacionais",
        description: "Relatórios de produtividade, tempo médio de lavratura e volume da serventia em tempo real."
    },
    {
        icon: Fingerprint,
        title: "Fluxo de Assinaturas",
        description: "Integração nativa com certificadores digitais, agilizando a conclusão jurídica dos atos notariais."
    },
    {
        icon: Terminal,
        title: "Conectividade Total",
        description: "Sincronização imediata com os sistemas atuais da sua serventia de forma simples e segura."
    },
    {
        icon: Cpu,
        title: "Motor de Precisão",
        description: "A tecnologia mais ágil do mercado, desenvolvida especificamente para a rotina do tabelionato brasileiro."
    }
];

export default function Features() {
    return (
        <section id="features" className="py-40 px-4 relative">
            <div className="container mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-32"
                >
                    <div className="flex items-center gap-6 mb-8">
                        <div className="w-16 h-[2px] bg-cabanta-gold" />
                        <span className="text-cabanta-gold text-[10px] font-black tracking-[0.5em] uppercase">Excelência Tecnológica</span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-serif text-white mb-10 tracking-tighter">
                        Soluções para <br />
                        <span className="text-gold italic opacity-80">Alta Performance.</span>
                    </h2>
                    <p className="text-zinc-500 max-w-2xl text-lg font-light">
                        Desenvolvido para suportar o volume operacional das maiores serventias do país com máxima precisão e segurança.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5 overflow-hidden items-stretch">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.05 }}
                            className="bg-[#020202] p-12 relative group hover:bg-[#050505] transition-colors duration-500 flex flex-col h-full"
                        >
                            <div className="mb-10 w-12 h-12 border border-white/5 flex items-center justify-center text-zinc-700 bg-black group-hover:border-cabanta-gold/30 transition-all duration-700">
                                <feature.icon className="w-5 h-5 group-hover:text-cabanta-gold transition-colors" />
                            </div>

                            <div className="flex-grow">
                                <h3 className="text-xl font-serif text-white mb-4 tracking-tight group-hover:translate-x-1 transition-transform">
                                    {feature.title}
                                </h3>
                                <p className="text-zinc-500 text-sm leading-relaxed font-light">
                                    {feature.description}
                                </p>
                            </div>

                            {/* Minimal decoration */}
                            <div className="absolute top-4 right-4 text-[8px] text-zinc-900 font-mono opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest">
                                Safe Mode Active
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-[radial-gradient(ellipse_at_bottom_right,rgba(175,148,79,0.03),transparent_70%)] pointer-events-none" />
        </section>
    );
}
