import {
  doc,
  DocumentReference,
  FieldPath,
  onSnapshot,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from "firebase/firestore";
import type { QuestId } from "../data/quests";
import { db } from "./firebase";

export interface Player {
  username: string;
  completedQuests?: Partial<Record<QuestId, QuestCompletion>>;
}

interface QuestCompletion {
  completedAt: Timestamp;
}

const playerRef = (uid: string) => {
  return doc(db, "players", uid) as DocumentReference<Player, Player>;
};

export const createPlayer = (uid: string, username: string) => {
  return setDoc(playerRef(uid), { username });
};

export const subscribeToPlayer = (
  uid: string,
  onValue: (player: Player | null) => void,
) => {
  return onSnapshot(playerRef(uid), (snapshot) => {
    onValue(snapshot.data() ?? null);
  });
};

export const changeUsername = (uid: string, username: string) => {
  return updateDoc(playerRef(uid), { username });
};

export const completeQuest = (uid: string, questId: QuestId) => {
  const field = new FieldPath("completedQuests", questId);
  return updateDoc(playerRef(uid), field, { completedAt: serverTimestamp() });
};
