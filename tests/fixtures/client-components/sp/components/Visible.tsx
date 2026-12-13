"use client";
import { useState, useEffect } from "react";
import { useLive, useMount, useMutation } from "spacepress/react";
import { api } from "../_generated/api";

export const islandLoading = "visible";

export function Visible() {
  const page = useLive(api.guestbook.paginate({ keyset: "asc", limit: 10 }));
  const like = useMutation(api.like);
  const [count, setCount] = useState(0);
  const [mounted, setMounted] = useState(0);
  const [observed, setObserved] = useState(-1);
  const label = `Likes ${count}`;
  useMount(() => { setMounted((n) => n + 1); });
  useEffect(() => { setObserved(count); }, [count]);
  return <section id="visible">
    <button type="button" disabled={like.pending} onClick={async () => { setCount(await like.mutate({ postId: 9 })); }}>{label}</button>
    <output>{mounted}/{observed}</output>
    <ul>{(page.data?.rows ?? []).map((row) => <li key={row.id}>{row.name}</li>)}</ul>
  </section>;
}
