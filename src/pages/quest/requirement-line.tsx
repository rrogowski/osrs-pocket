import { items } from "../../data/items";
import type { QuestRequirement } from "../../data/quest-details";

interface Props {
  requirement: QuestRequirement;
}

export const RequirementLine: React.FC<Props> = ({ requirement }) => {
  switch (requirement.type) {
    case "item":
      return items[requirement.itemId].name;
  }
};
