import { hasErrors, type Diagnostic } from "../diagnostics.ts";
import { mapToBlocks } from "../mapping.ts";
import type { BlockNode, ContentNode } from "../nodes.ts";
import { renderModule } from "./module.ts";
import { serializeBlocks } from "./serialize.ts";

export interface ContentResult {
  /** Serialized block markup; empty when any diagnostic is an error. */
  markup: string;
  blocks: BlockNode[];
  diagnostics: Diagnostic[];
}

/**
 * Compile one `.tsx` file to block markup: execute, map, serialize. Each
 * stage runs only when the previous one produced no error, and every stage
 * reports everything it found rather than the first thing.
 */
export async function compileContent(file: string): Promise<ContentResult> {
  const executed = await renderModule(file);
  if (hasErrors(executed.diagnostics)) return { markup: "", blocks: [], diagnostics: executed.diagnostics };
  return compileNodes(executed.nodes, executed.diagnostics);
}

export async function compileNodes(nodes: ContentNode[], diagnostics: Diagnostic[]): Promise<ContentResult> {
  const mapped = mapToBlocks(nodes);
  diagnostics.push(...mapped.diagnostics);
  if (hasErrors(diagnostics)) return { markup: "", blocks: mapped.blocks, diagnostics };
  const serialized = await serializeBlocks(mapped.blocks);
  return { markup: serialized.markup, blocks: mapped.blocks, diagnostics: [...diagnostics, ...serialized.diagnostics] };
}
