// Đăng nhập và đồng bộ.
// Khóa publishable được phép công khai: dữ liệu được bảo vệ bằng RLS trong supabase.sql.
const URL_ = 'https://jzzthuntrxilwcadclhn.supabase.co';
const KEY = 'sb_publishable_1ttDRR-0sgNccls_A_5hag_xSBWtNtg';
import { merge } from './logic.js';

export let user = null;
let client;
let changed;
let ready;

async function open() {
  const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
  client = createClient(URL_, KEY);
  user = (await client.auth.getSession()).data.session?.user ?? null;
  client.auth.onAuthStateChange((_e, s) => { user = s?.user ?? null; setTimeout(changed); });
}
const connect = () => (ready ??= open().catch((e) => { ready = null; throw e; }));

// Chỉ tải thư viện khi máy này đã đăng nhập hoặc vừa mở link xác nhận trong email.
export async function init(onChange) {
  changed = onChange;
  if (localStorage.getItem(`sb-${new URL(URL_).hostname.split('.')[0]}-auth-token`) || /access_token=|error=/.test(location.hash)) await connect();
}

const must = ({ data, error }) => { if (error) throw error; return data; };
export const signIn = async (email, password) => { await connect(); return must(await client.auth.signInWithPassword({ email, password })); };
export const signUp = async (email, password) => { await connect(); return must(await client.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname } })); };
// Đăng nhập lại bằng mật khẩu cũ trước, để người mượn máy đang mở sẵn tài khoản không đổi được mật khẩu.
export const changePassword = async (current, password) => {
  must(await client.auth.signInWithPassword({ email: user.email, password: current }));
  must(await client.auth.updateUser({ password }));
};
export const signOut = async () => must(await client.auth.signOut());

// shortcut: hai thiết bị ghi đúng cùng một giây thì lần đồng bộ sau mới gộp đủ; chuyển sang hàm SQL nếu có nhiều người dùng.
export async function sync(getState) {
  const row = must(await client.from('progress').select('data').eq('user_id', user.id).maybeSingle());
  const merged = merge(getState(), row?.data);
  must(await client.from('progress').upsert({ user_id: user.id, data: merged, updated_at: new Date().toISOString() }));
  return merged;
}
