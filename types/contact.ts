export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
  is_read: boolean;
}

export interface ContactMessageInput {
  name: string;
  email: string;
  message: string;
}
