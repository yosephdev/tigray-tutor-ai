import { getAdminDb } from "./firebase-admin";

export interface StoredChatMessage {
  content: string;
  isUser: boolean;
  timestamp: number;
  type: "text" | "image";
}

// Chat history lives in Firestore at users/{uid}/messages. (The project has no
// Realtime Database URL configured, so the old RTDB storage always failed.)
class ChatService {
  private messages(userId: string) {
    return getAdminDb().collection("users").doc(userId).collection("messages");
  }

  async saveMessage(userId: string, message: StoredChatMessage) {
    await this.messages(userId).add(message);
  }

  async getMessages(userId: string, limit = 100) {
    const snapshot = await this.messages(userId).orderBy("timestamp", "desc").limit(limit).get();
    return snapshot.docs
      .map((doc) => ({ id: doc.id, ...(doc.data() as StoredChatMessage) }))
      .reverse();
  }
}

export const chatService = new ChatService();
