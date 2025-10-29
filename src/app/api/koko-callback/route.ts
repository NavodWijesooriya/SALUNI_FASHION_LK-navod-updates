import { NextResponse } from "next/server";
import {onlineKokoSavePaymentData} from "@utils/v2/paymentMethod/online";

export async function GET() {
    return NextResponse.json({ status: 'Callback endpoint for Koko is up and running' });
}

export async function POST(req) {
    try {
        // Parse the incoming request as `application/x-www-form-urlencoded`
        const body = await req.text(); // Read the raw body text
        const params = new URLSearchParams(body); // Parse the body as URL-encoded data
        const kokoPaymentData:any = Object.fromEntries(params); // Convert to a plain object

        console.log('Callback Data Received:', kokoPaymentData);

        // Validate and process the callback data here
        // Example: check for required fields like status, orderId, etc.
        if (!kokoPaymentData.orderId || !kokoPaymentData.status) {
            return NextResponse.json({ error: 'Invalid callback data' }, { status: 400 });
        }

        // Handle the payment status (example logic)
        if (kokoPaymentData.status === 'SUCCESS') {
            console.log(`Payment for order ${kokoPaymentData.orderId} was successful.`);
            const paymentType = 'Web: Koko Payment';
             await onlineKokoSavePaymentData(kokoPaymentData , paymentType);

            return NextResponse.json({ 
                status: 'Callback processed successfully',
                clearCart: true 
            });
        } else {
            console.log(`Payment for order ${kokoPaymentData.orderId} failed.`);
            const paymentType = 'Web: Koko Payment - Failed';
            const { onlineKokoFailedPaymentData } = await import('@utils/v2/paymentMethod/online');
            await onlineKokoFailedPaymentData(kokoPaymentData, paymentType);

            return NextResponse.json({ 
                status: 'Payment failed',
                clearCart: false 
            });
        }
    } catch (error) {
        console.error('Error processing payment callback:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
