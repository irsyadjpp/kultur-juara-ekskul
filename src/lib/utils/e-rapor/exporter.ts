import { Predicate } from "./calculator";

export type ERaporData = {
    id: string; // e.g. NISN atau ID unik siswa
    name: string;
    predicate: Predicate;
    description: string;
}

/**
 * Downloads a list of e-Rapor data as a CSV file compatible with Excel.
 * Format aligns with standard Diknas import needs.
 * @param data Array of student e-Rapor records
 * @param filename Custom string for filename
 */
export function exportToExcelCompatible(data: ERaporData[], filename: string = "e-rapor-import.csv") {
    // CSV Header row expected by Diknas-like systems
    const headers = ["ID_Siswa", "Nama_Siswa", "Predikat", "Deskripsi_Ketercapaian"];

    // Map data to rows
    const rows = data.map(row => {
        // Escape quotes in description to avoid CSV breaking
        const safeDesc = row.description.replace(/"/g, '""');
        return `"${row.id}","${row.name}","${row.predicate}","${safeDesc}"`;
    });

    const csvContent = [headers.join(","), ...rows].join("\n");

    // Add BOM for UTF-8 so Excel reads special characters correctly
    const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });

    // Create a temporary link to trigger download
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);

    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
