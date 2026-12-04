import { questDetails } from "../../data/quest-details";
import { quests } from "../../data/quests";
import { RequirementList } from "./requirement-list";

export const QuestPage: React.FC<{ id: string }> = ({ id }) => {
  const quest = quests.find((quest) => quest.id === id);
  if (!quest) return <p>Quest not found: {id}</p>;

  const { requirements } = questDetails[quest.id];
  const generalRequirements = requirements.filter((r) => r.type !== "item");
  const itemRequirements = requirements.filter((r) => r.type === "item");

  return (
    <>
      <p>{quest.name}</p>
      <RequirementList
        title="Requirements"
        requirements={generalRequirements}
      />
      <RequirementList title="Items required" requirements={itemRequirements} />
      <button>Turn in quest</button>
    </>
  );
};
