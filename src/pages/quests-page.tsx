import { quests, type QuestId } from "../data/quests";
import { isQuestComplete } from "../firebase/player";
import { usePlayer } from "../firebase/session";
import "./quests-page.css";

export const QuestsPage: React.FC = () => {
  const player = usePlayer();

  const totalQuests = Object.keys(quests).length;
  const completedCount = Object.keys(quests).filter((questId) =>
    isQuestComplete(player, questId as QuestId),
  ).length;
  const questPoints = Object.keys(quests).filter((questId) =>
    isQuestComplete(player, questId as QuestId),
  ).length;
  const maxQuestPoints = Object.values(quests).reduce(
    (sum, q) => sum + q.questPoints,
    0,
  );

  return (
    <>
      <p>
        Completed: {completedCount}/{totalQuests}
      </p>
      <p>
        Quest Points: {questPoints}/{maxQuestPoints}
      </p>
      <ul>
        {Object.entries(quests).map(([questId, quest]) => (
          <li key={questId}>
            <a
              href={`/quests/${questId}`}
              className={
                isQuestComplete(player, questId)
                  ? "quest-complete"
                  : "quest-incomplete"
              }
            >
              {quest.name}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
};
