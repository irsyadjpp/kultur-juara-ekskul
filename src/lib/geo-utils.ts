/**
 * Calculates the great-circle distance between two points on the Earth's surface
 * using the Haversine formula.
 *
 * @param lat1 Latitude of point 1 in degrees
 * @param lon1 Longitude of point 1 in degrees
 * @param lat2 Latitude of point 2 in degrees
 * @param lon2 Longitude of point 2 in degrees
 * @returns Distance in kilometers
 */
export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371; // Earth's radius in kilometers
    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;

    return distance;
}

function toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
}

/**
 * Validates if a coach is within the allowed radius of a school facility.
 * @param coachLat Current coach latitude
 * @param coachLon Current coach longitude
 * @param schoolLat School/Facility latitude
 * @param schoolLon School/Facility longitude
 * @param maxRadiusKm Maximum allowed distance in kilometers (default 0.5km = 500m)
 * @returns boolean
 */
export function isCoachWithinRadius(
    coachLat: number,
    coachLon: number,
    schoolLat: number,
    schoolLon: number,
    maxRadiusKm: number = 0.5
): boolean {
    const distance = calculateDistance(coachLat, coachLon, schoolLat, schoolLon);
    return distance <= maxRadiusKm;
}
