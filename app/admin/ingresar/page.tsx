import Link from 'next/link';
import Icon from '../../Icon';
import { redirect } from 'next/navigation';
import { hasSession } from '../../../lib/auth';
import { databaseConfigured } from '../../../lib/db';
import { login } from '../actions';

export default async function LoginPage({searchParams}:{searchParams:Promise<{error?:string}>}) {
  if (await hasSession()) redirect('/admin');
  const {error} = await searchParams;
  const configured = databaseConfigured() && Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD_HASH && process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.length >= 32);
  const errors: Record<string,string> = { credenciales:'Usuario o contraseña incorrectos.', limite:'Demasiados intentos. Espera 15 minutos y vuelve a intentarlo.', configuracion:'El acceso aún no está configurado.' };
  return <main className="admin-login"><Link href="/" className="admin-logo">Sopetrán <span>Stereo</span></Link><div className="admin-login-card"><p className="admin-kicker">PANEL DE ADMINISTRACIÓN</p><h1>Bienvenido<br/><em>de nuevo.</em></h1><p>Ingresa para administrar los contenidos de tu emisora.</p>{!configured && <p className="admin-notice">El panel necesita PostgreSQL y credenciales configuradas. Revisa PROYECTO.md para los pasos de instalación.</p>}{error && <p className="admin-error" role="alert">{errors[error] || 'No fue posible ingresar.'}</p>}<form action={login} className="admin-form"><label>Usuario<input name="username" autoComplete="username" required disabled={!configured}/></label><label>Contraseña<input name="password" type="password" autoComplete="current-password" required disabled={!configured}/></label><button className="admin-primary" disabled={!configured}>Ingresar al panel</button></form></div><Link href="/"><Icon name="left"/> Volver a la página</Link></main>;
}
