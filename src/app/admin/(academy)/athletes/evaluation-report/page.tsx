'use client';

import { getSession } from '@/app/actions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { exportToExcelCompatible } from '@/lib/utils/e-rapor/exporter';
import { collection, query, where } from 'firebase/firestore';
import { Download, FileSpreadsheet, FileText, Loader2, Search, Trophy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ValidationForm } from './components/validation-form';

interface Athlete {
    id: string;
    fullName: string;
    tenantId: string;
    category?: string;
    level?: string;
    niaKji?: string;
}

export default function ERaporPage() {
    const firestore = useFirestore();
    const [tenantId, setTenantId] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedAthlete, setSelectedAthlete] = useState<Athlete | null>(null);

    // Mock Scores
    const [mockScores, setMockScores] = useState({
        tech: 85,
        phys: 80,
        att: 95
    });

    const [finalNarrative, setFinalNarrative] = useState("Belum divalidasi");
    const [finalPredicate, setFinalPredicate] = useState("Belum divalidasi");

    useEffect(() => {
        getSession().then(session => {
            if (session?.tenantId) setTenantId(session.tenantId);
            // Fallback for admins who can see all or specific tenant
            else if (session?.role === 'SUPER_ADMIN') setTenantId('ALL');
        });
    }, []);

    const athletesQuery = useMemoFirebase(() => {
        if (!firestore || !tenantId) return null;
        if (tenantId === 'ALL') return query(collection(firestore, 'athletes'));
        return query(collection(firestore, 'athletes'), where('tenantId', '==', tenantId));
    }, [firestore, tenantId]);

    const { data: athletes, isLoading } = useCollection<Athlete>(athletesQuery);

    const filteredAthletes = athletes?.filter(a =>
        a.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (a.niaKji && a.niaKji.includes(searchTerm))
    ) || [];

    const handlePrint = () => {
        window.print();
    };

    const handlePublish = (data: any) => {
        setFinalPredicate(data.predicate);
        setFinalNarrative(data.narrative);
        alert(`Rapor untuk ${selectedAthlete?.fullName} berhasil disimpan & dipublish ke Aplikasi Ortu: ${data.showToParent}`);
    };

    const handleExportExcel = () => {
        if (!athletes || athletes.length === 0) return;

        // Mock data for all athletes just for the export demonstration
        const exportData = filteredAthletes.map(a => ({
            id: a.niaKji || a.id.slice(0, 8),
            name: a.fullName,
            predicate: finalPredicate !== "Belum divalidasi" ? finalPredicate : 'Baik',
            description: finalNarrative !== "Belum divalidasi" ? finalNarrative : 'Telah mengikuti kegiatan dengan baik.'
        })) as any[];

        exportToExcelCompatible(exportData, "Format_Import_eRapor_SMP.csv");
    };

    if (isLoading) {
        return <div className="flex h-[50vh] items-center justify-center"><Loader2 className="w-8 h-8 animate-spin" /></div>;
    }

    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            <div className="flex justify-between items-start no-print">
                <div>
                    <h1 className="text-3xl font-black uppercase tracking-tight font-headline">e-Rapor Ekskul</h1>
                    <p className="text-muted-foreground mt-1">Sistem Konversi Metrik Penilaian ke Standar e-Rapor SMP Diknas</p>
                </div>
                <Button onClick={handleExportExcel} variant="outline" className="border-green-600 text-green-700 hover:bg-green-50">
                    <FileSpreadsheet className="w-4 h-4 mr-2" /> Download Format e-Rapor SMP
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pr-print-container">
                {/* Left Sidebar: Athlete List */}
                <div className="md:col-span-4 space-y-4 no-print">
                    <Card className="rounded-[24px]">
                        <CardHeader className="pb-4">
                            <CardTitle>Daftar Siswa</CardTitle>
                            <CardDescription>Pilih siswa untuk validasi penilaian</CardDescription>
                            <div className="relative mt-2">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input
                                    placeholder="Cari nama atau NIS..."
                                    className="pl-9 bg-secondary/50 border-0 rounded-xl"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </CardHeader>
                        <CardContent className="max-h-[600px] overflow-y-auto space-y-2 p-2 px-4">
                            {filteredAthletes.map(athlete => (
                                <div
                                    key={athlete.id}
                                    onClick={() => setSelectedAthlete(athlete)}
                                    className={`p-3 rounded-xl cursor-pointer transition-all ${selectedAthlete?.id === athlete.id ? 'bg-primary text-primary-foreground shadow-md' : 'hover:bg-secondary'}`}
                                >
                                    <h4 className="font-bold text-sm truncate">{athlete.fullName}</h4>
                                    <div className="flex items-center gap-2 mt-1 opacity-80">
                                        <Badge variant="secondary" className={`text-[9px] ${selectedAthlete?.id === athlete.id ? 'bg-primary-foreground/20 text-primary-foreground' : ''}`}>
                                            {athlete.category || 'Reguler'}
                                        </Badge>
                                        <span className="text-[10px] font-mono">{athlete.niaKji || athlete.id.slice(0, 8)}</span>
                                    </div>
                                </div>
                            ))}
                            {filteredAthletes.length === 0 && (
                                <div className="text-center py-8 text-muted-foreground text-sm">
                                    Tidak ada siswa ditemukan
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Right Side: e-Rapor Validation & Preview */}
                <div className="md:col-span-8 print-full-width">
                    {selectedAthlete ? (
                        <div className="space-y-6">

                            <Tabs defaultValue="validation" className="w-full no-print">
                                <TabsList className="w-full grid grid-cols-2 rounded-2xl h-14 bg-secondary/50 p-1">
                                    <TabsTrigger value="validation" className="rounded-xl font-bold tracking-wide uppercase text-xs h-full">Form Validasi (REQ-EK-3)</TabsTrigger>
                                    <TabsTrigger value="preview" className="rounded-xl font-bold tracking-wide uppercase text-xs h-full">Preview e-Rapor PDF</TabsTrigger>
                                </TabsList>

                                <TabsContent value="validation" className="mt-6 animation-fade-in">
                                    {/* Mock Scores input just for testing the auto generator on the fly */}
                                    <div className="mb-6 p-4 bg-orange-500/10 rounded-2xl border border-orange-500/20">
                                        <p className="text-xs font-bold text-orange-600 uppercase mb-2">Simulasi Metrik Lapangan (Hanya untuk testing)</p>
                                        <div className="flex items-center gap-4">
                                            <div className="flex-1 space-y-1">
                                                <label className="text-[10px] uppercase font-bold text-muted-foreground">Teknik</label>
                                                <Input type="number" value={mockScores.tech} onChange={e => setMockScores({ ...mockScores, tech: Number(e.target.value) })} />
                                            </div>
                                            <div className="flex-1 space-y-1">
                                                <label className="text-[10px] uppercase font-bold text-muted-foreground">Fisik</label>
                                                <Input type="number" value={mockScores.phys} onChange={e => setMockScores({ ...mockScores, phys: Number(e.target.value) })} />
                                            </div>
                                            <div className="flex-1 space-y-1">
                                                <label className="text-[10px] uppercase font-bold text-muted-foreground">Sikap</label>
                                                <Input type="number" value={mockScores.att} onChange={e => setMockScores({ ...mockScores, att: Number(e.target.value) })} />
                                            </div>
                                        </div>
                                    </div>

                                    <ValidationForm
                                        athleteName={selectedAthlete.fullName}
                                        scores={mockScores}
                                        onPublish={handlePublish}
                                    />
                                </TabsContent>

                                <TabsContent value="preview" className="mt-6">
                                    <div className="flex justify-end mb-4">
                                        <Button onClick={handlePrint} className="rounded-xl" variant="outline">
                                            <Download className="w-4 h-4 mr-2" /> Cetak PDF
                                        </Button>
                                    </div>
                                </TabsContent>
                            </Tabs>

                            {/* The Report (Printable) */}
                            <div className="print-only-wrapper">
                                <Card className="rounded-none md:rounded-[24px] print-no-border print-no-shadow print-m-0">
                                    <CardHeader className="text-center border-b pb-6 print-border-b">
                                        <Trophy className="w-12 h-12 mx-auto text-primary mb-2 print-text-black" />
                                        <CardTitle className="text-2xl font-black uppercase tracking-widest">Laporan Evaluasi Ekstrakurikuler</CardTitle>
                                        <p className="font-mono mt-1 text-muted-foreground print-text-black">Disusun dengan Standar Konversi Diknas</p>
                                    </CardHeader>
                                    <CardContent className="p-8 space-y-8">
                                        <div className="grid grid-cols-2 gap-4 text-sm">
                                            <div>
                                                <p className="text-muted-foreground uppercase text-[10px] font-bold tracking-widest">Nama Lengkap</p>
                                                <p className="font-bold text-lg border-b pb-1">{selectedAthlete.fullName}</p>
                                            </div>
                                            <div>
                                                <p className="text-muted-foreground uppercase text-[10px] font-bold tracking-widest">Nomor Induk Siswa</p>
                                                <p className="font-bold text-lg border-b pb-1">{selectedAthlete.niaKji || '-'}</p>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="font-black uppercase tracking-wide mb-3 border-l-4 border-primary pl-3">Matriks Penilaian</h3>
                                            <div className="rounded-xl border overflow-hidden print-border-black">
                                                <table className="w-full text-sm">
                                                    <thead className="bg-secondary print-bg-gray-100">
                                                        <tr>
                                                            <th className="p-3 text-left font-bold uppercase text-[10px] tracking-widest">Aspek Evaluasi</th>
                                                            <th className="p-3 text-center font-bold uppercase text-[10px] tracking-widest">Skor (0-100)</th>
                                                            <th className="p-3 text-center font-bold uppercase text-[10px] tracking-widest">Capaian Akademik</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y">
                                                        <tr>
                                                            <td className="p-3 font-medium">Keterampilan Ekstrakurikuler</td>
                                                            <td className="p-3 text-center font-mono">{Math.round((mockScores.tech + mockScores.phys + mockScores.att) / 3)}</td>
                                                            <td className="p-3 text-center font-black text-lg">{finalPredicate}</td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="font-black uppercase tracking-wide mb-3 border-l-4 border-primary pl-3">Deskripsi Capaian (Narasi)</h3>
                                            <div className="bg-secondary/30 p-5 rounded-2xl print-no-bg border print-border-black">
                                                <p className="leading-relaxed opacity-90">
                                                    {finalNarrative}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="pt-16 grid grid-cols-2 text-center text-sm">
                                            <div>
                                                <p>Pihak Sekolah / Orang Tua</p>
                                                <div className="h-20" />
                                                <p className="font-bold border-t border-dashed w-3/4 mx-auto pt-2">( ................................... )</p>
                                            </div>
                                            <div>
                                                <p>Pelatih Ekstrakurikuler</p>
                                                <div className="h-20" />
                                                <p className="font-bold border-t border-dashed w-3/4 mx-auto pt-2">( ................................... )</p>
                                            </div>
                                        </div>

                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex items-center justify-center border-2 border-dashed rounded-[32px] min-h-[400px]">
                            <div className="text-center text-muted-foreground">
                                <FileText className="w-12 h-12 mx-auto mb-4 opacity-20" />
                                <p className="font-medium">Pilih siswa di sebelah kiri untuk tahap validasi</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <style jsx global>{`
                /* Provide a way to hide the printable view when not in preview tab if desired, 
                   but we allow it to be visible during print via css logic */
                   
                /* This class makes it only show during print unless it's in the preview tab where we show it normally */
                html body .print-only-wrapper {
                    display: none;
                }
                html body [data-state="active"][value="preview"] ~ .print-only-wrapper {
                    display: block;
                }
                
                @media print {
                    body * { visibility: hidden; }
                    .pr-print-container, .pr-print-container * { visibility: visible; }
                    .no-print { display: none !important; }
                    .print-only-wrapper { display: block !important; }
                    .print-full-width { grid-column: span 12 / span 12; width: 100%; position: absolute; left: 0; top: 0; padding: 20px;}
                    .print-no-border { border: none !important; }
                    .print-border-black { border: 1px solid black !important; }
                    .print-border-b { border-bottom: 2px solid black !important; }
                    .print-no-shadow { box-shadow: none !important; }
                    .print-no-bg { background: transparent !important; }
                    .print-text-black { color: black !important; }
                    .print-bg-gray-100 { background: #f3f4f6 !important; -webkit-print-color-adjust: exact; }
                }
            `}</style>
        </div>
    );
}
