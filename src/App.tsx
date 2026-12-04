import "./App.css";
import bankIcon from "./assets/bank-icon.webp";
import questPointIcon from "./assets/quest-point-icon.webp";
import { BankPage } from "./pages/bank-page";
import { QuestPage } from "./pages/quest/quest-page";
import { QuestsPage } from "./pages/quests-page";
import { usePath } from "./router";

function App() {
  const path = usePath();

  return (
    <>
      <nav>
        <a href="/bank">
          <img src={bankIcon} height={15} width={15} />
          Bank
        </a>
        <a href="/quests">
          <img src={questPointIcon} height={15} width={15} />
          Quests
        </a>
      </nav>
      <main>{renderPage(path)}</main>
    </>
  );
}

type Params = Record<string, string | undefined>;

const routes = [
  {
    pattern: new URLPattern({ pathname: "/bank" }),
    render: () => <BankPage />,
  },
  {
    pattern: new URLPattern({ pathname: "/quests" }),
    render: () => <QuestsPage />,
  },
  {
    pattern: new URLPattern({ pathname: "/quests/:id" }),
    render: (p: Params) => <QuestPage id={p.id!} />,
  },
];

const renderPage = (path: string) => {
  for (const { pattern, render } of routes) {
    const match = pattern.exec({ pathname: path });
    if (match) return render(match.pathname.groups);
  }
  return <p>Page not found: {path}</p>;
};

export default App;
