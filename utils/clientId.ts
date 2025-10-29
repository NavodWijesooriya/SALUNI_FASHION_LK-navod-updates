import { collection, getDocs, doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "@utils/firebase";

export const saveClientId = async (table: string) => {
  const orgDocId = "20241118-1530-SaluniFashion-ReUp";
  const clientIdListRef = collection(db, 'organizations', orgDocId, 'ClientID_List');
  const targetDocRef = doc(db, 'organizations', orgDocId, 'sync_metadata', table);

  const clientIdSnapshot = await getDocs(clientIdListRef);
  if (clientIdSnapshot.empty) {
    console.log("No client ID data found.");
    return { message: "No data found", copiedCount: 0, skippedCount: 0 };
  }

  const clientIdData = clientIdSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

  const targetDocSnap = await getDoc(targetDocRef);
  let unsyncedClients: string[] = [];

  if (targetDocSnap.exists()) {
    const data = targetDocSnap.data();
    unsyncedClients = data?.unsynced_clients || [];
  } else {
    console.warn(`Target document ${table} does not exist. Creating a new one.`);
  }

  const existingSet = new Set(unsyncedClients);
  const missingClients = clientIdData.filter(client => !existingSet.has(client.id));
  const updatedUnsynced = [...unsyncedClients, ...missingClients.map(client => client.id)];

  await setDoc(targetDocRef, {
    ...targetDocSnap.data(),
    unsynced_clients: updatedUnsynced,
  });

  return {
    message: "Unsynced client IDs updated successfully.",
    copiedCount: missingClients.length,
    skippedCount: clientIdData.length - missingClients.length,
  };
};
