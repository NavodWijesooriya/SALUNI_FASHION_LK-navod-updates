export const kokoPaymentGateway = async (kokoOnlinePaymentData: any , paymentID: number ) => {
    console.log( "Navigation to koko payment gateway portal  ","Got payment ID" , paymentID);

    const requestBody = {
        ...kokoOnlinePaymentData,
        orderId: paymentID,
    };

    console.log("Request body being sent to backend:", requestBody); // Log the request body

    try {
        const response = await fetch('/api/koko', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody),
        });

        const data = await response.json(); // Parse the response as JSON

        if (data) {
            // Access the data returned by the API
            console.log('Payment success:', data);
            
            // Store payment ID for failure handling
            localStorage.setItem('pendingPaymentId', paymentID.toString());
            
            // Clear cart on successful payment initiation
            localStorage.removeItem("Items");
            localStorage.removeItem("BillingDetails");
            
            if (data) {
 // Redirect to the URL returned in the API response
                window.location.href = data;
            } else {
                console.error('URL is missing in the response:', data);
                
                // Notify parent window of payment failure
                if (window.parent) {
                    window.parent.postMessage({ type: 'PAYMENT_FAILED', error: 'Missing redirect URL' }, '*');
                }
            }
        } else {
            console.error('Payment error: No data returned', data);
            
            // Clear cart on payment error
            localStorage.removeItem("Items");
            localStorage.removeItem("BillingDetails");
            
            // Notify parent window of payment failure
            if (window.parent) {
                window.parent.postMessage({ type: 'PAYMENT_FAILED', error: 'No data returned' }, '*');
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

}