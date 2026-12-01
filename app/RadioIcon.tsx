export default function RadioIcon({playing}:{playing:boolean}) {
  return <svg className="radio-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">{playing ? <><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></> : <path d="M7.5 4.5a1 1 0 0 1 1.5-.87l11 7.5a1 1 0 0 1 0 1.74l-11 7.5a1 1 0 0 1-1.5-.87z"/>}</svg>;
}
