import Link from 'next/link';
import ListenButton from './ListenButton';
import MobileMenu from './MobileMenu';
import Icon from './Icon';

export default function SiteHeader() {
  return <header className="header"><Link className="brand" href="/"><span className="sound"><Icon name="logo"/></span><span><strong>Sopetrán <em>Stereo</em></strong><small>105.4 FM · Líder en sintonía</small></span></Link><nav aria-label="Navegación principal"><Link href="/">Inicio</Link><Link href="/noticias">Noticias</Link><Link href="/#programacion">Programación</Link><Link href="/nuestra-tierra">Nuestra tierra</Link><Link href="/nuestra-gente">Nuestra gente</Link><Link href="/#servicios">Servicios</Link><Link href="/#corporacion">Nosotros</Link></nav><ListenButton className="pill red header-cta">Escuchar en vivo</ListenButton><MobileMenu/></header>;
}
