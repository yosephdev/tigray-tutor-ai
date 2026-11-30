import {
  addDoc,
  collection,
  doc,
  getDocs,
  increment,
  limit,
  orderBy,
  query,
  setDoc,
} from "firebase/firestore";

import { firestore, type Message } from "@/lib/firebase";

// Chat history lives at users/{uid}/messages and is written by the signed-in
// student's own browser. firestore.rules only allows each student to read and
// add their own messages, and only lets points go up by one at a time.

type StoredMessage = Pick<Message, "content" | "isUser" | "timestamp" | "type">;

const messagesOf = (uid: string) => collection(firestore, "users", uid, "messages");

export async function loadChatHistory(uid: string, max = 100): Promise<Message[]> {
  const snapshot = await getDocs(query(messagesOf(uid), orderBy("timestamp", "desc"), limit(max)));
  return snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as StoredMessage) })).reverse();
}

export async function saveChatMessage(uid: string, message: StoredMessage) {
  await addDoc(messagesOf(uid), {
    content: message.content.slice(0, 20000),
    isUser: message.isUser,
    timestamp: message.timestamp,
    type: message.type,
  });
}

export async function awardPoint(uid: string) {
  await setDoc(doc(firestore, "users", uid), { points: increment(1) }, { merge: true });
}
