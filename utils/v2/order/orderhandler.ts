import { collection, addDoc, updateDoc, doc } from "firebase/firestore";
import { db } from "../../firebase";
import { saveClientId } from "@utils/clientId";

export const orderHandler = async (cartItems, orderID, customerID, billingDetails) => {

  const orgDocId = "20241118-1530-SaluniFashion-ReUp";
  const orderItemsRef = collection(db, 'organizations', orgDocId, 'order_items');
  const ordersRef = collection(db, 'organizations', orgDocId, 'orders');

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


  try {
    // Helper function to calculate discounted price
    const getDiscountedPrice = (item) => {
      const discountValue = Number(item.Discount) || 0;
      return discountValue > 0 ? item.Sales_Price - discountValue : item.Sales_Price;
    };

    // Calculate subtotal using discounted prices
    const subTotal = cartItems.reduce((total, item) => {
      const discountedPrice = getDiscountedPrice(item);
      return total + discountedPrice * item.quantity;
    }, 0);

    // Prepare order-level data
    const orderData = {
      Cust_Name: billingDetails.name,
      customerID: customerID,
      Cust_Phone: billingDetails.number,
      Cust_Phone2: billingDetails.secondaryNumber,
      Cust_Address1: billingDetails.address,
      Cust_Address2: billingDetails.city,
      Cust_Address3: billingDetails.postalCode,
      Cust_Email: billingDetails.email,
      orderAutoID: "",
      orderID: "Order-" + orderID,
      NetTotal: subTotal + 400,
      orderDate: new Date(),
      createdDate: getCurrentDateTime().date || "2024-07-10",
      createdTime: getCurrentDateTime().time || "15:55:47",
      currentStatus: "pending",
      tableName: "",
      note: "",
      subTotal: subTotal,
      ExtraDiscount: 0,
      ExtraDiscPercentage: 0,
      ServiceCharge: 400,
      ServiceChargePercentage: 0,
      Deleted: 0,
      UUID: "",
      OrderType: "web order",
      IsPaid: 0,
      ReasonRemark: "",
      ReasonCategory: "",
      parkNo: "",
      invoiceNo: "",
      deletedBy: "",
      rejectedBy: "",
      confirmedBy: "",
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

    // Create a new document in the 'orders' collection
    const orderRef = await addDoc(ordersRef, orderData);
    const orderDocRef = doc(db, ordersRef.path, orderRef.id);
    await updateDoc(orderDocRef, { orderAutoID: orderRef.id, UUID: orderRef.id });
    // Loop through each item in cartItems to create individual order items
    for (const [index, item] of cartItems.entries()) {
      const discountedPrice = getDiscountedPrice(item);
      
      const orderItemData = {
        orderAutoID: orderRef.id, // Link to main order
        orderID: "Order-" + orderID,
        lineOrder: index + 1,
        itemAutoID: item.Item_ID_Auto,
        itemID: item.Item_ID,
        itemName: `${item.Item_Name} (Size: ${item.selectedsize}, Color: ${item.selectedcolor})`,
        itemEngName: item.Item_Eng_Name || "", // Assuming optional English name
        quantity: item.quantity,
        UUID: orderRef.id,
        salePrice: discountedPrice,
        lineTotal: discountedPrice * item.quantity,
        remark: "",
        Deleted: 0,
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

      // Add each order item to a sub-collection within the order
      await addDoc(orderItemsRef, orderItemData);
    }
    try {
      await saveClientId('orders')
      await saveClientId('order_items')
      console.log("client ids saved for orders and orderItems")
    } catch (err) {
      console.log("Client Ids were not saved", err)
    }

    console.log("Order and order items saved successfully");
  } catch (error) {
    console.error("Error saving order:", error);
  }
};
