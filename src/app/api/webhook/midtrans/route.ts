import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();

        const {
            order_id,
            transaction_status,
            fraud_status
        } = body;

        // Verify the signature key in production to ensure safety
        // const hash = crypto.createHash('sha512').update(`${order_id}${body.status_code}${body.gross_amount}${process.env.MIDTRANS_SERVER_KEY}`).digest('hex');
        // if (body.signature_key !== hash) return new NextResponse('Invalid Signature', { status: 403 });

        if (transaction_status == 'capture' || transaction_status == 'settlement') {
            if (fraud_status == 'accept') {
                // TODO: Update Firestore Invoice status to "PAID"
                console.log(`[WEBHOOK] Payment Success for Invoice: ${order_id}`);
                // const { adminDb } = await import('@/lib/firebase-admin');
                // await adminDb.collection('invoices').where('invoiceId', '==', order_id).get().then(snap => {
                //     snap.forEach(doc => doc.ref.update({ status: 'PAID', paidAt: new Date().toISOString() }));
                // });
            }
        } else if (transaction_status == 'cancel' || transaction_status == 'deny' || transaction_status == 'expire') {
            // TODO: Update Firestore Invoice status to "FAILED"
            console.log(`[WEBHOOK] Payment Failed/Expired for Invoice: ${order_id}`);
        } else if (transaction_status == 'pending') {
            console.log(`[WEBHOOK] Payment Pending for Invoice: ${order_id}`);
        }

        return NextResponse.json({ success: true, message: 'Webhook received' });

    } catch (error) {
        console.error("Error processing Midtrans Webhook:", error);
        return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
    }
}
