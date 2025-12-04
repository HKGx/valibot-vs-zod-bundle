import { z } from 'zod/mini';
const schema = z.object({
  name: z.string(),
  age: z.number().optional(),
});
console.log(schema.safeParse({ name: "Alice", age: 30 }));
