export type Metric = {
    name: string;
    score: number;
};

export type Predicate = 'Sangat Baik' | 'Baik' | 'Cukup' | 'Kurang';

/**
 * Validates and converts a 0-100 scale score to a standard Diknas Predicate.
 * @param score numeric score from 0 to 100
 * @returns Predicate string
 */
export function calculatePredicate(score: number): Predicate {
    if (score >= 86) return 'Sangat Baik';
    if (score >= 71) return 'Baik';
    if (score >= 56) return 'Cukup';
    return 'Kurang';
}

/**
 * Generates an automated narrative description avoiding strictly negative words.
 * Connects the strongest and the weakest metric (as an area of improvement).
 * @param metrics array of metrics containing the name and numeric score
 * @returns An automated positive-focused description string
 */
export function generateNarrative(metrics: Metric[]): string {
    if (!metrics || metrics.length === 0) {
        return "Belum ada data evaluasi lapangan yang memadai untuk menyusun deskripsi pencapaian kompetensi.";
    }

    // Sort to find strengths and areas of improvement
    const sorted = [...metrics].sort((a, b) => b.score - a.score);

    if (sorted.length === 1) {
        return `Menunjukkan kompetensi yang baik dalam hal ${sorted[0].name.toLowerCase()}.`;
    }

    const strength = sorted[0];
    const weakness = sorted[sorted.length - 1];

    // Build the narrative with positive tone conforming to PUEBI and Diknas standard
    const strengthText = `Sangat menguasai dan menunjukkan capaian yang sangat baik pada keterampilan ${strength.name.toLowerCase()}`;
    const weaknessText = `mulai berkembang dan perlu pendampingan lebih lanjut pada aspek ${weakness.name.toLowerCase()}`;

    // If weakness score is actually quite high (e.g. all metrics are > 85), we don't call it 'weakness', just 'good' overall
    if (weakness.score > 80) {
        return `Menunjukkan penguasaan teknik yang sangat merata dan sangat baik secara keseluruhan, khususnya pada keterampilan ${strength.name.toLowerCase()} dan kelincahan ${weakness.name.toLowerCase()}.`;
    }

    return `${strengthText}, namun ${weaknessText}.`;
}
