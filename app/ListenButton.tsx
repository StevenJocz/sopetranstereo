'use client';

import { useRadio } from './RadioProvider';

export default function ListenButton({className,children}:{className?:string;children:React.ReactNode}) {
  const {play} = useRadio();
  return <button type="button" className={className} onClick={play}>{children}</button>;
}
