import { writeFile } from "node:fs/promises";
import path from "node:path";

import { compileContent } from "./compiler/content.ts";
import { importPage } from "./compiler/html.ts";
import { formatDiagnostic, hasErrors } from "./diagnostics.ts";

const USAGE = `usage:
  spacepress-blocks content <file.tsx> [--out <file.html>] [--json] [--verbose]
  spacepress-blocks editable <file.html|file.tsx|file.jsx> [--assets <public-dir>] [--out <new-dir> | --dry-run] [--json]
  spacepress-blocks import <file.html> [--title <title>] [--out <new-page.md>] [--json]

Compile TSX to Gutenberg blocks or import HTML as a draft SpacePress page.
Import uses the document title or a leading plain <h1> unless --title is set.
Source errors include file:line:column and exit 1. Import only creates new files.`;

interface Options {
  out?: string;
  assets?: string;
  dryRun?: boolean;
  title?: string;
  json: boolean;
  verbose: boolean;
  positional: string[];
}

function parse(argv: readonly string[]): Options {
  const options: Options = { json: false, verbose: false, positional: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]!;
    if (arg === "--out" || arg === "--title" || arg === "--assets") {
      const value = argv[i + 1];
      if (value === undefined || value.startsWith("-") || value.trim() === "") throw new Error(arg + (arg === "--title" ? " needs text" : " needs a path"));
      if (arg === "--out") options.out = value;
      else if (arg === "--assets") options.assets = value;
      else options.title = value;
      i += 1;
    } else if (arg === "--dry-run") options.dryRun = true;
    else if (arg === "--json") options.json = true;
    else if (arg === "--verbose") options.verbose = true;
    else if (arg.startsWith("-")) throw new Error(`unknown flag ${arg}`);
    else options.positional.push(arg);
  }
  return options;
}

/** Returns the process exit code. */
export async function main(argv: readonly string[], io: { stdout: (s: string) => void; stderr: (s: string) => void } = { stdout: (s) => process.stdout.write(s), stderr: (s) => process.stderr.write(s) }): Promise<number> {
  let options: Options;
  try {
    options = parse(argv);
  } catch (error) {
    io.stderr(`${error instanceof Error ? error.message : String(error)}\n${USAGE}\n`);
    return 2;
  }
  const [command, file] = options.positional;
  if (command === "editable" && file && options.positional.length === 2) {
    try {
      const { editableProject } = await import("./compiler/editable.ts");
      const result = await editableProject(file, options);
      io.stdout(options.json ? JSON.stringify(result) + "\n" :
        [result.title + " · " + result.blocks + " blocks · " + result.fields + " editable fields", ...result.warnings,
          result.dryRun ? "Dry run. No files written." : "Created " + options.out].join("\n") + "\n");
      return 0;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      io.stderr((options.json ? JSON.stringify({ error: message }) : message) + "\n");
      return 1;
    }
  }
  if (options.assets || options.dryRun || (command !== "content" && command !== "import") || (command === "content" && options.title !== undefined) || file === undefined || options.positional.length !== 2) {
    io.stderr(`${USAGE}\n`);
    return 2;
  }
  const result = command === "import" ? await importPage(file, options.title) : await compileContent(file);
  const output = result.markup.endsWith("\n") || result.markup === "" ? result.markup : `${result.markup}\n`;
  if (options.out && !hasErrors(result.diagnostics)) {
    try {
      await writeFile(options.out, output || "\n", { flag: command === "import" ? "wx" : "w" });
    } catch (error) {
      result.diagnostics.push({ code: "output_failed", severity: "error", message: String(error) });
    }
  }
  const shown = result.diagnostics.filter((d) => options.verbose || d.severity !== "info");
  const cwd = process.cwd();
  if (options.json) {
    const place = (loc: { file: string; line: number; column: number } | undefined) => (loc ? { file: path.relative(cwd, loc.file), line: loc.line, column: loc.column } : null);
    io.stderr(`${JSON.stringify(shown.map((d) => ({ code: d.code, severity: d.severity, message: d.message, hint: d.hint ?? null, ...(place(d.loc) ?? { file: null, line: null, column: null }), usedAt: place(d.loc?.usedAt) })), null, 2)}\n`);
  } else {
    for (const diagnostic of shown) io.stderr(`${formatDiagnostic(diagnostic, cwd)}\n`);
  }
  if (hasErrors(result.diagnostics)) return 1;
  if (!options.out) io.stdout(output);
  return 0;
}
