'use client';
import { deleteArticle } from './actions';
export default function DeleteArticle({id,title}:{id:string;title:string}) {
  return <form action={deleteArticle} onSubmit={e => { if (!window.confirm(`¿Eliminar “${title}”? Esta acción no se puede deshacer.`)) e.preventDefault(); }}><input type="hidden" name="id" value={id}/><button className="admin-danger" type="submit">Eliminar</button></form>;
}
