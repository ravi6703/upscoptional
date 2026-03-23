import { createClient } from '@supabase/supabase-js';
const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
export const supabase = url && key ? createClient(url, key) : null;
export async function createSession(data: Record<string, unknown>) {
  if (!supabase) return null;
  const { data: row } = await supabase.from('sessions').insert(data).select('id').single();
  return row;
}
export async function updateSession(sid: string, u: Record<string, unknown>) {
  if (!supabase) return;
  await supabase.from('sessions').update({ ...u, updated_at: new Date().toISOString() }).eq('id', sid);
}
export async function trackAction(sid: string, subject: string, action: string, extra?: string) {
  if (!supabase) return;
  await supabase.from('events').insert({ session_id: sid, event_type: action, subject_id: subject, data: extra ? { value: extra } : {} });
}
