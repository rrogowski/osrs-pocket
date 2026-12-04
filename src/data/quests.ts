interface Quest {
  id: string;
  name: string;
  questPoints: number;
}

export const quests = [
  { id: "cooks-assisant", name: "Cook's Assisant", questPoints: 1 },
] as const satisfies Quest[];

export type QuestId = (typeof quests)[number]["id"];
