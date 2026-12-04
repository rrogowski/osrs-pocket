import {
  doc,
  DocumentReference,
  increment,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from "firebase/firestore";
import { type QuestId, type QuestRequirement, quests } from "../data/quests";
import { auth, db } from "./firebase";
import type { ItemId } from "../data/items";

export interface Player {
  username: string;
  questPoints?: number;
  completedQuests?: Partial<Record<QuestId, QuestCompletion>>;
  items?: Partial<Record<ItemId, number>>;
}

interface QuestCompletion {
  completedAt: Timestamp;
}

const playerRef = (_uid?: string) => {
  const uid = _uid ?? auth.currentUser?.uid;
  if (!uid) throw Error(`no uid provided, and player not logged in`);
  return doc(db, "players", uid) as DocumentReference<Player, Player>;
};

export const createPlayer = (username: string) => {
  return setDoc(playerRef(), { username });
};

export const subscribeToPlayer = (
  uid: string,
  onValue: (player: Player | null) => void,
) => {
  return onSnapshot(playerRef(uid), (snapshot) => {
    onValue(snapshot.data() ?? null);
  });
};

export const changeUsername = (username: string) => {
  return updateDoc(playerRef(), { username });
};

export const isQuestComplete = (player: Player, questId: QuestId) => {
  return !!player.completedQuests?.[questId]?.completedAt;
};

export const meetsRequirement = (
  player: Player,
  requirement: QuestRequirement,
) => {
  switch (requirement.type) {
    case "item": {
      const quantity = player.items?.[requirement.itemId] ?? 0;
      return quantity >= (requirement.quantity ?? 1);
    }
  }
};

export const completeQuest = (questId: QuestId) => {
  return runTransaction(db, async (t) => {
    const player = (await t.get(playerRef())).data();
    if (player?.completedQuests?.[questId]) return;

    const quest = quests[questId];

    const itemUpdates = Object.fromEntries(
      quest.itemsRequired.map((requirement) => [
        `items.${requirement.itemId}`,
        increment(-(requirement.quantity ?? 1)),
      ]),
    );

    const xpUpdates = Object.fromEntries(
      quest.rewards
        .filter((reward) => reward.type === "xp")
        .map((reward) => [`skills.${reward.skill}`, increment(reward.amount)]),
    );

    t.update(playerRef(), {
      [`completedQuests.${questId}.completedAt`]: serverTimestamp(),
      questPoints: increment(quest.questPoints),
      ...itemUpdates,
      ...xpUpdates,
    });
  });
};
