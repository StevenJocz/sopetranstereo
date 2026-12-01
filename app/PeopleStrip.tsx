'use client';

import { useRef } from 'react';
import type { Person } from '../lib/content';
export default function PeopleStrip({people, illustrative}:{people:Person[]; illustrative:boolean}) {
  const list = useRef<HTMLDivElement>(null);
  const move = (direction: number) => list.current?.scrollBy({ left: direction * 220, behavior: 'smooth' });
  return <section className="people" id="gente" aria-label="Somos nuestra gente">
    <h2>Somos<br/>nuestra gente</h2>
    <div className="people-list" ref={list} tabIndex={0} aria-label="Retratos de nuestra gente">
      {people.map((person,index) => <div className="person" key={`${person.name}-${index}`}><i className={`portrait ${person.portrait}`} style={person.image_url ? {backgroundImage:`url(${JSON.stringify(person.image_url)})`,backgroundSize:'cover',backgroundPosition:'center'} : undefined} aria-hidden="true"/><div><strong>{person.name}</strong><small>{person.description}</small></div></div>)}
    </div>
    <div className="people-controls"><button type="button" aria-label="Ver personas anteriores" onClick={() => move(-1)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12H4m0 0 6-6m-6 6 6 6"/></svg></button><button type="button" aria-label="Ver personas siguientes" onClick={() => move(1)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h16m0 0-6-6m6 6-6 6"/></svg></button></div>
    {illustrative && <p className="people-note">Personajes ilustrativos</p>}
  </section>;
}
