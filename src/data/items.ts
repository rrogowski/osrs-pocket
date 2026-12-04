interface Item {
  name: string;
}

export const items = {
  "bucket-of-milk": { name: "Bucket of milk" },
  "pot-of-flour": { name: "Pot of flour" },
  egg: { name: "Egg" },
} as const satisfies Record<string, Item>;

export type ItemId = keyof typeof items;
