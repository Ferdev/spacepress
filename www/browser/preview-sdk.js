// Runs inside QuickJS. Both editable demos use integer limits on mutation inputs.
function previewSdk() {
  function field() {
    return {
      access(rules) { this.read = rules.read; return this; },
      optional() { return this; },
      default(value) { this.value = value; return this; },
    };
  }
  function integer() {
    return {
      ...field(),
      min(value) { this.minimum = value; return this; },
      max(value) { this.maximum = value; return this; },
      validate(name, value) {
        if (!Number.isInteger(value)) throw new Error(name + " must be an integer");
        if (value < this.minimum) throw new Error(name + " must be at least " + this.minimum);
        if (value > this.maximum) throw new Error(name + " must be at most " + this.maximum);
      },
    };
  }
  return {
    f: { text: field, boolean: field, richText: field, integer, number: field },
    fields: (fields) => fields,
    table: (fields) => ({ id: integer(), ...fields }),
    mutation: ({ input = {} }, run) => async (ctx, args) => {
      for (const [name, field] of Object.entries(input)) field.validate?.(name, args[name]);
      return run(ctx, args);
    },
  };
}
