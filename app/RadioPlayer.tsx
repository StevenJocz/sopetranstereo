'use client';

import { useRef, useState } from 'react';

export default function RadioPlayer({streamUrl,whatsappNumber}:{streamUrl:string;whatsappNumber:string}) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const stream = streamUrl || process.env.NEXT_PUBLIC_RADIO_STREAM_URL;
  const [message, setMessage] = useState(stream ? 'Lista para escuchar' : 'Transmisión por configurar');
  async function toggle() {
    if (!audio.current || !stream) return;
    if (playing) { audio.current.pause(); return; }
    setMessage('Conectando…');
    try { await audio.current.play(); } catch { setMessage('No fue posible conectar'); }
  }
  return <section className="player" id="radio" aria-label="Radio en vivo">
    <div className="player-logo" aria-hidden="true"/><div className="station"><strong>Sopetrán Stereo</strong><small>105.4 FM · {playing ? 'En vivo 🔴' : 'Nuestra radio'}</small></div>
    <button className="play-button" type="button" onClick={toggle} disabled={!stream} aria-label={playing ? 'Pausar radio' : 'Reproducir radio'}>{playing ? 'Ⅱ' : '▶'}</button>
    <div className="player-divider"/><div className="player-info"><strong>Al aire: Sopetrán Stereo</strong><small aria-live="polite">{message}</small></div>
    <div className="wave" data-playing={playing} aria-hidden="true">▂▃▅▂▇▃▅▂█▅▃▇▂▅▃▆▂▅▃▁</div>
    <label className="volume"><span aria-hidden="true">◀))</span><span className="sr-only">Volumen</span><input type="range" min="0" max="1" step="0.05" defaultValue="1" onChange={e => { if (audio.current) audio.current.volume = Number(e.target.value); }}/></label>
    {whatsappNumber ? <a className="whatsapp-placeholder" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" aria-label="Abrir WhatsApp de la emisora">☏</a> : <span className="whatsapp-placeholder" title="WhatsApp por configurar" aria-label="WhatsApp por configurar">☏</span>}
    <a className="schedule" href="#programacion"><span aria-hidden="true">▦</span> &nbsp; Programación</a>
    <audio ref={audio} src={stream || undefined} preload="none" onPlaying={() => { setPlaying(true); setMessage('Escuchando en vivo'); }} onPause={() => { setPlaying(false); setMessage('Radio pausada'); }} onError={() => { setPlaying(false); setMessage('No fue posible conectar'); }}/>
  </section>;
}
