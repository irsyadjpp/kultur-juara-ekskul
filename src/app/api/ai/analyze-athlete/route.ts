import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    return NextResponse.json(
        { error: 'Fitur analisis AI Sport Science tidak tersedia pada platform Ekskul.' },
        { status: 503 }
    );
}
