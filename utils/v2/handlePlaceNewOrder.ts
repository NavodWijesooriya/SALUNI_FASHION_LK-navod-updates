import { customerHandler } from './customer/customerhandler';
import { customerIdHandler } from './customer/customerIdHandler';
import { orderIdHandler } from './order/orderIdHandler';
import { orderHandler } from './order/orderhandler';
import { orderIdIncrement } from './order/orderIdIncrement';
import { paymentIdHandler } from './payment/paymentIdHandler';
import { paymenthandler } from './payment/paymenthandler';
import { paymentIdIncrement } from './payment/paymentIdIncrement';
import { paymentGateway } from './payment/paymentGateway';
import { kokoPaymentGateway} from "@utils/v2/payment/kokoPaymentGateway";
import {mintPaymentGateway} from "@utils/v2/payment/mintPaymentGateway";

export const handlePlaceNewOrder = async (billingDetails:any, cartItems:any, onlinePaymentData:any, paymentMethod:any, kokoOnlinePaymentData:any) => {

    let orderID;
    let paymentID;
    const result = {
        success: true,
        message: "",
    };

    try {

        const isBillingDetailsComplete = () => {
            return (
                billingDetails.name.trim() !== '' &&
                billingDetails.email.trim() !== '' &&
                billingDetails.address.trim() !== '' &&
                billingDetails.city.trim() !== '' &&
                billingDetails.postalCode.trim() !== '' &&
                billingDetails.number !== 0,
                billingDetails.secondaryNumber !== 0
            );
        };

        if (!isBillingDetailsComplete()) {
            result.success = false;
            result.message = "Billing details are incomplete. Please check and try again."; // Error message
            return result; // Return the error status/message
        }else {

            const MAX_RETRIES = 10; // Maximum number of retries
            const RETRY_DELAY = 2000; // Delay between retries in milliseconds

            let retries = 0;
            let customerID = null;
            await customerHandler(billingDetails);
            while (customerID === null && retries < MAX_RETRIES) {
                console.log("Customer not registered, waiting for registration to complete...");
                customerID = await customerIdHandler(billingDetails); // Check if the customer has been registered

                if (customerID === null) {
                    retries++;
                    console.log(`Retry attempt ${retries}...`);
                    await new Promise(resolve => setTimeout(resolve, RETRY_DELAY)); // Wait before retrying
                }
            }
            if (customerID === null) {

                console.log("Customer not registered wait until registering process is done");


            }else {
            orderID = await orderIdHandler();
            paymentID = await paymentIdHandler();

            console.log(customerID);
            console.log(orderID);
            console.log(paymentID);
            console.log(cartItems);
            console.log('payment data', onlinePaymentData);
            console.log(billingDetails);

            // then conditionally call the functions according to the payment types


            if (paymentMethod === 'cod') {
                await orderHandler(cartItems, orderID, customerID, billingDetails);
                await paymenthandler(onlinePaymentData, paymentID, orderID, customerID , paymentMethod); // call back will update with string adding "Payment-"
                await orderIdIncrement(orderID);
                await paymentIdIncrement(paymentID);
                console.log("All ids are incremented proceed with cash on delivery");

            } else if (paymentMethod === "gateway") {
                await orderHandler(cartItems, orderID, customerID, billingDetails);
                await paymenthandler(onlinePaymentData, paymentID, orderID, customerID , paymentMethod);
                await paymentGateway(onlinePaymentData, paymentID);
                await orderIdIncrement(orderID);
                await paymentIdIncrement(paymentID);
                console.log("All ids are incremented one pay payment runs smoothly");

            } else if (paymentMethod === "koko") {
                // console.log("koko" , orderID);
                await orderHandler(cartItems, orderID, customerID, billingDetails);
                await paymenthandler(onlinePaymentData, paymentID, orderID, customerID , paymentMethod);
                await kokoPaymentGateway(kokoOnlinePaymentData, paymentID);
                await orderIdIncrement(orderID);
                await paymentIdIncrement(paymentID);
                console.log("All ids are incremented koko payment runs smoothly");
            } else if (paymentMethod === "mint") {
                await  orderHandler(cartItems, orderID, customerID, billingDetails);
                await paymenthandler(onlinePaymentData, paymentID, orderID, customerID ,paymentMethod);
                console.log("User select the mint payment gateway");
                await mintPaymentGateway(onlinePaymentData, paymentID);
                await orderIdIncrement(orderID);
                await paymentIdIncrement(paymentID);
                console.log("All ids are incremented mint payment runs smoothly");
            } else {
                console.log("User select the invalid payment gateway");

            }
        }
        }
    } catch (error) {
            console.log("Error while processing orders", error);
        return result;
    } finally {

    }
    return result;
}