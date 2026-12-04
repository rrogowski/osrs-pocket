import { quests, type QuestId } from "../../data/quests";
import { completeQuest, isQuestComplete } from "../../firebase/player";
import { usePlayer } from "../../firebase/session";
import { useAction } from "../../hooks/use-action";
import { RequirementList } from "./requirement-list";

export const QuestPage: React.FC<{ questId: QuestId }> = ({ questId }) => {
  const player = usePlayer();
  const completeQuestAction = useAction(() => completeQuest(questId));

  const quest = quests[questId];
  if (!quest) throw Error(`quest not found: ${questId}`);

  return (
    <>
      <h2>{quest.name}</h2>
      {isQuestComplete(player, questId) ? (
        <img src={`/reward-scrolls/${questId}.webp`} />
      ) : (
        <>
          <RequirementList
            title="Requirements"
            requirements={quest.requirements}
          />
          <RequirementList
            title="Items required"
            requirements={quest.itemsRequired}
          />
          <button
            disabled={
              completeQuestAction.isPending || isQuestComplete(player, questId)
            }
            onClick={completeQuestAction.run}
          >
            Complete quest
          </button>
        </>
      )}
    </>
  );
};
