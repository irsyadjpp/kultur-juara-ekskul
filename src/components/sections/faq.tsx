'use client';

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

export function FaqSection() {
    const items = [
        {
            q: "Bagaimana cara mengintegrasikan sistem ini ke sekolah kami?",
            a: "Prosesnya sangat mudah. Tim kami akan mendaftarkan institusi Anda sebagai Tenant. Tanpa perlu setup server, Anda langsung mendapatkan akses Portal Admin Sekolah untuk mengelola ekstrakurikuler."
        },
        {
            q: "Apakah format e-Rapor yang dihasilkan sesuai standar Diknas?",
            a: "Ya. Setiap akhir semester, metrik latihan pelatih akan otomatis diolah menjadi Predikat (A/B/C) beserta Narasi Deskriptif yang siap dilampirkan ke Rapor Akademik."
        },
        {
            q: "Bagaimana sistem pembayaran SPP untuk orang tua materi B2C?",
            a: "Aplikasi ini terhubung langsung dengan Payment Gateway (Midtrans/Xendit). Invoice dikirim otomatis ke WhatsApp Orang Tua pada tanggal 1, dan dapat dibayar instan via QRIS atau Virtual Account."
        },
        {
            q: "Apakah kami masih perlu mengoordinir kehadiran pelatih manual?",
            a: "Tidak perlu. Modul *Geo-Attendance* mewajibkan pelatih untuk melakukan 'Check-In' melalui GPS smartphone mereka jika sudah berada di dalam radius lapangan ekskul Anda."
        }
    ]

    return (
        <section className="py-24 bg-background relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-[30vw] h-[30vh] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 max-w-4xl relative z-10">
                <div className="flex flex-col items-center mb-16">
                    <h2 className="text-5xl md:text-6xl font-black font-headline text-center uppercase tracking-tighter italic">
                        FREQUENTLY ASKED <span className="inline-block bg-gradient-sport">QUESTIONS</span>
                    </h2>
                </div>

                <Accordion type="single" collapsible className="grid grid-cols-1 md:grid-cols-2 gap-6 space-y-0">
                    {items.map((item, index) => (
                        <AccordionItem key={index} value={`item-${index}`} className="group bg-card/50 backdrop-blur-sm rounded-[2rem] border border-primary/10 px-8 hover-glow-sport transition-all duration-300">
                            <AccordionTrigger className="text-lg font-black font-headline py-8 hover:no-underline text-left uppercase tracking-tight data-[state=open]:text-primary transition-colors">
                                {item.q}
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground text-lg pb-8 leading-relaxed font-medium">
                                <div className="pt-2 border-t border-primary/5">
                                    {item.a}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
}
