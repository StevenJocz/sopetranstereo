import 'server-only';
import {db,databaseConfigured} from './db';
export type ServiceContent={culture_title:string;culture_text:string;social_title:string;social_text:string;commercial_title:string;commercial_text:string;corporation_title:string;corporation_text:string};
export const defaultServices:ServiceContent={
 culture_title:'Cultura y entretenimiento',culture_text:'Compartimos cultura, música y entretenimiento. Entre los espacios mencionados por la emisora están La Mesa Ambiental, Radio Revista Eco Normalista, Citas con la Cultura y Cambio en Marcha.',
 social_title:'Servicio social',social_text:'La radio acerca información y actualidad a nuestras comunidades, incluidas las zonas más alejadas, y fortalece la comunicación y la participación local.',
 commercial_title:'Comercial',commercial_text:'Nuestro equipo humano y técnico desarrolla propuestas sonoras para marcas y productos. Hablemos de las opciones que se ajustan a tus necesidades.',
 corporation_title:'Corporación Ecológica La Sopetrana',corporation_text:'Trabajamos por la recuperación y conservación del medio ambiente, la protección de los recursos naturales y el bienestar de los habitantes de Sopetrán y el occidente medio antioqueño. La comunicación social es una herramienta para el desarrollo y la participación comunitaria. La corporación es concesionaria de la emisora comunitaria Sopetrán Stereo 105.4 FM, mediante la licencia MinTIC 001127 del 4 de junio de 2018.'
};
export async function getServices():Promise<ServiceContent>{if(!databaseConfigured())return defaultServices;try{const result=await db().query<{value:Partial<ServiceContent>}>("SELECT value FROM site_settings WHERE key='services'");return {...defaultServices,...result.rows[0]?.value};}catch(error){console.error('No se pudieron cargar los servicios:',error);return defaultServices;}}
