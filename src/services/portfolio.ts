import {
  addDoc,
  collection,
  getDocs,
  deleteDoc,
  doc,
  query,
  where,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

export async function addHolding(uid: string, holding: any) {
  return await addDoc(collection(db, "holdings"), {
    uid,
    ...holding,
    createdAt: new Date(),
  });
}

export async function getHoldings(uid: string) {
  const q = query(
    collection(db, "holdings"),
    where("uid", "==", uid)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }));
}

export async function deleteHolding(id: string) {
  await deleteDoc(doc(db, "holdings", id));
}