export const mintPaymentGateway = async (onlinePaymentData: any, paymentID: number) => {
    console.log("Navigation to payment gateway portal", "Got payment ID", paymentID);

    const requestBody = {
        ...onlinePaymentData,
        orderId: paymentID,
    };

    console.log("Request body being sent to mint:", requestBody); // Log the request body

    try {
        const response = await fetch('/api/mint', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody),
        });

        // Log raw response text
        const data = await response.json();
        console.log('Raw Response:', data);
        if (data) {
            // Store payment ID for failure handling
            localStorage.setItem('pendingPaymentId', paymentID.toString());
            
            // Redirect to the URL returned in the API response
            console.log(data)
            // window.location.href = data;
        } else {
            console.error('URL is missing in the response:', data);
            
            // Clear cart on URL error
            localStorage.removeItem("Items");
            localStorage.removeItem("BillingDetails");
            
            // Notify parent window of payment failure
            if (window.parent) {
                window.parent.postMessage({ type: 'PAYMENT_FAILED', error: 'Missing redirect URL' }, '*');
            }
        }

    } catch (error) {
        console.error('Network error:', error);
        
        // Clear cart on network error
        localStorage.removeItem("Items");
        localStorage.removeItem("BillingDetails");
        
        // Notify parent window of payment failure
        if (window.parent) {
            window.parent.postMessage({ type: 'PAYMENT_FAILED', error }, '*');
        }
    }
};
