export type Predikat = 'A' | 'B' | 'C' | 'D';

/**
 * Converts a raw score (0-100) into a standard Diknas Predikat.
 */
export function getPredikat(score: number): Predikat {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    return 'D';
}

/**
 * Generates a standard Diknas narrative based on the Predikat and specific skill parameters.
 * @param studentName 
 * @param technicalScore Score for technical skills (e.g., Servis, Smash)
 * @param physicalScore Score for physical endurance/agility
 * @param attitudeScore Score for attitude/discipline
 * @returns A descriptive narrative string.
 */
export function generateDiknasNarrative(
    studentName: string,
    technicalScore: number,
    physicalScore: number,
    attitudeScore: number
): string {
    const techPred = getPredikat(technicalScore);
    const physPred = getPredikat(physicalScore);
    const attPred = getPredikat(attitudeScore);

    let narrative = `Ananda ${studentName} `;

    // Technical Assessment
    if (techPred === 'A') {
        narrative += `sangat menguasai teknik dasar Bulu Tangkis (seperti Servis, Pukulan, dan Footwork) dengan sangat baik. `;
    } else if (techPred === 'B') {
        narrative += `sudah menguasai teknik dasar Bulu Tangkis dengan baik, namun perlu konsistensi pada akurasi pukulan. `;
    } else {
        narrative += `sedang berkembang dalam penguasaan teknik dasar Bulu Tangkis dan butuh lebih banyak latihan rutin. `;
    }

    // Physical & Attitude Assessment
    if (attPred === 'A' || attPred === 'B') {
        narrative += `Sikap selama kegiatan sangat disiplin dan rajin. `;
    }

    if (physPred === 'A') {
        narrative += `Kebugaran fisik dan ketangkasan sangat memuaskan, sangat siap mengikuti kegiatan tingkat lanjut.`;
    } else if (physPred === 'B') {
        narrative += `Kebugaran fisik baik dan siap untuk terus ditingkatkan ke level selanjutnya.`;
    } else {
        narrative += `Diperlukan peningkatan pada ketahanan fisik dan konsentrasi.`;
    }

    return narrative;
}
