// app/api/callback/route.js
import { NextResponse } from 'next/server';
import { onlineSavePaymentData } from '@utils/v2/paymentMethod/online';

// this is callback for One pay payment gateway


export async function GET(){
  return NextResponse.json({ status: 'Call back endpoint is up and running' });
  
}


export async function POST(req) {
  try {
    const paymentData = await req.json();

    // Check if the payment was successful
    if (paymentData.status_message === 'SUCCESS') {
      console.log('Payment successful:', paymentData);

      // Call a function to save the payment data with successful status
      const paymentType = 'Web: OnePay Card';
      await onlineSavePaymentData(paymentData , paymentType);

      // Send a success response
      return NextResponse.json({ 
        message: 'Payment processed successfully',
        status: 'success',
        clearCart: true 
      }, { status: 200 });
    } else {
      console.log('Payment not successful:', paymentData);
      
      // Handle payment failure - update payment status to FAILED
      try {
        const paymentType = 'Web: OnePay Card - Failed';
        const { onlineFailedPaymentData } = await import('@utils/v2/paymentMethod/online');
        await onlineFailedPaymentData(paymentData, paymentType);
      } catch (error) {
        console.error('Error handling failed payment:', error);
      }
      
      return NextResponse.json({ 
        message: 'Payment not successful', 
        status: 'failed',
        clearCart: false,
        redirect: '/payment/onepay-payment-failed'
      }, { status: 200 });
    }
  } catch (error) {
    console.error('Error processing payment callback:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

