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
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4 max-w-3xl">
                <h2 className="text-4xl font-black font-headline text-center mb-12 uppercase">
                    FAQ
                </h2>

                <Accordion type="single" collapsible className="space-y-4">
                    {items.map((item, index) => (
                        <AccordionItem key={index} value={`item-${index}`} className="bg-secondary rounded-3xl border-none px-6">
                            <AccordionTrigger className="text-lg font-bold py-6 hover:no-underline hover:text-primary text-left">
                                {item.q}
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground text-lg pb-6 leading-relaxed">
                                {item.a}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
}
