import ThreeBackground from "@/components/landing-page/ThreeBackground";
import Hero from "@/components/landing-page/Hero";
import Workflow from "@/components/landing-page/Workflow";
import PainPoints from "@/components/landing-page/PainPoints";
import Features from "@/components/landing-page/Features";
import Testimonials from "@/components/landing-page/Testimonials";
import Pricing from "@/components/landing-page/Pricing";
import CTA from "@/components/landing-page/CTA";
import Footer from "@/components/landing-page/Footer";

import Navbar from "@/components/landing-page/Navbar";

export default function Home() {
    return (
        <main className="relative min-h-screen bg-[#020202]">
            <Navbar />
            {/* Immersive Background */}
            <ThreeBackground />

            {/* Sections */}
            <div className="relative z-10">
                <Hero />
                <Workflow />
                <PainPoints />
                <Features />
                <Testimonials />
                <Pricing />
                <CTA />
                <Footer />
            </div>

            {/* Lighting Overlays */}
            <div className="fixed inset-0 pointer-events-none -z-0">
                <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-cabanta-gold/10 blur-[200px] rounded-full" />
                <div className="absolute bottom-0 right-1/4 w-[800px] h-[800px] bg-cabanta-gold/5 blur-[200px] rounded-full" />
            </div>
        </main>
    );
}
