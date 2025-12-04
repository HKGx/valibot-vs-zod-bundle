import * as v from 'valibot';
const schema = v.object({
  name: v.string(),
  age: v.optional(v.number()),
});
console.log(v.safeParse(schema, { name: "Alice", age: 30 }));
