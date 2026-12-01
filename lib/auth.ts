import 'server-only';
import { cookies } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';
import { redirect } from 'next/navigation';

const cookieName = 'sopetran_admin';
function key() { const secret = process.env.ADMIN_SESSION_SECRET; if (!secret || secret.length < 32) throw new Error('ADMIN_SESSION_SECRET debe tener al menos 32 caracteres'); return new TextEncoder().encode(secret); }
export async function hasSession() {
  try { const token = (await cookies()).get(cookieName)?.value; if (!token) return false; const { payload } = await jwtVerify(token, key(), { algorithms: ['HS256'], issuer: 'sopetran-admin', audience: 'sopetran-panel' }); return payload.sub === 'admin'; } catch { return false; }
}
export async function requireAdmin() { if (!await hasSession()) redirect('/admin/ingresar'); }
export async function createSession() {
  const token = await new SignJWT({}).setProtectedHeader({ alg: 'HS256' }).setSubject('admin').setIssuer('sopetran-admin').setAudience('sopetran-panel').setIssuedAt().setExpirationTime('8h').sign(key());
  (await cookies()).set(cookieName, token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', maxAge: 8 * 60 * 60 });
}
export async function clearSession() { (await cookies()).delete(cookieName); }
