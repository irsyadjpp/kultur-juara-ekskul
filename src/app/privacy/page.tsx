import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";

export const metadata = {
    title: 'Kebijakan Privasi | Kultur Juara Ekskul',
    description: 'Kebijakan Privasi Yayasan Kultur Juara Indonesia',
};

export default function PrivacyPolicyPage() {
    return (
        <div className="min-h-screen bg-background relative overflow-hidden selection:bg-primary/20">
            {/* Decorative Sporty Glows */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-accent/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto max-w-5xl px-4 py-16 sm:py-24 relative z-10">

                <div className="mb-12 flex flex-col items-center text-center">
                    <Button asChild variant="ghost" className="mb-8 text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-xl transition-all self-start md:self-auto">
                        <Link href="/">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Kembali
                        </Link>
                    </Button>
                    <div className="inline-flex items-center justify-center p-3 sm:p-4 bg-primary/10 text-primary rounded-2xl mb-6 shadow-m3-1">
                        <ShieldCheck className="w-8 h-8 sm:w-10 sm:h-10" />
                    </div>
                    <h1 className="text-4xl sm:text-6xl font-black font-headline tracking-tighter mb-4 text-foreground uppercase">
                        Kebijakan <span className="text-transparent bg-clip-text bg-gradient-sport drop-shadow-sm">Privasi</span>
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
                                Yayasan Kultur Juara Indonesia (<strong>"YKJI"</strong>, <strong>"Kami"</strong>, atau <strong>"Milik Kami"</strong>) berkomitmen penuh untuk melindungi dan menghormati privasi Anda serta anak Anda. Kebijakan Privasi ini menjelaskan bagaimana Kami mengumpulkan, menggunakan, menyimpan, membagikan, dan melindungi Informasi Pribadi Anda saat Anda menggunakan aplikasi dan layanan <strong>Kultur Juara Ekskul</strong> (<strong>"Layanan"</strong>). Dengan menggunakan Layanan Kami, Anda setuju dengan pengumpulan dan penggunaan informasi sesuai dengan kebijakan ini. Kebijakan ini disusun berdasarkan Undang-Undang Perlindungan Data Pribadi (UU PDP) No. 27 Tahun 2022.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-3xl font-black text-foreground mb-6 font-headline flex items-center gap-3">
                                <span className="text-primary opacity-50 text-2xl">02</span> DATA YANG KAMI KUMPULKAN
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose">
                                {[
                                    { title: "Profil Orang Tua/Wali", desc: "Nama lengkap, nomor telepon (WhatsApp), email, & kredensial terenkripsi." },
                                    { title: "Profil Anak (Siswa)", desc: "Nama lengkap, NISN, asal Sekolah Mitra, kelas ekskul." },
                                    { title: "Data Akademik & Evaluasi", desc: "Riwayat presensi, metrik fisik, catatan pelatih, dan e-Rapor." },
                                    { title: "Transaksi Keuangan", desc: "Riwayat SPP & status. (Diproses pihak ketiga via PCI-DSS)." }
                                ].map((item, i) => (
                                    <div key={i} className="p-5 rounded-2xl bg-secondary/30 border border-secondary/50 hover-glow-sport transition-all duration-300">
                                        <h4 className="font-bold text-foreground mb-2 flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-accent" /> {item.title}
                                        </h4>
                                        <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section>
                            <h2 className="text-3xl font-black text-foreground mb-4 font-headline flex items-center gap-3">
                                <span className="text-primary opacity-50 text-2xl">03</span> PENGGUNAAN DATA
                            </h2>
                            <ul className="list-none pl-0 space-y-4">
                                {[
                                    "Memverifikasi identitas Anda dan membuat akun pengguna.",
                                    "Mengirimkan tagihan otomatis (invoice), tautan pembayaran, dan tanda terima digital.",
                                    "Menerbitkan dan menampilkan perkembangan akademik dalam e-Rapor.",
                                    "Berkomunikasi terkait perubahan Layanan atau resolusi keluhan (helpdesk).",
                                    "Mematuhi kewajiban hukum, regulasi, dan audit Yayasan."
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
                                <h2 className="text-2xl font-black text-foreground mb-4 font-headline">PEMBAGIAN DAN PENGUNGKAPAN DATA</h2>
                                <p className="mb-6 font-medium text-foreground/80">Sistem <strong>Multi-Tenancy</strong> kami menjamin isolasi mutlak. Kami hanya membagikan data kepada pihak berwenang:</p>
                                <div className="space-y-4">
                                    <div className="bg-card p-4 rounded-xl shadow-m3-1">
                                        <h3 className="text-primary font-bold mb-1">🏫 Sekolah Mitra (Tenant)</h3>
                                        <p className="text-sm text-muted-foreground m-0">Akses khusus data siswa yang bersangkutan untuk sinkronisasi Diknas.</p>
                                    </div>
                                    <div className="bg-card p-4 rounded-xl shadow-m3-1">
                                        <h3 className="text-primary font-bold mb-1">🔗 Third-Party Providers</h3>
                                        <p className="text-sm text-muted-foreground m-0">Layanan terenkripsi terikat MoU: Payment Gateway, API WA, Cloud VM.</p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-3xl font-black text-foreground mb-4 font-headline flex items-center gap-3">
                                <span className="text-primary opacity-50 text-2xl">05</span> HAK ANDA (UU PDP)
                            </h2>
                            <div className="flex flex-col gap-4">
                                <div className="border border-l-4 border-l-accent p-6 rounded-r-xl bg-secondary/10">
                                    <h4 className="font-bold text-lg mb-2">Akses & Perbaikan</h4>
                                    <p className="text-muted-foreground m-0">Anda berhak meminta salinan data pribadi maupun mengoreksi kolom yang tidak akurat kapan saja.</p>
                                </div>
                                <div className="border border-l-4 border-l-destructive p-6 rounded-r-xl bg-destructive/5">
                                    <h4 className="font-bold text-lg mb-2 text-destructive">Right to Erasure (Hak Dihapus)</h4>
                                    <p className="text-muted-foreground m-0">Apabila Anak Anda lulus atau keluar dari program ekskul, Anda berhak mendesak sistem untuk memusnahkan atau menganonimkan data dari peladen kami selamanya.</p>
                                </div>
                            </div>
                        </section>

                        <div className="mt-12 pt-8 border-t text-center">
                            <p className="text-muted-foreground text-sm italic">
                                Kami dapat memperbarui dokumen ini. Notifikasi akan disebarluaskan via WhatsApp Broadcast apabila revisi besar terjadi.
                            </p>
                        </div>

                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
