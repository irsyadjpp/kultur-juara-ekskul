
'use client';

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { BrainCircuit, ShieldCheck, TrendingUp } from "lucide-react";

export function WhyJoinSection() {
    const points = [
        {
            icon: ShieldCheck,
            title: "Tanpa Biaya Setup",
            desc: "Platform kami siap pakai untuk sekolah Anda tanpa investasi awal. Sistem fully-managed dari sisi IT hingga pelatih lapangan.",
            bg: "bg-destructive text-white",
            shadow: "hover-glow-sport"
        },
        {
            icon: BrainCircuit,
            title: "Standar Diknas",
            desc: "Metrik latihan dikonversi otomatis menjadi e-Rapor resmi (Predikat & Narasi) yang diakui dan siap diintegrasikan dengan sistem sekolah.",
            bg: "bg-accent text-accent-foreground",
            shadow: "hover-glow-sport"
        },
        {
            icon: TrendingUp,
            title: "Transparansi Penuh",
            desc: "Portal Admin khusus untuk merekap tagihan SPP, memantau absensi pelatih via GPS, dan melihat laporan perkembangan siswa real-time.",
            bg: "bg-primary text-primary-foreground",
            shadow: "hover-glow-primary"
        },
    ];

    return (
        <section id="why-join" className="py-24 bg-card/30 rounded-t-[4rem] -mt-16 relative z-20 backdrop-blur-sm border-t border-primary/10">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-20 text-balance">
                    <h2 className="text-5xl md:text-6xl font-black font-headline mb-6 uppercase tracking-tighter italic">
                        MENGAPA <span className="bg-gradient-sport">KULTUR JUARA?</span>
                    </h2>
                    <p className="text-xl text-muted-foreground font-medium leading-relaxed">
                        Tinggalkan cara manual. Kami mengurus operasional kegiatan ekstrakurikuler, sehingga pihak sekolah bisa fokus pada pengawasan strategis.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {points.map((item, idx) => (
                        <Card key={idx} className={cn(
                            "group relative border-none overflow-hidden rounded-[3rem] bg-background shadow-m3-1 hover:shadow-m3-3 transition-all duration-300",
                            item.shadow
                        )}>
                            <div className={cn("h-4 w-full", item.bg.split(' ')[0])} />
                            <CardContent className="p-10 pt-16 relative">
                                <div className={cn("w-20 h-20 rounded-3xl flex items-center justify-center mb-10 shadow-m3-2 transform -rotate-3 group-hover:rotate-6 transition-transform", item.bg)}>
                                    <item.icon className="w-10 h-10" />
                                </div>
                                <h3 className="text-3xl font-black font-headline mb-6 uppercase tracking-tight">{item.title}</h3>
                                <p className="text-muted-foreground leading-relaxed text-lg font-medium">
                                    {item.desc}
                                </p>
                                <div className="absolute bottom-2 right-2 p-8 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
                                    <item.icon className="w-48 h-48" />
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
