'use client';

import { useRadio } from './RadioProvider';

export default function ListenButton({className,children}:{className?:string;children:React.ReactNode}) {
  const {play} = useRadio();
  return <button type="button" className={className} onClick={play}><svg className="listen-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M7.5 4.5a1 1 0 0 1 1.5-.87l11 7.5a1 1 0 0 1 0 1.74l-11 7.5a1 1 0 0 1-1.5-.87z"/></svg><span>{children}</span></button>;
}
