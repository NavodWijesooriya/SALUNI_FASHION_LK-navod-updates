'use client';
import React, { useEffect } from 'react';
import MainLayout from "@components/layout/MainLayout";
import Link from 'next/link';
import { XCircleIcon } from 'lucide-react';

const OnepayPaymentFailedPage = () => {
    useEffect(() => {
        // Clear cart when payment fails
        localStorage.removeItem("Items");
        localStorage.removeItem("BillingDetails");
        
        // Notify parent window if in iframe
        if (window.parent && window.parent !== window) {
            window.parent.postMessage({ type: 'PAYMENT_FAILED' }, '*');
        }
    }, []);

    return (
        <MainLayout>
            <div className="min-h-screen flex items-center justify-center bg-base-200 p-4">
                <div className="card w-96 bg-base-100 shadow-xl">
                    <div className="card-body items-center text-center">
                        <XCircleIcon className="text-error w-24 h-24 mb-4"/>

                        <h1 className="card-title text-error mb-4">Payment Failed</h1>

                        <p className="text-base-content mb-6">
                            We&apos;re sorry, but there was an issue processing your payment.
                            Your cart has been cleared. Please try again or contact support.
                        </p>

                        <div className="card-actions justify-center">
                            <Link href="/" className="btn btn-primary">
                                Back To Home
                            </Link>
                            <Link href="/contact" className="btn btn-primary">
                                Contact Support
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}

export default OnepayPaymentFailedPage;
