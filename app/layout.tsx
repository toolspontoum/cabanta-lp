import type { Metadata } from "next";
import { Inter, Cinzel } from "next/font/google";
import "./globals.css";

const sans = Inter({
    subsets: ["latin"],
    variable: "--font-sans",
});

const serif = Cinzel({
    subsets: ["latin"],
    variable: "--font-serif",
});

export const metadata: Metadata = {
    title: "Cabanta - A Nova Era da Gestão Notarial",
    description: "Automatize sua serventia com inteligência artificial. Segurança jurídica, rapidez e controle total em uma única plataforma premium.",
    icons: {
        icon: "/logo.png",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="pt-BR">
            <body className={`${sans.variable} ${serif.variable} antialiased`}>
                {children}
            </body>
        </html>
    );
}
