// Đăng nhập và đồng bộ. Xóa giá trị hai dòng dưới thì web vẫn chạy, tiến độ chỉ nằm trên máy này.
// Khóa publishable được phép công khai: dữ liệu được bảo vệ bằng RLS trong supabase.sql.
const URL_ = 'https://tvnfqsfuqmaroxeqwcjf.supabase.co';
const KEY = 'sb_publishable_juoyPh2tSWvrZ2I4ZE4ToQ_q141YvL1';
import { merge } from './logic.js';

export const enabled = Boolean(URL_ && KEY);
export let user = null;
let client;

export async function init(onChange) {
  if (!enabled) return;
  const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
  client = createClient(URL_, KEY);
  user = (await client.auth.getSession()).data.session?.user ?? null;
  client.auth.onAuthStateChange((_e, s) => { user = s?.user ?? null; setTimeout(onChange); });
}

const must = ({ data, error }) => { if (error) throw error; return data; };
export const signIn = async (email, password) => must(await client.auth.signInWithPassword({ email, password }));
export const signUp = async (email, password) => must(await client.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname } }));
export const signOut = async () => must(await client.auth.signOut());

// shortcut: hai thiết bị ghi đúng cùng một giây thì lần đồng bộ sau mới gộp đủ; chuyển sang hàm SQL nếu có nhiều người dùng.
export async function sync(getState) {
  const row = must(await client.from('progress').select('data').eq('user_id', user.id).maybeSingle());
  const merged = merge(getState(), row?.data);
  must(await client.from('progress').upsert({ user_id: user.id, data: merged, updated_at: new Date().toISOString() }));
  return merged;
}
