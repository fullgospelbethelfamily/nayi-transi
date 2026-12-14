import { createClient } from '@supabase/supabase-js';

// Supabase project URL and public publishable key.
// A publishable key is designed for browser use; never put a service-role key here.
const url = 'https://hpcahtqblwaquicmohgw.supabase.co';
const key = 'sb_publishable_yhDTtlQc6zUqf6IbgVK2dw_ZxcCZT0n';

export const supabase = createClient(url, key, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});
export const money = (cents = 0) => new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR' }).format((Number(cents) || 0) / 100);
export const ready = () => supabase;
