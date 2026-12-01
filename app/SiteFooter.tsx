import Link from 'next/link';
import Icon from './Icon';

export default function SiteFooter() {
  return <><section className="partners" aria-labelledby="partners-title"><div className="partners-heading"><span>JUNTOS POR NUESTRA TIERRA</span><h2 id="partners-title">Nos acompañan<span>.</span></h2></div><div className="partners-scroll"><div className="partners-track"><img src="/aliados.png" alt="Logotipos de Coopeoccidente, Aguas de Occidente, Teleantioquia, el escudo municipal, Asoredes y CFA Cooperativa Financiera"/><img src="/aliados.png" alt="" aria-hidden="true"/></div></div></section><footer id="contacto"><div className="footer-brand">Sopetrán <span>Stereo</span><small>105.4 FM · Nuestra tierra. Nuestra gente. Nuestra radio.</small></div><div className="footer-note"><p>Hecho para encontrarnos.</p><small>Desarrollado por <strong>Steven Jocz</strong></small></div><Link href="/">Volver al inicio <Icon name="up"/></Link></footer></>;
}
