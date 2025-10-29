import { collection, addDoc, updateDoc, where, query, getDocs, doc } from "firebase/firestore";
import { db } from "../../firebase";
const orgDocId = "20241118-1530-SaluniFashion-ReUp";
import { saveClientId } from "@utils/clientId";

export const onlineSavePaymentData = async (paymentData: { additional_data: string }, paymentType: string) => {


  // Reference to the payments collection
  const paymentDocRef = collection(db, 'organizations', orgDocId, 'payments');
  console.log("Payment_ID", paymentData.additional_data, paymentType)
  // Query to find the document by Payment_ID
  const paymentDataId = Number(paymentData.additional_data);
  const paymentIdWithName = "Payment-" + paymentDataId
  const q = query(paymentDocRef, where("Payment_ID", "==", paymentIdWithName));

  const querySnapshotPayment = await getDocs(q);
  await saveClientId('payments');

  if (!querySnapshotPayment.empty) {
    // Get the document reference of the first matching document
    const docRef = querySnapshotPayment.docs[0].ref;

    // Update the document with successful payment status
    await updateDoc(docRef, {
      Payment_Method: paymentType,
      Status: "PAID",
      1: 0,
      2: 0,
      3: 0,
      4: 0
    });

    console.log('Saving payment data:', paymentData);
    console.log('Payment data updated successfully.');
  } else {
    console.error("No matching payment document founded.");

  }
};
export const onlineKokoSavePaymentData = async (kokoPaymentData: { orderId: number }, paymentType: string) => {

  const payID = Number(kokoPaymentData.orderId);
  // Reference to the payments collection
  const paymentDocRef = collection(db, 'organizations', orgDocId, 'payments');
  const orderDocRef = collection(db, 'organizations', orgDocId, 'orders')
  console.log("Payment_ID", payID, paymentType)
  const paymentIdWithName = "Payment-" + payID
  // Query to find the document by Payment_ID
  const q = query(paymentDocRef, where("Payment_ID", "==", paymentIdWithName));
  const querySnapshotPayment = await getDocs(q);
  await saveClientId('payments');
  if (!querySnapshotPayment.empty) {
    const paymentDoc = querySnapshotPayment.docs[0];
    const paymentData = paymentDoc.data();
    const orderId = paymentData?.InvBill_No;

    // Get the document reference of the first matching document
    const docRef = querySnapshotPayment.docs[0].ref;

    // Update the document with successful payment status
    await updateDoc(docRef, {
      Payment_Method: paymentType,
      Status: "PAID",
      1: 0,
      2: 0,
      3: 0,
      4: 0
    });

    console.log('Saving payment data:', kokoPaymentData);
    console.log('Payment data updated successfully.');

    const orderQuery = query(orderDocRef, where("orderID", "==", orderId));
    const querySnapshotOrder = await getDocs(orderQuery);

    if (!querySnapshotOrder.empty) {
      // Get the document reference of the first matching document
      const orderDoc = querySnapshotOrder.docs[0];

      // Update the is_paid field in the orders collection
      await updateDoc(orderDoc.ref, { IsPaid: 1 });

      console.log('Order document updated successfully.');
    } else {
      console.error("No matching order document found.");
    }



  } else {
    console.error("No matching payment document founded.");

  }
};
export const onlineFailedPaymentData = async (paymentData: { additional_data: string }, paymentType: string) => {
  // Reference to the payments collection
  const paymentDocRef = collection(db, 'organizations', orgDocId, 'payments');
  console.log("Failed Payment_ID", paymentData.additional_data, paymentType)

  // Query to find the document by Payment_ID
  const paymentDataId = Number(paymentData.additional_data);
  const paymentIdWithName = "Payment-" + paymentDataId
  const q = query(paymentDocRef, where("Payment_ID", "==", paymentIdWithName));
  const querySnapshotPayment = await getDocs(q);

  if (!querySnapshotPayment.empty) {
    // Get the document reference of the first matching document
    const docRef = querySnapshotPayment.docs[0].ref;

    // Update the document with failed payment status
    await updateDoc(docRef, {
      Payment_Method: paymentType,
      Status: "FAILED"
    });

    console.log('Failed payment data updated successfully.');
    return { success: false, paymentId: paymentDataId };
  } else {
    console.error("No matching payment document found for failed payment.");
    return { success: false, paymentId: null };
  }
};

export const onlineKokoFailedPaymentData = async (kokoPaymentData: { orderId: number }, paymentType: string) => {
  const payID = Number(kokoPaymentData.orderId);
  // Reference to the payments collection
  const paymentDocRef = collection(db, 'organizations', orgDocId, 'payments');
  console.log("Failed Payment_ID", payID, paymentType)
  const paymentIdWithName = "Payment-" + payID

  // Query to find the document by Payment_ID
  const q = query(paymentDocRef, where("Payment_ID", "==", paymentIdWithName));
  const querySnapshotPayment = await getDocs(q);

  if (!querySnapshotPayment.empty) {
    // Get the document reference of the first matching document
    const docRef = querySnapshotPayment.docs[0].ref;

    // Update the document with failed payment status
    await updateDoc(docRef, {
      Payment_Method: paymentType,
      Status: "FAILED"
    });

    console.log('Failed Koko payment data updated successfully.');
    return { success: false, paymentId: payID };
  } else {
    console.error("No matching payment document found for failed Koko payment.");
    return { success: false, paymentId: null };
  }
};
