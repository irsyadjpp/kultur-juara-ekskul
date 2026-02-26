import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Scale } from "lucide-react";
import Link from "next/link";

export const metadata = {
    title: 'Syarat dan Ketentuan | Kultur Juara Ekskul',
    description: 'Syarat dan Ketentuan Layanan Yayasan Kultur Juara Indonesia',
};

export default function TermsAndConditionsPage() {
    return (
        <div className="min-h-screen bg-background relative overflow-hidden selection:bg-primary/20">
            {/* Decorative Sporty Glows */}
            <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-accent/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto max-w-5xl px-4 py-16 sm:py-24 relative z-10">

                <div className="mb-12 flex flex-col items-center text-center">
                    <Button asChild variant="ghost" className="mb-8 text-foreground/80 hover:text-foreground hover:bg-secondary/50 rounded-xl transition-all self-start md:self-auto">
                        <Link href="/">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Kembali
                        </Link>
                    </Button>
                    <div className="inline-flex items-center justify-center p-3 sm:p-4 bg-primary/10 text-primary rounded-2xl mb-6 shadow-m3-1">
                        <Scale className="w-8 h-8 sm:w-10 sm:h-10" />
                    </div>
                    <h1 className="text-4xl sm:text-6xl font-black font-headline tracking-tighter mb-4 text-foreground uppercase">
                        Syarat & <span className="inline-block bg-gradient-sport">Ketentuan</span>
                    </h1>
                    <div className="inline-block mt-2 px-4 py-1.5 bg-accent/20 text-accent-foreground dark:text-accent font-bold rounded-full text-sm tracking-widest uppercase border border-accent/30 shadow-[0_0_15px_rgba(255,190,0,0.1)]">
                        Berlaku Efektif: Februari 2026
                    </div>
                </div>

                <Card className="border-t-4 border-t-primary shadow-m3-3 overflow-hidden rounded-[24px] bg-card/80 backdrop-blur-sm">
                    <CardContent className="p-8 sm:p-12 prose prose-slate dark:prose-invert max-w-none text-foreground/90 space-y-10">

                        <section className="relative">
                            <div className="absolute -left-8 sm:-left-12 top-1 bottom-1 w-1.5 bg-accent rounded-r-md hidden md:block" />
                            <h2 className="text-3xl font-black text-foreground mb-4 font-headline flex items-center gap-3">
                                <span className="text-primary opacity-50 text-2xl">01</span> PENDAHULUAN
                            </h2>
                            <p className="text-lg leading-relaxed">
                                Selamat datang di Kultur Juara Ekskul. Syarat dan Ketentuan (<strong>"SK"</strong>) ini mengatur akses dan penggunaan Anda atas aplikasi Kultur Juara Ekskul yang dioperasikan oleh Yayasan Kultur Juara Indonesia (<strong>"YKJI"</strong>). Dengan mengunduh, mengakses, atau menggunakan aplikasi ini, Anda mengakui bahwa Anda telah membaca, memahami, dan menyetujui untuk terikat oleh SK ini.
                            </p>
                        </section>

                        <section>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 not-prose">
                                {[
                                    { title: "Aplikasi", desc: "Platform perangkat lunak Kultur Juara Ekskul." },
                                    { title: "Pengguna", desc: "Orang Tua/Wali Sah dari siswa yang terdaftar." },
                                    { title: "Sekolah Mitra", desc: "Institusi pendidikan / GOR yang bekerja sama." }
                                ].map((item, i) => (
                                    <div key={i} className="p-5 rounded-2xl bg-secondary/10 border border-secondary/20 hover-glow-sport transition-all duration-300">
                                        <h4 className="font-bold text-foreground mb-2 flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-accent" /> {item.title}
                                        </h4>
                                        <p className="text-sm text-foreground/80 leading-relaxed font-medium">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section>
                            <h2 className="text-3xl font-black text-foreground mb-4 font-headline flex items-center gap-3">
                                <span className="text-primary opacity-50 text-2xl">03</span> KEAMANAN AKUN
                            </h2>
                            <ul className="list-none pl-0 space-y-4">
                                {[
                                    "Memberikan informasi yang akurat dan lengkap saat proses pendaftaran awal.",
                                    "Bertanggung jawab penuh menjaga kerahasiaan kredensial akun PIN 6-Digit.",
                                    "Yayasan tidak bertanggung jawab atas kerugian akibat kelalaian Anda meminjamkan perangkat kepada pihak yang tidak berwenang."
                                ].map((text, i) => (
                                    <li key={i} className="flex gap-4 items-start bg-background/50 p-4 rounded-xl border border-border/50 shadow-sm">
                                        <div className="w-8 h-8 shrink-0 flex-center bg-primary/10 text-primary font-bold rounded-lg mt-0.5">{i + 1}</div>
                                        <span className="text-foreground/80 pt-1">{text}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section>
                            <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/5 border border-primary/20">
                                <h2 className="text-2xl font-black text-foreground mb-4 font-headline">PEMBAYARAN & TAGIHAN (SPP)</h2>
                                <div className="space-y-4">
                                    <div className="bg-card p-4 rounded-xl shadow-m3-1">
                                        <h3 className="text-primary font-bold mb-1">🏦 Merchant Discount Rate (MDR)</h3>
                                        <p className="text-sm text-muted-foreground m-0">Biaya layanan admin bank tercantum secara transparan pada e-Invoice, bergantung pada metode transfer.</p>
                                    </div>
                                    <div className="bg-card p-4 rounded-xl shadow-m3-1">
                                        <h3 className="text-primary font-bold mb-1">⏳ Penangguhan Akses</h3>
                                        <p className="text-sm text-muted-foreground m-0">Keterlambatan SPP melewati tenggat waktu dapat menyebabkan penangguhan pendaftaran pelatihan kelas, merujuk pada regulasi tiap Sekolah Mitra.</p>
                                    </div>
                                    <div className="bg-card p-4 rounded-xl shadow-m3-1 border-l-4 border-l-destructive">
                                        <h3 className="text-destructive font-bold mb-1">❌ Kebijakan Pengembalian Dana (Refund)</h3>
                                        <p className="text-sm text-muted-foreground m-0">Pembayaran yang telah tervalidasi (PAID) bersifat <strong>non-refundable</strong>. Kecuali ada bukti mutasi tagihan ganda (*Double Charge*).</p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-3xl font-black text-foreground mb-4 font-headline flex items-center gap-3">
                                <span className="text-primary opacity-50 text-2xl">05</span> HUKUM & BATASAN TANGGUNG JAWAB
                            </h2>
                            <div className="flex flex-col gap-4">
                                <div className="border border-l-4 border-l-accent p-6 rounded-r-xl bg-secondary/10">
                                    <h4 className="font-bold text-lg mb-2">Penyelesaian Sengketa</h4>
                                    <p className="text-muted-foreground m-0">Segala perselisihan yang timbul akan diselesaikan secara musyawarah mufakat. Jika buntu, akan diteruskan ke Pengadilan Negeri domisili Yayasan (Bandung).</p>
                                </div>
                                <div className="border border-l-4 border-l-destructive p-6 rounded-r-xl bg-destructive/5">
                                    <h4 className="font-bold text-lg mb-2 text-destructive">Kekayaan Intelektual Terlarang</h4>
                                    <p className="text-muted-foreground m-0">Anda terikat secara pidana untuk tidak melakukan rekayasa balik (*reverse engineering*), penyalinan klon antarmuka, atau menggunakan *spider-bots* untuk menyerang Layanan.</p>
                                </div>
                            </div>
                        </section>

                        <div className="mt-12 pt-8 border-t flex flex-col items-center">
                            <h3 className="font-headline font-bold text-primary mb-3">Pusat Bantuan & Komplain</h3>
                            <div className="flex flex-wrap gap-4 justify-center">
                                <a href="mailto:support@kulturjuara.org" className="px-4 py-2 bg-secondary/30 rounded-full font-bold text-sm hover-glow-primary transition-all">support@kulturjuara.org</a>
                                <a href="#" className="px-4 py-2 bg-secondary/30 rounded-full font-bold text-sm hover-glow-primary transition-all">+62 811-234-5678</a>
                                <a href="#" className="px-4 py-2 bg-primary text-white rounded-full font-bold text-sm hover-glow-primary transition-all shadow-m3-1">Portal Helpdesk</a>
                            </div>
                        </div>

                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
