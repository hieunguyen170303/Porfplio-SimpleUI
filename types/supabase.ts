// Auto-generate this file from your live schema with the Supabase CLI:
//   supabase gen types typescript --project-id <your-project-id> > types/supabase.ts
//
// Keeping a placeholder here so imports don't break before you run the command.
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: Record<string, unknown>;
    Views: Record<string, unknown>;
    Functions: Record<string, unknown>;
  };
}
