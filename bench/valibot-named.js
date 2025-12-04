import { object, string, number, optional, safeParse } from 'valibot';
const schema = object({
  name: string(),
  age: optional(number()),
});
console.log(safeParse(schema, { name: "Alice", age: 30 }));
