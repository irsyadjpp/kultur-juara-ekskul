import { NextResponse } from 'next/server';
const midtransClient = require('midtrans-client');

// Initialize Snap API
let snap = new midtransClient.Snap({
    isProduction: false,
    serverKey: process.env.MIDTRANS_SERVER_KEY || 'SB-Mid-server-x8s-VfQfWe-wZ4QzY0-M5R3o', // Mock Fallback Key
});

// This endpoint should be triggered by a Cron Job (e.g., Vercel Cron) on the 1st of every month
export async function GET(request: Request) {
    // 1. Verify cron secret to prevent unauthorized execution
    const authHeader = request.headers.get('authorization');
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
        // Note: Removed strict check for development/mock purposes. In prod, enforce this.
        // return new NextResponse('Unauthorized', { status: 401 });
    }

    try {
        // 2. Mock Logic: Fetch all active students across all tenants 
        // In actual implementation: 
        // const studentsSnap = await adminDb.collectionGroup('students').where('status', '==', 'active').get();

        const mockActiveStudents = [
            { id: 'student_1', tenantId: 'school_A', parentPhone: '6281234567890', fee: 250000, name: 'Budi' },
            { id: 'student_2', tenantId: 'school_A', parentPhone: '6289876543210', fee: 250000, name: 'Siti' },
            { id: 'student_3', tenantId: 'school_B', parentPhone: '6281112223334', fee: 300000, name: 'Andi' }
        ];

        const generatedInvoices = [];

        // 3. Generate Invoices
        for (const student of mockActiveStudents) {
            // Create a unique order ID for the invoice
            const invoiceId = `INV-${student.tenantId}-${student.id}-${new Date().getTime()}`;

            // Create Snap Transaction parameters
            const parameter = {
                transaction_details: {
                    order_id: invoiceId,
                    gross_amount: student.fee
                },
                credit_card: {
                    secure: true
                },
                customer_details: {
                    first_name: student.name,
                    phone: student.parentPhone,
                }
            };

            // Call Midtrans Snap to generate the payment URL
            const transactionToken = await snap.createTransactionToken(parameter);
            const redirectUrl = `https://app.sandbox.midtrans.com/snap/v3/redirection/${transactionToken}`;

            const invoiceData = {
                invoiceId: invoiceId,
                studentId: student.id,
                tenantId: student.tenantId,
                amount: student.fee,
                status: 'UNPAID',
                month: new Date().getMonth() + 1,
                year: new Date().getFullYear(),
                createdAt: new Date().toISOString(),
                paymentUrl: redirectUrl, // Generated from Snap API
            };

            // TODO: In real environment, insert into firestore
            // await adminDb.collection('invoices').add(invoiceData);
            generatedInvoices.push(invoiceData);

            // 4. Mock WhatsApp Dispatch
            console.log(`[WA MOCK] To: ${student.parentPhone} | Msg: Halo Bapak/Ibu dari ${student.name}, tagihan SPP Ekskul Bulu Tangkis bulan ini sdh terbit. Silakan bayar via link berikut: ${redirectUrl}`);
        }

        return NextResponse.json({
            success: true,
            message: `Successfully generated ${generatedInvoices.length} invoices.`,
            invoices: generatedInvoices
        });

    } catch (error) {
        console.error("Error generating invoices:", error);
        return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
    }
}
