export const paymentGateway = async (onlinePaymentData:any, paymentID: number) => {
    console.log("Navigating to online portal...");

    // Prepare the request body
    const requestBody = {
        ...onlinePaymentData,
        additional_data: paymentID,
    };

    console.log("Request body being sent to one pay:", requestBody); // Log the request body

    try {
        const response = await fetch('/api/onepay', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody),
        });

        const data = await response.json();

        if (data?.data?.gateway?.redirect_url) {
            console.log('Payment gateway redirect:', data);
            
            // Store payment ID for failure handling
            localStorage.setItem('pendingPaymentId', paymentID.toString());
            
            // Clear cart on successful payment initiation
            localStorage.removeItem("Items");
            localStorage.removeItem("BillingDetails");
            
            // Redirect to payment gateway
            window.location.href = data.data.gateway.redirect_url;
        } else {
            console.error('Payment gateway error:', data);
            
            // Clear cart on gateway error
            localStorage.removeItem("Items");
            localStorage.removeItem("BillingDetails");
            
            // Notify parent window of payment failure
            if (window.parent) {
                window.parent.postMessage({ type: 'PAYMENT_FAILED', data }, '*');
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
