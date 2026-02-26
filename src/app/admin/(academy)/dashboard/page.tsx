'use client';

import { getSession } from '@/app/actions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import {
    AlertTriangle,
    Ban,
    ChevronRight,
    TrendingUp,
    Users
} from 'lucide-react';
import { useEffect, useState } from 'react';

// Models
interface Athlete {
    id: string;
    fullName: string;
    tenantId: string;
    category?: string;
    level?: string;
    niaKji?: string;
    status?: 'ACTIVE' | 'INACTIVE';
}

export default function AdminDashboardPage() {
    const firestore = useFirestore();
    const [tenantId, setTenantId] = useState<string | null>(null);

    useEffect(() => {
        getSession().then(session => {
            if (session?.tenantId) setTenantId(session.tenantId);
            else if (session?.role === 'SUPER_ADMIN') setTenantId('ALL');
        });
    }, []);

    const athletesQuery = useMemoFirebase(() => {
        if (!firestore || !tenantId) return null;
        if (tenantId === 'ALL') return query(collection(firestore, 'athletes'));
        return query(collection(firestore, 'athletes'), where('tenantId', '==', tenantId));
    }, [firestore, tenantId]);

    const { data: athletes, isLoading } = useCollection<Athlete>(athletesQuery);

    const activeAthletes = athletes?.filter(a => a.status !== 'INACTIVE') || [];
    const inactiveAthletes = athletes?.filter(a => a.status === 'INACTIVE') || [];

    const summaryStats = {
        totalAthletes: activeAthletes.length,
        inactiveCount: inactiveAthletes.length,
        // Mocked metrics for visual purposes (usually requires aggregation queries)
        avgAttendance: 85,
        unpaidInvoices: 12,
    }

    if (isLoading) {
        return <div className="p-8 text-center text-muted-foreground animate-pulse font-bold">Memuat data Dashboard B2B...</div>;
    }

    return (
        <div className="space-y-8">
            {/* 1. HEADER */}
            <div>
                <h1 className="text-3xl font-black font-headline tracking-tight uppercase">
                    Dashboard Sekolah Mitra
                </h1>
                <p className="text-muted-foreground text-lg">
                    Ringkasan manajemen ekstrakurikuler {tenantId && tenantId !== 'ALL' ? `(Tenant ID: ${tenantId})` : ''}
                </p>
            </div>

            {/* 2. GLOBAL SUMMARY CARDS */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card className="rounded-[2rem]">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Siswa Aktif</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-black">{summaryStats.totalAthletes}</div>
                    </CardContent>
                </Card>
                <Card className="rounded-[2rem]">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Siswa Dinonaktifkan</CardTitle>
                        <Ban className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-black">{summaryStats.inactiveCount}</div>
                    </CardContent>
                </Card>
                <Card className="rounded-[2rem]">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Avg. Kehadiran</CardTitle>
                        <TrendingUp className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-black text-green-500">{summaryStats.avgAttendance}%</div>
                    </CardContent>
                </Card>
                <Card className="rounded-[2rem] bg-orange-500/5 border-orange-500/20">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-orange-600">Tagihan SPP Tertunda</CardTitle>
                        <AlertTriangle className="h-4 w-4 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-black text-orange-600">{summaryStats.unpaidInvoices}</div>
                    </CardContent>
                </Card>
            </div>

            {/* 3. MAIN CONTENT (TABLE) */}
            <div className="grid grid-cols-1">
                <Card className="rounded-[2.5rem] h-full">
                    <CardHeader>
                        <CardTitle>Daftar Siswa Aktif Terkini</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Nama Siswa</TableHead>
                                    <TableHead>NISN</TableHead>
                                    <TableHead>Kelas/Kategori</TableHead>
                                    <TableHead className="text-center">Status</TableHead>
                                    <TableHead className="text-right"></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {activeAthletes.slice(0, 10).map((atlet) => {
                                    return (
                                        <TableRow key={atlet.id}>
                                            <TableCell>
                                                <div className="font-bold">{atlet.fullName}</div>
                                            </TableCell>
                                            <TableCell className="font-mono text-muted-foreground">{atlet.niaKji || '-'}</TableCell>
                                            <TableCell>{atlet.category || 'Ekskul Reguler'}</TableCell>
                                            <TableCell className="text-center">
                                                <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20 font-bold">
                                                    Aktif
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                                                    <ChevronRight className="h-4 w-4" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    )
                                })}
                                {activeAthletes.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                                            Belum ada data siswa di sekolah ini.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>

        </div>
    );
}
