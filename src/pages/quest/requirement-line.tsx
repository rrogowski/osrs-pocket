import { items } from "../../data/items";
import type { QuestRequirement } from "../../data/quests";
import { meetsRequirement } from "../../firebase/player";
import { usePlayer } from "../../firebase/session";
import markYes from "../../assets/icons/mark-yes.svg";
import markNo from "../../assets/icons/mark-no.svg";

interface Props {
  requirement: QuestRequirement;
}

export const RequirementLine: React.FC<Props> = ({ requirement }) => {
  const player = usePlayer();
  return (
    <>
      <span>{formatRequirement(requirement)} </span>
      <img src={meetsRequirement(player, requirement) ? markYes : markNo} />
    </>
  );
};

const formatRequirement = (requirement: QuestRequirement) => {
  switch (requirement.type) {
    case "item":
      return items[requirement.itemId].name;
  }
};
