
import { Mail, Phone } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
    return (
        <footer id="contact" className="bg-secondary text-secondary-foreground border-t">
            <div className="container mx-auto px-4 py-8 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                    {/* Kolom 1: Deskripsi */}
                    <div>
                        <h3 className="font-headline text-lg font-bold mb-4 text-primary">Kultur Juara Ekskul</h3>
                        <p className="text-muted-foreground mb-4">
                            Platform manajemen ekstrakurikuler B2B/B2C dengan e-Rapor Diknas, billing otomatis, dan validasi kehadiran pelatih via GPS.
                        </p>
                    </div>
                    {/* Kolom 2: Tautan Penting */}
                    <div>
                        <h3 className="font-headline text-lg font-bold mb-4 text-primary">Tautan Penting</h3>
                        <ul className="space-y-2 text-muted-foreground">
                            <li><Link href="/about" className="hover:text-primary transition-colors">Tentang Ekskul</Link></li>
                            <li><Link href="/#programs" className="hover:text-primary transition-colors">Fitur Platform</Link></li>
                            <li><Link href="/admin" className="hover:text-primary transition-colors">Portal Admin</Link></li>
                            <li><Link href="/parents/dashboard" className="hover:text-primary transition-colors">Portal Orang Tua</Link></li>
                        </ul>
                    </div>
                    {/* Kolom 3: Kontak */}
                    <div>
                        <h3 className="font-headline text-lg font-bold mb-4 text-primary">Hubungi Kami</h3>
                        <ul className="space-y-2 text-muted-foreground">
                            <li className="flex items-center justify-center md:justify-start">
                                <Mail className="w-4 h-4 mr-2 text-primary/70" />
                                <a href="mailto:admin@kulturjuara.org" className="hover:text-primary transition-colors">
                                    admin@kulturjuara.org
                                </a>
                            </li>
                            <li className="flex items-center justify-center md:justify-start">
                                <Phone className="w-4 h-4 mr-2 text-primary/70" />
                                <a href="https://wa.me/6285121374644" target="_blank" className="hover:text-primary transition-colors">
                                    WhatsApp Admin
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 pt-8 border-t text-center">
                    <p className="mt-8 text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Kultur Juara Ekskul. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
}
