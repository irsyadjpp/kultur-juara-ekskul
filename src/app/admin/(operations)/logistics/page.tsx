'use client';

import { getSession } from '@/app/actions';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useFirestore } from '@/firebase';
import { Clock, Package, Search, TrendingDown } from 'lucide-react';
import { useEffect, useState } from 'react';

interface LogisticsReport {
    id: string;
    tenantId: string;
    coachName: string;
    locationName: string;
    itemName: string;
    quantityUsed: number;
    unit: string;
    reportedAt: string;
}

export default function LogisticsDashboard() {
    const firestore = useFirestore();
    const [tenantId, setTenantId] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        getSession().then(session => {
            if (session?.tenantId) setTenantId(session.tenantId);
            else if (session?.role === 'SUPER_ADMIN') setTenantId('ALL');
        });
    }, []);

    // Create a mock list if Firestore is empty or unpopulated, just for UI demonstration
    const [reports, setReports] = useState<LogisticsReport[]>([
        { id: '1', tenantId: 'tenant-a', coachName: 'Coach Bima', locationName: 'SDN 01 Percontohan', itemName: 'Shuttlecock', quantityUsed: 2, unit: 'Slop', reportedAt: new Date(Date.now() - 3600000).toISOString() },
        { id: '2', tenantId: 'tenant-a', coachName: 'Coach Surya', locationName: 'SMP IT Al-Fajr', itemName: 'Shuttlecock', quantityUsed: 3, unit: 'Slop', reportedAt: new Date(Date.now() - 86400000).toISOString() },
        { id: '3', tenantId: 'tenant-b', coachName: 'Coach Aldi', locationName: 'SMA 4 Jakarta', itemName: 'Shuttlecock', quantityUsed: 1, unit: 'Slop', reportedAt: new Date(Date.now() - 172800000).toISOString() },
    ]);

    // Firestore Integration Placeholder
    // const logisticsQuery = useMemoFirebase(() => {
    //     if (!firestore || !tenantId) return null;
    //     if (tenantId === 'ALL') return query(collection(firestore, 'logistics'), orderBy('reportedAt', 'desc'));
    //     return query(collection(firestore, 'logistics'), where('tenantId', '==', tenantId), orderBy('reportedAt', 'desc'));
    // }, [firestore, tenantId]);
    // const { data, isLoading } = useCollection<LogisticsReport>(logisticsQuery);
    //
    // useEffect(() => { if (data) setReports(data); }, [data]);

    const filteredReports = reports.filter(r =>
        (tenantId === 'ALL' || r.tenantId === tenantId) &&
        (r.coachName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            r.locationName.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const totalUsage = filteredReports.reduce((acc, curr) => acc + curr.quantityUsed, 0);

    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-3xl font-black uppercase tracking-tight font-headline">Inventaris & Logistik</h1>
                    <p className="text-muted-foreground mt-1">Sistem Pemantauan Rantai Pasok Barang Habis Pakai</p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <Card className="rounded-[24px]">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Pemakaian</CardTitle>
                        <TrendingDown className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-black">{totalUsage} <span className="text-lg font-medium text-muted-foreground">Slop</span></div>
                        <p className="text-xs text-muted-foreground mt-1">Shuttlecock terbakar bulan ini</p>
                    </CardContent>
                </Card>

                <Card className="rounded-[24px]">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Laporan Terkini</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-black">{filteredReports.length}</div>
                        <p className="text-xs text-muted-foreground mt-1">Sesi latihan tercatat</p>
                    </CardContent>
                </Card>

                <Card className="rounded-[24px] bg-primary/5 border-primary/20">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-primary">Status Stok Pusat</CardTitle>
                        <Package className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-black text-primary">Aman</div>
                        <p className="text-xs text-primary/80 mt-1">Sisa estimasi stok di gudang HQ: 120 Slop</p>
                    </CardContent>
                </Card>
            </div>

            <Card className="rounded-[24px]">
                <CardHeader>
                    <div className="flex justify-between items-center w-full">
                        <div>
                            <CardTitle>Riwayat Penggunaan Lapangan</CardTitle>
                            <CardDescription>Log lapor pemakaian dari Dasbor Pelatih</CardDescription>
                        </div>
                        <div className="relative w-72">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                                placeholder="Cari nama pelatih/lokasi..."
                                className="pl-9 bg-secondary/50 rounded-xl"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="rounded-xl border overflow-hidden">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-secondary/50 font-medium">
                                <tr>
                                    <th className="p-4 uppercase text-[10px] tracking-widest text-muted-foreground font-bold">Waktu Lapor</th>
                                    <th className="p-4 uppercase text-[10px] tracking-widest text-muted-foreground font-bold">Pelatih Penginput</th>
                                    <th className="p-4 uppercase text-[10px] tracking-widest text-muted-foreground font-bold">Lokasi Ekskul</th>
                                    <th className="p-4 uppercase text-[10px] tracking-widest text-muted-foreground font-bold">Item</th>
                                    <th className="p-4 uppercase text-[10px] tracking-widest text-muted-foreground font-bold text-center">Jumlah Dipakai</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {filteredReports.length > 0 ? filteredReports.map(report => (
                                    <tr key={report.id} className="hover:bg-secondary/20 transition-colors">
                                        <td className="p-4 text-muted-foreground whitespace-nowrap">
                                            {new Date(report.reportedAt).toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                                        </td>
                                        <td className="p-4 font-bold">{report.coachName}</td>
                                        <td className="p-4">
                                            <Badge variant="outline" className="font-normal">{report.locationName}</Badge>
                                        </td>
                                        <td className="p-4 font-medium">{report.itemName}</td>
                                        <td className="p-4 text-center">
                                            <Badge className="bg-red-50 text-red-700 border-red-200">-{report.quantityUsed} {report.unit}</Badge>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={5} className="p-8 text-center text-muted-foreground">Memuat data / Tidak ada laporan ditemukan</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
