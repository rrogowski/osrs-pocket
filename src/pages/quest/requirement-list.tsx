import type { QuestRequirement } from "../../data/quests";
import { RequirementLine } from "./requirement-line";

interface Props {
  title: string;
  requirements: QuestRequirement[];
}

export const RequirementList: React.FC<Props> = ({ title, requirements }) => {
  return (
    <section>
      <h3>{title}</h3>
      {requirements.length === 0 ? (
        <p>None</p>
      ) : (
        <ul>
          {requirements.map((requirement, i) => (
            <li key={i}>
              <RequirementLine requirement={requirement} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
