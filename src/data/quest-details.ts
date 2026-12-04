import type { ItemId } from "./items";
import type { QuestId } from "./quests";
import type { Skill } from "./skills";

interface QuestDetails {
  requirements: QuestRequirement[];
  rewards: QuestReward[];
}

export type QuestRequirement = { type: "item"; itemId: ItemId };

export type QuestReward = { type: "xp"; skill: Skill; amount: number };

export const questDetails: Record<QuestId, QuestDetails> = {
  "cooks-assisant": {
    requirements: [
      { type: "item", itemId: "egg" },
      { type: "item", itemId: "bucket-of-milk" },
      { type: "item", itemId: "pot-of-flour" },
    ],
    rewards: [{ type: "xp", skill: "Cooking", amount: 300 }],
  },
};
