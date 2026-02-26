'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { calculateHaversineDistance } from '@/lib/utils/geo/haversine';
import { AlertTriangle, CheckCircle, Loader2, MapPin, Navigation, Package } from 'lucide-react';
import { useState } from 'react';

import { clockIn } from './actions';

// Mock School Facility Coordinates (e.g., Gelora Bung Karno, center)
const SCHOOL_LAT = -6.2185;
const SCHOOL_LON = 106.8020;
const RADIUS_KM = 0.1; // 100 meters

export default function CoachDashboardPage() {

    const [status, setStatus] = useState<'IDLE' | 'LOCATING' | 'SUBMITTING' | 'SUCCESS' | 'FAILED'>('IDLE');
    const [distanceMeters, setDistanceMeters] = useState<number | null>(null);
    const [accuracyMeters, setAccuracyMeters] = useState<number | null>(null);
    const [errorMsg, setErrorMsg] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    // Logistics State
    const [shuttlecocksUsed, setShuttlecocksUsed] = useState('');
    const [logisticsSubmitted, setLogisticsSubmitted] = useState(false);

    // Dynamic Google Maps Link
    const googleMapsLink = `https://www.google.com/maps/dir/?api=1&destination=${SCHOOL_LAT},${SCHOOL_LON}`;

    const handleCheckIn = () => {
        setStatus('LOCATING');
        setErrorMsg('');

        if (!navigator.geolocation) {
            setStatus('FAILED');
            setErrorMsg('Geolocation API is not supported by your browser.');
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const userLat = position.coords.latitude;
                const userLon = position.coords.longitude;
                const accuracy = position.coords.accuracy;

                setAccuracyMeters(Math.round(accuracy));

                // Anti-spoofing simple check: refuse extremely low accuracy
                if (accuracy > 100) {
                    setStatus('FAILED');
                    setErrorMsg(`Mencari sinyal GPS yang lebih baik...`);
                    return;
                }

                // Calculate distance using our Haversine module
                const distance = calculateHaversineDistance(userLat, userLon, SCHOOL_LAT, SCHOOL_LON);
                setDistanceMeters(distance);

                // Validation Radius is now exactly in meters instead of decimals
                const MAX_RADIUS_METERS = RADIUS_KM * 1000;

                if (distance <= MAX_RADIUS_METERS) {
                    setStatus('SUBMITTING');
                    // Next step: Call Backend Server Action to verify & log attendance
                    clockIn('mock_schedule_123', userLat, userLon, Math.round(accuracy))
                        .then(res => {
                            if (res.success) {
                                setStatus('SUCCESS');
                                setSuccessMsg(res.message);
                            } else {
                                setStatus('FAILED');
                                setErrorMsg(res.message);
                            }
                        })
                        .catch(e => {
                            setStatus('FAILED');
                            setErrorMsg("Koneksi ke server terputus.");
                        });
                } else {
                    setStatus('FAILED');
                    setErrorMsg(`Anda berada ${distance}m dari lokasi sekolah. Maksimal radius toleransi adalah ${MAX_RADIUS_METERS}m.`);
                }
            },
            (error) => {
                setStatus('FAILED');
                setErrorMsg(error.message || 'Gagal mengambil koordinat GPS. Pastikan Izin Lokasi aktif.');
            },
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
        );
    };

    return (
        <div className="p-8 max-w-2xl mx-auto space-y-6">
            <div className="mb-8">
                <h1 className="text-3xl font-black uppercase tracking-tight font-headline">Coach Dashboard</h1>
                <p className="text-muted-foreground mt-1">Sistem pemantauan jadwal latih dan validasi kehadiran (Geo-Attendance).</p>
            </div>

            <Card className="border-primary/20 bg-primary/5 rounded-[24px] shadow-sm overflow-hidden">
                <div className="bg-primary px-6 py-2 flex items-center justify-between text-primary-foreground">
                    <span className="font-bold text-sm tracking-widest uppercase">Validasi Kehadiran Latih</span>
                    <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30">Hari Ini</Badge>
                </div>
                <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-8">
                        <div>
                            <h2 className="text-xl font-black">SDN 01 Percontohan</h2>
                            <p className="text-sm text-primary/80 font-medium">Jadwal: 15:00 - 17:00 WIB</p>
                            <p className="text-xs text-muted-foreground mt-1">Gedung Olahraga (GOR) Utama</p>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <MapPin className="w-6 h-6" />
                        </div>
                    </div>

                    {/* Status UI */}
                    <div className="bg-background rounded-2xl p-5 border">
                        {status === 'IDLE' && (
                            <div className="text-center py-4">
                                <Navigation className="w-8 h-8 mx-auto text-muted-foreground mb-3 opacity-50" />
                                <p className="text-sm font-medium mb-4">Pastikan Anda berada di area Sekolah sebelum melakukan Check-In.</p>
                                <div className="flex flex-col gap-3">
                                    <Button onClick={handleCheckIn} className="w-full rounded-xl h-12 font-bold text-md">
                                        Mulai Geo-Location Check-In
                                    </Button>
                                    <Button asChild variant="outline" className="w-full rounded-xl h-12 font-bold text-md">
                                        <a href={googleMapsLink} target="_blank" rel="noopener noreferrer">
                                            Buka Maps Navigasi
                                        </a>
                                    </Button>
                                </div>
                            </div>
                        )}

                        {status === 'LOCATING' && (
                            <div className="text-center py-6 flex flex-col items-center">
                                <Loader2 className="w-10 h-10 animate-spin text-primary mb-3" />
                                <p className="text-sm font-bold animate-pulse">Memindai Satelit GPS...</p>
                                <p className="text-xs text-muted-foreground mt-1">Mengalkulasi presisi Haversine Sphere.</p>
                            </div>
                        )}

                        {status === 'SUBMITTING' && (
                            <div className="text-center py-6 flex flex-col items-center">
                                <Loader2 className="w-10 h-10 animate-spin text-purple-600 mb-3" />
                                <p className="text-sm font-bold animate-pulse text-purple-600">Sinkronisasi Keamanan Server...</p>
                                <p className="text-xs text-muted-foreground mt-1">Memvalidasi geofence pada Database.</p>
                            </div>
                        )}

                        {status === 'SUCCESS' && (
                            <div className="text-center py-4 text-green-700">
                                <CheckCircle className="w-14 h-14 mx-auto mb-3" />
                                <h3 className="font-black text-lg">Check-In Berhasil!</h3>
                                <p className="text-sm mt-1 mb-1 font-semibold">{successMsg}</p>
                                <p className="text-xs text-green-700/60 mb-3 bg-green-50 w-max mx-auto px-2 rounded">
                                    Jarak: {distanceMeters}m | Akurasi GPS: {accuracyMeters}m
                                </p>
                                <Badge className="bg-green-100 text-green-800 border-green-200 px-3 py-1">Kehadiran Tercatat</Badge>
                            </div>
                        )}

                        {status === 'FAILED' && (
                            <div className="text-center py-4">
                                <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <AlertTriangle className="w-8 h-8" />
                                </div>
                                <h3 className="font-black text-lg text-red-600">Check-In Ditolak</h3>
                                <p className="text-sm text-red-800/80 mt-1 mb-4 max-w-xs mx-auto">{errorMsg}</p>
                                <Button onClick={handleCheckIn} variant="outline" className="w-full rounded-xl h-12 font-bold text-md border-red-200 text-red-600 hover:bg-red-50">
                                    Coba Ulang Deteksi
                                </Button>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>

            <Card className="rounded-[24px]">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Package className="w-5 h-5 text-primary" />
                        Logistik Lapangan
                    </CardTitle>
                    <CardDescription>Laporkan pemakaian shuttlecock sesudah kegiatan ekskul.</CardDescription>
                </CardHeader>
                <CardContent>
                    {status !== 'SUCCESS' ? (
                        <div className="bg-secondary/50 rounded-xl p-6 text-center text-muted-foreground">
                            Anda harus Check-In terlebih dahulu untuk melaporkan logistik.
                        </div>
                    ) : logisticsSubmitted ? (
                        <div className="bg-green-50 text-green-800 rounded-xl p-6 text-center border border-green-200">
                            <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-600" />
                            <p className="font-bold">Laporan Logistik Tersimpan!</p>
                            <p className="text-sm mt-1 text-green-700/80">Terima kasih atas disiplin pelaporannya.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="shuttlecock">Shuttlecock Terpakai (Slop)</Label>
                                <Input
                                    id="shuttlecock"
                                    type="number"
                                    min="0"
                                    placeholder="Contoh: 2"
                                    value={shuttlecocksUsed}
                                    onChange={(e) => setShuttlecocksUsed(e.target.value)}
                                    className="bg-secondary/50"
                                />
                                <p className="text-xs text-muted-foreground">Masukkan jumlah slop yang habis terpakai dalam sesi ini.</p>
                            </div>
                            <Button
                                className="w-full font-bold"
                                disabled={!shuttlecocksUsed || Number(shuttlecocksUsed) <= 0}
                                onClick={() => {
                                    // Mock saving to Firestore 'logistics' collection
                                    setLogisticsSubmitted(true);
                                }}
                            >
                                Kirim Laporan Logistik Ke HQ
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
