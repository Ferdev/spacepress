# Resume a changing feed after its last ID

An offset counts rows from the beginning. An insertion above the current page can repeat an item on the next page. A deletion can skip one.

Callers can choose `paginate({ keyset: "desc" })` or `"asc"` for a readable integer primary key named `id`. A strict comparison with the last returned ID works even if that row disappears. We return a decimal string so feeds that already use ID links can keep them. The cursor grants no access. Each read applies the viewer's permissions and current filters.

The generated client uses the same server read for subscriptions and single requests. This requires a runtime that supports the new option. Existing offset cursors and custom orders keep their behavior. Supporting arbitrary sort fields would also require a unique tie breaker, null ordering and a cursor carrying each sort value.
