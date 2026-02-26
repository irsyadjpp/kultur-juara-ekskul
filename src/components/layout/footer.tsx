
import { Mail, Phone } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
    return (
        <footer id="contact" className="bg-secondary text-secondary-foreground border-t border-primary/20">
            <div className="container mx-auto px-4 py-8 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                    {/* Kolom 1: Deskripsi */}
                    <div>
                        <h3 className="font-headline text-lg font-black mb-4 uppercase tracking-tighter">Kultur Juara Ekskul</h3>
                        <p className="leading-relaxed font-bold">
                            Platform manajemen ekstrakurikuler B2B/B2C dengan e-Rapor Diknas, billing otomatis, dan validasi kehadiran pelatih via GPS.
                        </p>
                    </div>
                    {/* Kolom 2: Tautan Penting */}
                    <div>
                        <h3 className="font-headline text-lg font-black mb-4 uppercase tracking-tighter">Tautan Penting</h3>
                        <ul className="space-y-2 font-bold">
                            <li><Link href="/admin/dashboard" className="transition-all underline-offset-4 hover:underline">Portal Admin Sekolah</Link></li>
                            <li><Link href="/coach" className="transition-all underline-offset-4 hover:underline">Portal Pelatih</Link></li>
                            <li><Link href="/parents/dashboard" className="transition-all underline-offset-4 hover:underline">Portal Orang Tua</Link></li>
                            <li><Link href="/privacy" className="transition-all underline-offset-4 hover:underline">Kebijakan Privasi</Link></li>
                            <li><Link href="/terms" className="transition-all underline-offset-4 hover:underline">Syarat & Ketentuan</Link></li>
                        </ul>
                    </div>
                    {/* Kolom 3: Kontak */}
                    <div>
                        <h3 className="font-headline text-lg font-black mb-4 uppercase tracking-tighter">Hubungi Kami</h3>
                        <ul className="space-y-2 font-bold">
                            <li className="flex items-center justify-center md:justify-start">
                                <Mail className="w-4 h-4 mr-2" />
                                <a href="mailto:admin@kulturjuara.org" className="transition-all underline-offset-4 hover:underline">
                                    admin@kulturjuara.org
                                </a>
                            </li>
                            <li className="flex items-center justify-center md:justify-start">
                                <Phone className="w-4 h-4 mr-2" />
                                <a href="https://wa.me/6285121374644" target="_blank" className="transition-all underline-offset-4 hover:underline">
                                    WhatsApp Admin
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 pt-8 border-t border-primary/20 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm opacity-60">&copy; {new Date().getFullYear()} Kultur Juara Ekskul. All Rights Reserved.</p>
                    <div className="flex gap-4 text-sm opacity-60 font-bold">
                        <Link href="/privacy" className="hover:opacity-100 transition-all">Privacy Policy</Link>
                        <span>&middot;</span>
                        <Link href="/terms" className="hover:opacity-100 transition-all">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
