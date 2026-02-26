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
        color: "text-blue-500 border-blue-500/30 bg-blue-500/10",
    },
    {
        level: "B2C",
        title: "Aplikasi Orang Tua",
        desc: "Kemudahan membayar iuran SPP bulanan via QRIS/VA dan memantau perkembangan nilai e-Rapor anak langsung dari smartphone.",
        icon: User,
        color: "text-green-500 border-green-500/30 bg-green-500/10",
    },
    {
        level: "Internal",
        title: "Aplikasi Pelatih",
        desc: "Sistem absensi berbasis GPS (Geo-Attendance) untuk memastikan pelatih hadir di lokasi sekolah, serta input nilai dilapangan via web.",
        icon: Trophy,
        color: "text-purple-500 border-purple-500/30 bg-purple-500/10",
    },
];

export function CategoriesSection() {
    return (
        <section id="programs" className="py-24 bg-background relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl opacity-5 pointer-events-none border-x border-dashed border-foreground/20" />

            <div className="container mx-auto px-4 relative z-10">

                <div className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-8">
                    <div className="max-w-2xl">
                        <Badge variant="outline" className="mb-4 text-primary border-primary/30">Ecosystem</Badge>
                        <h2 className="text-5xl md:text-6xl font-black font-headline uppercase tracking-tighter mb-4">
                            Sistem <span className="text-primary">Terpadu</span>
                        </h2>
                        <p className="text-xl text-muted-foreground font-medium leading-relaxed">
                            Satu platform, tiga aplikasi yang disesuaikan untuk kebutuhan setiap pengguna.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {programs.map((program, idx) => (
                        <Card key={idx} className="bg-card/50 backdrop-blur-sm border-border/20 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                            <CardContent className="p-8">
                                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6", program.color)}>
                                    <program.icon className="w-7 h-7" />
                                </div>
                                <h3 className="text-xl font-bold font-headline mb-3 text-foreground">{program.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{program.desc}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
