import { CollectionLoop, Live } from "spacepress/app";

async function emptyMessage() {
  return "No changes for this tag.";
}

function Archive({ size, followTerm }: { size: number | "all"; followTerm: boolean }) {
  return (
    <CollectionLoop kind="changes" orderBy={{ date: "asc", position: "desc" }} perPage={size} inherit={followTerm}>
      {(change) => <h3>{change.title}</h3>}
    </CollectionLoop>
  );
}

// No `where`: at the taxonomy's permalink the loop lists the term the URL names.
export default async function Tag() {
  let label: string = "Ready";
  return (
    <main>
      <section id="term">
        <CollectionLoop
          kind="changes"
          orderBy={{ date: "desc", position: "asc" }}
          perPage="all"
          inherit={undefined}
          empty={<p className="empty">{(label = await emptyMessage())}</p>}
        >
          {(change) => <h2>{change.title}</h2>}
        </CollectionLoop>
        <p id="page">{label}</p>
      </section>
      <section id="everything">
        <Archive size="all" followTerm={false} />
      </section>
      <Live id="paged">
        <CollectionLoop kind="changes" orderBy={{ title: "asc" }} perPage={1}>
          {(change) => <h4>{change.title}</h4>}
        </CollectionLoop>
      </Live>
    </main>
  );
}
