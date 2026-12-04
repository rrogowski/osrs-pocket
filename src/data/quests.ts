import type { ItemId } from "./items";
import type { Skill } from "./skills";

interface Quest {
  name: string;
  questPoints: number;
  requirements: QuestRequirement[];
  itemsRequired: QuestRequirement[];
  rewards: QuestReward[];
}

export type QuestRequirement = {
  type: "item";
  itemId: ItemId;
  quantity?: number;
};

type QuestReward = { type: "xp"; skill: Skill; amount: number };

export const quests: Record<string, Quest> = {
  "cooks-assisant": {
    name: "Cook's Assisant",
    questPoints: 1,
    requirements: [],
    itemsRequired: [
      { type: "item", itemId: "egg" },
      { type: "item", itemId: "bucket-of-milk" },
      { type: "item", itemId: "pot-of-flour" },
    ],
    rewards: [{ type: "xp", skill: "Cooking", amount: 300 }],
  },
};

export type QuestId = keyof typeof quests;
