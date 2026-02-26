import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { calculatePredicate, generateNarrative, Predicate } from '@/lib/utils/e-rapor/calculator';
import { Check, Info, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

interface ValidationFormProps {
    athleteName: string;
    scores: { tech: number, phys: number, att: number };
    onPublish: (data: any) => void;
}

export function ValidationForm({ athleteName, scores, onPublish }: ValidationFormProps) {
    const averageScore = Math.round((scores.tech + scores.phys + scores.att) / 3);

    const [predicate, setPredicate] = useState<Predicate>('Cukup');
    const [narrative, setNarrative] = useState('');
    const [showToParent, setShowToParent] = useState(true);
    const [isValidationError, setIsValidationError] = useState(false);

    // Initial calculation when scores change
    useEffect(() => {
        handleAutoGenerate();
    }, [scores]);

    const handleAutoGenerate = () => {
        setPredicate(calculatePredicate(averageScore));
        const metrics = [
            { name: 'Teknik', score: scores.tech },
            { name: 'Fisik', score: scores.phys },
            { name: 'Sikap', score: scores.att }
        ];
        // add 5 to ensure good results mock
        setNarrative(generateNarrative(metrics));
        setIsValidationError(false);
    };

    const handlePublish = () => {
        if (narrative.length < 20) {
            setIsValidationError(true);
            return;
        }
        setIsValidationError(false);
        onPublish({ averageScore, predicate, narrative, showToParent });
    };

    return (
        <Card className="rounded-[24px] border-primary/20 bg-background shadow-md">
            <CardHeader className="bg-primary/5 rounded-t-[24px] pb-4">
                <CardTitle className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-primary" /> Validasi Penilaian Ekskul
                </CardTitle>
                <CardDescription>Sesuaikan predikat dan deskripsi naratif untuk e-Rapor Diknas sebelum diterbitkan.</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">

                {/* M-1: Skor Rata-rata */}
                <div className="flex items-center justify-between p-4 bg-secondary rounded-xl border">
                    <div>
                        <Label className="text-muted-foreground uppercase text-xs font-bold tracking-widest">Skor Rata-Rata (M-1)</Label>
                        <p className="text-2xl font-black font-mono">{averageScore}</p>
                    </div>
                    {/* M-4: Toggle Ortu */}
                    <div className="flex flex-col items-end gap-2">
                        <Label className="uppercase text-xs font-bold tracking-widest">Tampilkan di Aplikasi Ortu</Label>
                        <Switch checked={showToParent} onCheckedChange={setShowToParent} />
                    </div>
                </div>

                {/* M-2: Nilai Predikat */}
                <div className="space-y-2">
                    <Label className="font-bold">Nilai Predikat (M-2)</Label>
                    <Select value={predicate} onValueChange={(val) => setPredicate(val as Predicate)}>
                        <SelectTrigger className="w-[200px] h-12 rounded-xl border-primary/20">
                            <SelectValue placeholder="Pilih Predikat" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Sangat Baik">Sangat Baik</SelectItem>
                            <SelectItem value="Baik">Baik</SelectItem>
                            <SelectItem value="Cukup">Cukup</SelectItem>
                            <SelectItem value="Kurang">Kurang</SelectItem>
                        </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground flex items-center gap-1"><Info className="w-3 h-3" /> Menentukan warna indikator medali Rapor Orang Tua</p>
                </div>

                {/* M-3: Deskripsi Kompetensi */}
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label className="font-bold">Deskripsi Kompetensi (M-3)</Label>
                        <Button variant="outline" size="sm" onClick={handleAutoGenerate} className="h-8 rounded-full text-xs font-bold border-primary text-primary hover:bg-primary/10">
                            <Sparkles className="w-3 h-3 mr-1" /> Generate Otomatis
                        </Button>
                    </div>
                    <Textarea
                        value={narrative}
                        onChange={(e) => {
                            setNarrative(e.target.value);
                            if (e.target.value.length >= 20) setIsValidationError(false);
                        }}
                        className={`min-h-[120px] rounded-xl text-sm leading-relaxed ${isValidationError ? 'border-destructive focus-visible:ring-destructive' : ''}`}
                        placeholder="Tulis penjabaran evaluasi atlet..."
                    />
                    {isValidationError && (
                        <p className="text-xs text-destructive font-bold">Deskripsi terlalu singkat (minimal 20 karakter). Mohon jabarkan evaluasi atlet dengan lebih baik.</p>
                    )}
                </div>

                <div className="pt-4 border-t">
                    <Button onClick={handlePublish} size="lg" className="w-full h-14 rounded-full text-lg font-bold shadow-xl shadow-primary/20 bg-primary hover:bg-primary/90 transition-transform hover:scale-[1.02]">
                        Simpan & Publish Rapor
                    </Button>
                    <p className="text-center text-xs text-muted-foreground mt-3 font-medium opacity-70">
                        {showToParent ? '* Orang tua akan menerima notifikasi' : '* Rapor akan disimpan secara internal'}
                    </p>
                </div>

            </CardContent>
        </Card>
    );
}
