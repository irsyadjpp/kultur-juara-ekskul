'use client';

import { Button } from '@/components/ui/button';
import { Trophy, Zap } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function HeroSection() {
    return (
        <section className="relative min-h-[90vh] flex flex-col pt-32 pb-20 overflow-hidden bg-background">

            {/* BACKGROUND ELEMENTS - Master Brand Glows */}
            <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vh] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vh] bg-accent/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 flex-grow items-center relative z-10">

                {/* LEFT CONTENT */}
                <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-bold uppercase tracking-widest mb-8 shadow-sm">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        SOLUSI EKSKULL TERINTEGRASI
                    </div>

                    <h1 className="text-6xl md:text-[5.5rem] lg:text-[7.5rem] font-black font-headline mb-8 tracking-tighter leading-[0.95] uppercase italic text-balance">
                        GEBRAKAN <br />
                        BARU <span className="bg-gradient-sport">JUARA.</span>
                    </h1>

                    <p className="text-lg md:text-xl text-muted-foreground font-medium max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
                        Evaluasi presensi pelatih via GPS dan e-Rapor Diknas otomatis.
                        Solusi modern untuk sekolah yang mengejar ekselerasi prestasi.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <Button asChild size="lg" className="h-16 px-10 rounded-2xl text-lg font-black bg-destructive text-destructive-foreground hover:shadow-m3-3 group transition-all uppercase tracking-tight hover:scale-105">
                            <Link href="/login" className="flex items-center gap-3">
                                MASUK PORTAL <Zap className="w-5 h-5 fill-current animate-pulse text-accent" />
                            </Link>
                        </Button>
                        <Button asChild variant="outline" size="lg" className="h-16 px-10 rounded-2xl text-lg font-black border-2 border-primary/20 text-primary hover:bg-primary/5 hover:border-primary/40 transition-all uppercase tracking-tight">
                            <Link href="#contact">PELAJARI B2B</Link>
                        </Button>
                    </div>
                </div>

                {/* RIGHT CONTENT - VISUAL CARD */}
                <div className="lg:col-span-5 relative hidden lg:block">
                    <div className="relative aspect-[4/5] w-full max-w-md mx-auto">
                        {/* Decorative background frame */}
                        <div className="absolute inset-4 bg-accent/20 rounded-[2.5rem] rotate-6 -z-10 blur-sm" />

                        <div className="relative h-full w-full bg-card rounded-[2.5rem] shadow-m3-3 rotate-2 border-4 border-primary/20 overflow-hidden group">
                            <Image
                                src="/images/gor-koni.jpg"
                                alt="Kultur Juara Ekskul Platform"
                                fill
                                className="object-cover opacity-90 group-hover:scale-110 transition-transform duration-1000"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                            <div className="absolute bottom-10 left-10 right-10 text-white">
                                <div className="flex items-center gap-2 mb-3 text-accent transition-transform group-hover:translate-x-1">
                                    <Trophy className="w-6 h-6 fill-current" />
                                    <span className="font-black tracking-widest text-sm uppercase">Kemitraan Eksklusif</span>
                                </div>
                                <h2 className="text-4xl font-black font-headline leading-none uppercase">Level Up <br />Sekolah Anda</h2>

                                <div className="mt-8 bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/20 shadow-m3-1 transform group-hover:scale-105 transition-transform">
                                    <div className="text-center">
                                        <p className="text-[10px] uppercase tracking-widest text-accent font-bold mb-1">Mulai Integrasi</p>
                                        <p className="text-2xl font-black font-headline">ZERO SETUP FEE</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="absolute -top-10 -right-10 bg-accent text-accent-foreground p-6 rounded-[2rem] shadow-m3-3 animate-bounce-slow z-20 border-4 border-white dark:border-zinc-900">
                            <Zap className="w-10 h-10 fill-current" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
