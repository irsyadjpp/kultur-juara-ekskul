
"use client";

// This section is repurposed to "Our Partners"
import Image from "next/image";

const partners = [
    { name: "SMP Negeri 37 Bandung", logo: "/images/logo-smp-37.png", width: 80 }
];

export function SponsorsSection() {
    return (
        <section className="py-24 bg-card/10 border-y border-primary/5">
            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center mb-16">
                    <h3 className="text-center text-xs font-black uppercase text-primary tracking-[0.4em] mb-4">
                        STRATEGIC PARTNERS
                    </h3>
                    <div className="h-1 w-20 bg-gradient-sport rounded-full" />
                </div>

                <div className="flex flex-wrap items-center justify-center gap-12 sm:gap-20">
                    {partners.map(p => (
                        <div key={p.name} className="group relative">
                            <div className="absolute inset-0 bg-primary/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity rounded-full" />
                            <div className="relative flex items-center justify-center p-6 bg-card dark:bg-zinc-900 border border-primary/10 rounded-3xl shadow-m3-1 hover:shadow-m3-3 transition-all duration-500 hover:-translate-y-2 grayscale hover:grayscale-0">
                                <Image
                                    src={p.logo}
                                    alt={p.name}
                                    width={p.width * 1.5}
                                    height={80}
                                    className="object-contain opacity-70 group-hover:opacity-100 transition-opacity"
                                />
                            </div>
                            <p className="mt-4 text-center text-xs font-bold text-muted-foreground uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">{p.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
