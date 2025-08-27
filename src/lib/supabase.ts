import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Create a fallback client if environment variables are missing
let supabase;

if (supabaseUrl && supabaseAnonKey) {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
} else {
  // Create a mock client for development/demo purposes
  console.warn('Supabase environment variables not found. Using mock client.');
  supabase = {
    from: () => ({
      insert: () => Promise.resolve({ data: null, error: null }),
      select: () => Promise.resolve({ data: [], error: null }),
    }),
  } as any;
}

export { supabase };

// Types for our consultation form
export interface ConsultationRequest {
  name: string;
  email: string;
  selected_service: string;
  company_name: string;
  problems: string;
  additional_info?: string;
}

export interface ConsultationRecord extends ConsultationRequest {
  id: string;
  status: string;
  created_at: string;
}