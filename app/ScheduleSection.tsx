import ListenButton from './ListenButton';
import ScheduleButton from './ScheduleButton';
import FruitDecor from './FruitDecor';
import Icon from './Icon';
type Props = { schedule:string; illustrative:boolean };

export default function ScheduleSection({schedule,illustrative}:Props) {
  const programs = schedule.split('\n').map(line=>line.trim()).filter(Boolean);
  return <section id="programacion" className="schedule-section"><FruitDecor/><div className="schedule-intro"><p className="eyebrow">105.4 FM · NUESTRA RADIO</p><h2>Siempre<br/><em>contigo.</em></h2><p>La música y las voces que acompañan nuestra tierra.</p><div className="schedule-actions"><ListenButton className="pill red">Escuchar en vivo</ListenButton><span className="schedule-scribble" aria-hidden="true">Nuestra radio<br/>nos conecta <b><Icon name="spark"/></b></span></div></div><div className="schedule-content"><div className="schedule-head"><div><span>PROGRAMACIÓN</span><h3>Al ritmo<br/>de Sopetrán<span>.</span></h3></div><div className="schedule-fm" aria-hidden="true">105<span>.4</span><small>FM</small></div></div>{illustrative && programs.length>0 && <p className="schedule-example">PROGRAMACIÓN FICTICIA · EJEMPLO</p>}{programs.length ? <ul>{programs.map((line,index)=>{const [time,...rest]=line.split('·');return <li key={`${index}-${line}`}><span className="schedule-time">{rest.length ? time.trim() : <Icon name="dot"/>}</span><strong>{rest.length ? rest.join('·').trim() : line}</strong><span className="schedule-pulse" aria-hidden="true"><Icon name="equalizer"/></span></li>})}</ul> : <p>Estamos preparando la programación. Pronto podrás consultarla aquí.</p>}<div className="schedule-footer"><ScheduleButton className="schedule-open">Ver programación completa <Icon name="up-right"/></ScheduleButton><span aria-hidden="true"><Icon name="wave"/><Icon name="wave"/><Icon name="wave"/></span></div></div></section>;
}
