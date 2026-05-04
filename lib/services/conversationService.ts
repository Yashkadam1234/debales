// lib/services/conversationService.ts

import { Conversation } from "@/lib/models/Conversation";
import { Message } from "@/lib/models/Message";

export async function getConversations(projectId: string, userId: string) {
  return Conversation.find({ projectId, userId });
}

export async function createConversation(data: any) {
  return Conversation.create(data);
}

export async function getMessages(conversationId: string) {
  return Message.find({ conversationId });
}