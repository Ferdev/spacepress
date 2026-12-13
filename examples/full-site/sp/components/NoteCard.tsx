import type { KindRow } from "spacepress";
import { Link } from "spacepress/app";

type ListedNote = Pick<KindRow<"notes">, "id" | "title" | "slug" | "dek">;

/** One note in a listing: the fields a listing query returns that the card shows. */
export function NoteCard({ note }: { note: ListedNote }) {
  return (
    <article className="note-card">
      <h3><Link href={`/notes/${note.slug}`}>{note.title}</Link></h3>
      {note.dek && <p>{note.dek}</p>}
    </article>
  );
}
