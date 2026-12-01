'use client';

import { useRef } from 'react';

const people = [
  { name: 'Doña Luz', description: 'Sabor y tradición', portrait: 'luz' },
  { name: 'Esteban', description: 'Talento local', portrait: 'esteban' },
  { name: 'Don Jorge', description: 'Manos del campo', portrait: 'jorge' },
  { name: 'Mariana', description: 'Juventud creativa', portrait: 'mariana' },
  { name: 'Rosa', description: 'Arte y tradición', portrait: 'rosa' },
];

export default function PeopleStrip() {
  const list = useRef<HTMLDivElement>(null);
  const move = (direction: number) => list.current?.scrollBy({ left: direction * 220, behavior: 'smooth' });
  return <section className="people" id="gente" aria-label="Somos nuestra gente">
    <h2>Somos<br/>nuestra gente</h2>
    <div className="people-list" ref={list} tabIndex={0} aria-label="Retratos ilustrativos">
      {people.map(person => <div className="person" key={person.name}><i className={`portrait ${person.portrait}`} aria-hidden="true"/><div><strong>{person.name}</strong><small>{person.description}</small></div></div>)}
    </div>
    <div className="people-controls"><button type="button" aria-label="Ver personas anteriores" onClick={() => move(-1)}>←</button><button type="button" aria-label="Ver personas siguientes" onClick={() => move(1)}>→</button></div>
    <p className="people-note">Personajes ilustrativos</p>
  </section>;
}
