import { quests } from "../data/quests";

export const QuestsPage: React.FC = () => {
  const totalQuestPoints = quests.reduce((sum, q) => sum + q.questPoints, 0);

  return (
    <>
      <p>Completed: 0/{quests.length}</p>
      <p>Quest Points: 0/{totalQuestPoints}</p>
      <ul>
        {quests.map((quest) => (
          <li key={quest.name}>
            <a href={`/quests/${quest.id}`}>{quest.name}</a>
          </li>
        ))}
      </ul>
    </>
  );
};
