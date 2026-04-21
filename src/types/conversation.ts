export type Channel = "whatsapp" | "instagram" | "facebook";
export type ConversationStatus = "open" | "pending" | "closed";

export interface Contact {
  id: string;
  name: string | null;
  phone: string | null;
  instagram_id: string | null;
  facebook_id: string | null;
  organization_id: string;
  created_at: string;
}

export interface Conversation {
  id: string;
  organization_id: string;
  contact_id: string;
  assigned_to: string | null;
  channel: Channel;
  status: ConversationStatus;
  last_message_at: string | null;
  created_at: string;
  contact?: Contact;
  last_message?: string | null;
}
