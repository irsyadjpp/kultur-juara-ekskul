'use client';

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Trophy, User, Users } from "lucide-react";

const programs = [
    {
        level: "B2B",
        title: "Portal Admin Sekolah",
        desc: "Dasbor eksklusif terisolasi (multi-tenant) untuk memonitor pendaftaran siswa, rekap pembayaran bulanan, dan mencetak e-Rapor massal.",
        icon: Users,
        color: "text-destructive border-destructive/30 bg-destructive/10",
        glow: "hover-glow-sport"
    },
    {
        level: "B2C",
        title: "Aplikasi Pelatih",
        desc: "Sistem absensi berbasis GPS (Geo-Attendance) untuk memastikan pelatih hadir di lokasi sekolah, serta input nilai dilapangan via web.",
        icon: Trophy,
        color: "text-accent border-accent/30 bg-accent/10",
        glow: "hover-glow-sport"
    },
    {
        level: "Internal",
        title: "Aplikasi Orang Tua",
        desc: "Kemudahan membayar iuran SPP bulanan via QRIS/VA dan memantau perkembangan nilai e-Rapor anak langsung dari smartphone.",
        icon: User,
        color: "text-primary border-primary/30 bg-primary/10",
        glow: "hover-glow-primary"
    },
];

export function CategoriesSection() {
    return (
        <section id="programs" className="py-24 bg-background relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl opacity-5 pointer-events-none border-x border-dashed border-foreground/20" />

            <div className="container mx-auto px-4 relative z-10">

                <div className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-8">
                    <div className="max-w-2xl">
                        <Badge variant="outline" className="mb-4 text-primary border-primary/30 rounded-lg py-1 shadow-m3-1">Ecosystem</Badge>
                        <h2 className="text-5xl md:text-6xl font-black font-headline uppercase tracking-tighter mb-4 italic">
                            Sistem <span className="bg-gradient-sport">Terpadu</span>
                        </h2>
                        <p className="text-xl text-muted-foreground font-medium leading-relaxed">
                            Satu platform, tiga portal yang disesuaikan untuk setiap jenis pengguna.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {programs.map((program, idx) => (
                        <Card key={idx} className={cn(
                            "group bg-card/80 backdrop-blur-md border-border/20 rounded-[2rem] overflow-hidden shadow-m3-1 hover:shadow-m3-3 transition-all duration-300",
                            program.glow
                        )}>
                            <CardContent className="p-10">
                                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transform group-hover:scale-110 transition-transform", program.color)}>
                                    <program.icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-2xl font-black font-headline mb-4 text-foreground uppercase tracking-tight">{program.title}</h3>
                                <p className="text-muted-foreground leading-relaxed font-medium">{program.desc}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
