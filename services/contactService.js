import { supabase } from './supabaseClient';

/**
 * Insert a contact message. RLS only allows `insert`, so this is safe to
 * call directly from the client.
 */
export async function sendMessage({ name, email, message }) {
  const { error } = await supabase
    .from('contact_messages')
    .insert({ name, email, message });

  if (error) throw error;
}
