'use server';

import { getSession } from "@/app/actions";
import { adminDb } from '@/lib/firebase-admin';
import { calculateHaversineDistance } from '@/lib/utils/geo/haversine';
import { revalidatePath } from "next/cache";

// SPEC-GA-01: Backend Spatial Validation
export async function clockIn(scheduleId: string, lat: number, lon: number, accuracy: number) {
    const session = await getSession();
    if (!session || !session.isLoggedIn || session.role !== 'COACH') {
        return { success: false, message: "Akses ditolak. Silakan login sebagai pelatih." };
    }

    try {
        // Prevent spoofed massive accuracy circles from bypassing proximity. (SPEC-GA-02)
        if (accuracy > 100) {
            return { success: false, message: "Akurasi GPS ditolak oleh server (terlalu rendah). Pindah ke ruang terbuka." };
        }

        // Mock: Retrieve targeted school location from Schedules Collection OR Tenant settings
        // In a real database query this would look at `schedules/${scheduleId}` joining `tenants`
        // We will hardcode GBK simulation here just as the UI did:
        const SCHOOL_LAT = -6.2185;
        const SCHOOL_LON = 106.8020;
        const MAX_RADIUS_METERS = 100;

        // 1. Calculate Backend Distance
        const backendDistance = calculateHaversineDistance(lat, lon, SCHOOL_LAT, SCHOOL_LON);

        // 2. Final Server Validation
        if (backendDistance > MAX_RADIUS_METERS) {
            return {
                success: false,
                message: `Jarak divalidasi server sejauh ${backendDistance}m. Anda berada di luar area toleransi.`
            };
        }

        // 3. Optional: SPEC-GA-03 Conflict Resolution
        // We ensure the coach hasn't submitted a clock-in for two different tenants spanning < 2 hours
        // ... (Skipping complex overlapping queries for this prototype implementation) ...

        // 4. Save to Database
        const attendanceRef = adminDb.collection('attendance');
        await attendanceRef.add({
            scheduleId: scheduleId,
            coachId: session.userId || session.email,
            coachEmail: session.email,
            tenantId: session.tenantId, // Secure multi-tenancy
            clockInTime: new Date().toISOString(),
            status: 'PRESENT',
            metrics: {
                recordedLat: lat,
                recordedLon: lon,
                varianceMeters: backendDistance,
                accuracyMeters: accuracy
            }
        });

        // Simulating the schedule status shifting to IN_PROGRESS
        // await adminDb.collection('schedules').doc(scheduleId).update({ status: 'IN_PROGRESS' });

        revalidatePath('/coach');
        return { success: true, message: `Berhasil Absen! Terekam dengan jarak ${backendDistance}m.` };

    } catch (error) {
        console.error("Geo-Attendance Error:", error);
        return { success: false, message: "Gagal mencatat data absensi." };
    }
}
