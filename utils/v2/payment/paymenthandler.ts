import { collection, addDoc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { saveClientId } from "@utils/clientId";
// create a function and passed the required parameters

export const paymenthandler = async (onlinePaymentData: any, paymentID: any, orderID: any, customerID: any , paymentMethod:any) => {

  function getCurrentDateTime() {
    const now = new Date();

    // Format the date as YYYY-MM-DD
    const date = now.toISOString().split('T')[0]; // Extracts date part from ISO string

    // Format the time as HH:MM:SS
    const time = now.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    return { date, time };
  }

  const new_payment_Method = paymentMethod === 'cod' ? "Web: COD" : "Not Paid - " + paymentMethod

  const paymentData = {
    Payment_ID: "Payment-" + paymentID,
    Payment_CallBack: paymentID,
    Bill_Total: onlinePaymentData.amount || 13035,
    Cust_ID: customerID,
    Payment_Method: new_payment_Method || "Web: COD",
    Status: paymentMethod === 'cod' ? "PAID" : "PENDING",
    Tax: onlinePaymentData.tax || "0",
    Location: onlinePaymentData.location || "Orders",
    Terminal: onlinePaymentData.terminal || "Online-Portal",       //implement the payment object for firestore
    Email: onlinePaymentData.customer_email || 'No email',
    Time: getCurrentDateTime().time || "15:55:47",
    Date: getCurrentDateTime().date || "2024-07-10",
    Change_Amount: onlinePaymentData.changeAmount || 0,
    Due_Amount: onlinePaymentData.dueAmount || 0,
    Paid_Amount: onlinePaymentData.amount || 13035,
    BankName: onlinePaymentData.bankName || "",
    CardCharges: onlinePaymentData.cardCharges || 0,
    CardCheqNumber: onlinePaymentData.cardCheqNumber || "",
    CardType: onlinePaymentData.cardType || "",
    CashDrawerStatus: onlinePaymentData.cashDrawerStatus || 1,
    CheqDate: onlinePaymentData.cheqDate || "",
    Deleted: onlinePaymentData.deleted || 0,
    InvBill_No: "Order-" + orderID,
    Note: onlinePaymentData.note || "",
    UUID: onlinePaymentData.uuid || "03e6b735-b6e1-4759-8323-6017b2e4af3e",
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    H1: 0,
    H2: 0,
    N: 0,
    J: 0,
    T1: 0,
    T2: 0,
    T3: 0,
    T4: 0,
  };
  savePaymentHandler(paymentData)


}

// save a=oayment data with updated values

const savePaymentHandler = async (paymentData) => {
  try {
    const orgDocId = "20241118-1530-SaluniFashion-ReUp";
    const paymentDocRef = collection(db, 'organizations', orgDocId, 'payments');

    const docRef = await addDoc(paymentDocRef, {
      ...paymentData,
      UUID: '',
    })

    await updateDoc(docRef, { UUID: docRef.id });

    console.log("Payment data saved sucessfully with incremented payment ID", paymentData);
    try {
      await saveClientId('payments')
      console.log("payment client ids saved success")
    }
    catch (err) {
      console.log("Payment client ids not saved", err)
    }
  } catch (error) {
    console.log("Error saving payment data:", error)
  }

};