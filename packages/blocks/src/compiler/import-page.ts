export type Page = { components: string; tags: string[]; imports: string; layout: string; title: string; fields: number; warnings: string[] };

export function tag(name: string, values: Map<string, unknown>) {
  const props = Array.from(values, ([key, value]) => {
    const encoded = typeof value === "string"
      ? '"' + value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\r", "&#13;").replaceAll("\n", "&#10;") + '"'
      : "{" + JSON.stringify(value) + "}";
    return " " + key + "=" + encoded;
  });
  return "<" + name + props.join("") + " />";
}
