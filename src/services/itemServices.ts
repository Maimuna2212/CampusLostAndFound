// services/itemService.ts
import {
  addDoc, // Add a new document to a collection
  collection, // Get a reference to a collection
  deleteDoc, // Delete a document from a collection
  doc, // Get a reference to a specific document
  onSnapshot, // Listen for real-time updates to a collection or document
  orderBy, // Order the results of a query
  query, // Create a query against a collection
  serverTimestamp, // Generate a server-side timestamp
  Timestamp, // Represents a point in time with nanosecond precision
  Unsubscribe, // Represents a function that can be called to unsubscribe from a listener
  updateDoc, // Update an existing document in a collection
} from "firebase/firestore"; // Import Firestore functions for database operations
import { db } from "../config/firebaseConfig"; // Import the Firestore database instance from the Firebase configuration file

export type ItemStatus = "Lost" | "Found"; // Define a type for the status of an item, which can be either "Lost" or "Found"

export interface ItemInput {
  title: string;
  location: string;
  contact: string;
  status: ItemStatus;
} // Define an interface for the input data required to create or update a lost/found item, including title, location, contact information, and status

export interface LostFoundItem extends ItemInput {
  id: string;
  createdAt?: Timestamp | null;
} // Define an interface for a lost/found item that extends the ItemInput interface, adding an id property and an optional createdAt timestamp

const COLLECTION_NAME = "lost_items"; // Define a constant for the name of the Firestore collection where lost/found items will be stored
const itemsCollectionRef = collection(db, COLLECTION_NAME); // Get a reference to the "lost_items" collection in Firestore using the database instance

/**
 * CREATE: Add a new lost/found item to Firestore
 */
export const addItem = async ({
  title,
  location,
  contact,
  status,
}: ItemInput): Promise<string> => {
  const docRef = await addDoc(itemsCollectionRef, {
    title: title.trim(),
    location: location.trim(),
    contact: contact.trim(),
    status: status || "Lost",
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}; // Add a new document to the "lost_items" collection in Firestore with the provided item details, including title, location, contact information, status, and a server-generated timestamp. Return the ID of the newly created document.

/**
 * READ (Real-Time): Listen for live updates from Firestore
 */
export const subscribeToItems = (
  onData: (items: LostFoundItem[]) => void,
  onError?: (error: Error) => void
): Unsubscribe => {
  const q = query(itemsCollectionRef, orderBy("createdAt", "desc"));

  return onSnapshot(
    q,
    (snapshot) => {
      const itemsList: LostFoundItem[] = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...(docSnap.data() as Omit<LostFoundItem, "id">),
      }));
      onData(itemsList);
    },
    (error) => {
      if (onError) onError(error);
    }
  );
}; // Set up a real-time listener for changes in the "lost_items" collection in Firestore, ordered by the createdAt timestamp in descending order. When data changes, call the onData callback with the updated list of items. If an error occurs, call the onError callback if provided.

/**
 * UPDATE (Full Edit): Update an existing item's details
 */
export const updateItem = async (
  id: string,
  { title, location, contact, status }: ItemInput
): Promise<void> => {
  const itemDocRef = doc(db, COLLECTION_NAME, id);
  await updateDoc(itemDocRef, {
    title: title.trim(),
    location: location.trim(),
    contact: contact.trim(),
    status,
  });
}; // Update an existing document in the "lost_items" collection in Firestore with the provided item details, including title, location, contact information, and status. The document is identified by its ID.

/**
 * UPDATE (Quick Toggle): Switch status between "Lost" and "Found"
 */
export const toggleItemStatus = async (
  id: string,
  currentStatus: ItemStatus
): Promise<void> => {
  const itemDocRef = doc(db, COLLECTION_NAME, id);
  const nextStatus: ItemStatus = currentStatus === "Lost" ? "Found" : "Lost";
  await updateDoc(itemDocRef, {
    status: nextStatus,
  });
};

/**
 * DELETE: Permanently remove an item document from Firestore
 */
export const deleteItem = async (id: string): Promise<void> => {
  const itemDocRef = doc(db, COLLECTION_NAME, id);
  await deleteDoc(itemDocRef);
}; // Permanently delete a document from the "lost_items" collection in Firestore, identified by its ID.