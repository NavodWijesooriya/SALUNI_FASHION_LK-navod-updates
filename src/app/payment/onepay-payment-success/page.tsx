'use client';
import React, { useEffect } from 'react';
import MainLayout from "@components/layout/MainLayout";
import Link from 'next/link';
import { CheckCircleIcon } from 'lucide-react';

const OnepayPaymentSuccessPage = () => {
    useEffect(() => {
        // Clear cart when payment is successful
        localStorage.removeItem("Items");
        localStorage.removeItem("BillingDetails");
        
        // Notify parent window if in iframe
        if (window.parent && window.parent !== window) {
            window.parent.postMessage({ type: 'PAYMENT_SUCCESS' }, '*');
        }
    }, []);

    return (
        <MainLayout>
            <div className="min-h-screen flex items-center justify-center bg-base-200 p-4">
                <div className="card w-96 bg-base-100 shadow-xl">
                    <div className="card-body items-center text-center">
                        <CheckCircleIcon className="text-success w-24 h-24 mb-4"/>

                        <h1 className="card-title text-success mb-4">Payment Successful</h1>

                        <p className="text-base-content mb-6">
                            Thank you for your purchase!
                            Your payment has been processed successfully and your cart has been cleared.
                        </p>

                        <div className="card-actions justify-center">
                            <Link href="/" className="btn btn-primary">
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}

export default OnepayPaymentSuccessPage;