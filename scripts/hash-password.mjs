import bcrypt from 'bcryptjs';
import { createInterface } from 'node:readline/promises';

const input = createInterface({ input: process.stdin, output: process.stdout });
const password = await input.question('Contraseña de administrador (mínimo 14 caracteres): ');
input.close();
if (password.length < 14 || Buffer.byteLength(password, 'utf8') > 72) throw new Error('La contraseña debe tener al menos 14 caracteres y hasta 72 bytes UTF-8.');
const hash = await bcrypt.hash(password, 12);
console.log(`ADMIN_PASSWORD_HASH=${process.argv.includes('--docker') ? hash : hash.replaceAll('$', '\\$')}`);
