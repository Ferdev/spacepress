# Reuse field definitions across storage and actions

A plain object of field builders or columns can define a table, a group,
a repeater or the `input` of a query or mutation. When a table already exists,
choose the columns each action accepts explicitly. A column reference carries
the value type, defaults and validators. Storage identity, indexes, relations,
editor options and permissions stay with the original owner. This keeps private
columns out of a public input when someone adds a field to the table.

The compiler turns field maps and annotated handler parameters into the same
input schema. Both forms feed WordPress validation, Abilities, OpenAPI and client
generation. A caller may omit a defaulted value. The handler sees the default.
Missing optional keys at the top level stay absent. Nested fields use the same
nulls as stored groups. For a field map named `shape`, `f.input<typeof shape>`
describes what callers send and `f.infer<typeof shape>` describes what the
handler receives.

An action's access rule runs before input validation. Check permissions that
depend on validated values in the handler. Keep explicit types for contracts
shared with external clients. Check those types against the generated client
in the consuming app.
