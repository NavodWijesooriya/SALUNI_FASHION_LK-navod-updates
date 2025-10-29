import {NextResponse} from 'next/server';

// Reusable headers function
function getHeaders() {
    return {
        Authorization: `Token 0af394cfb59ca9827e8fbf7b6473746d1c9cdad6`,
        'Content-Type': 'application/json',
    };
}

export async function POST(req: Request, res: Response) {
    try {
        // Transaction data payload
        const transactionData = {
            merchant_id: 'sb0001',
            order_id: '24356',
            total_price: '100',
            discount: '0',
            customer_id: 890909,
            customer_email: 'example@gmail.com',
            customer_telephone: '0704894572',
            delivery_street: '8, chatham st, colombo-2',
            ip: '172.198.1.1',
            x_forwarded_for: '172.198.1.1',
            delivery_region: 'colombo',
            delivery_postcode: '00600',
            cart_created_date: '2019-10-09T09:10:55Z',
            cart_updated_date: '2019-10-09T09:10:55Z',
            products: [
                {
                    name: 'Bvlgari Man Black Cologne (EDT) 30ml For Him',
                    product_id: '39869',
                    sku: 'small',
                    quantity: 1,
                    unit_price: 2090,
                    discount: 0,
                    created_date: '2019-10-09T09:10:55Z',
                    updated_date: '2019-10-09T09:10:55Z',
                },
                {
                    name: 'White sleeveless dress',
                    product_id: '33468',
                    sku: 'medium',
                    quantity: 1,
                    unit_price: 2790,
                    discount: 0,
                    created_date: '2019-10-09T09:10:55Z',
                    updated_date: '2019-10-09T09:10:55Z',
                },
            ],
            debug: true,
            success_url: 'https://salunifashion.lk/api/callback',
            fail_url: 'https://salunifashion.lk/payment/failed',
        };

        const url = 'https://dev.mintpay.lk/user-order/api/';

        // Sending the request with fetch
        const response = await fetch(url, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(transactionData),
        });

        const responseData = await response.json(); // Parse JSON response

        // Check if the request was successful and extract the purchase_id
        if (response.ok && responseData.data) {

            console.log(responseData.data);
            const formData = new FormData();
            formData.append('purchase_id', responseData.data);
            // Create the form element
            const responseTwo = await fetch('https://dev.mintpay.lk/user-order/login/', {
                method: 'POST',
                body: formData,
            });
            const responseTwoData = await responseTwo.json(); // Assuming the second response is text or JSON
            console.log(responseTwoData);
            return NextResponse.json(
                {
                    success: true,
                    message: 'Transaction created successfully',
                    data: responseData,
                },
                {status: response.status}
            );
        } else {
            return NextResponse.json(
                {
                    success: false,
                    message: 'Failed to create transaction',
                    data: responseData,
                },
                {status: response.status}
            );
        }
    } catch (error) {
        // Log error for better debugging
        console.error('Error occurred:', error.message || error);
        return NextResponse.json(
            {success: false, error: 'An error occurred', details: error.message || error},
            {status: 500}
        );
    }
}
