import "./App.css";
import bankIcon from "./assets/bank-icon.webp";
import questPointIcon from "./assets/quest-point-icon.webp";
import settingsIcon from "./assets/settings-icon.webp";
import { useSessionStatus } from "./firebase/session";
import { BankPage } from "./pages/bank-page";
import { CreatePlayerPage } from "./pages/create-player-page";
import { QuestPage } from "./pages/quest/quest-page";
import { QuestsPage } from "./pages/quests-page";
import { SettingsPage } from "./pages/settings-page";
import { SignInPage } from "./pages/sign-in-page";
import { usePath } from "./router";

function App() {
  const path = usePath();
  const status = useSessionStatus();

  if (status === "authenticating") return null;
  if (status === "signed-out") return <SignInPage />;
  if (status === "loading-player") return null;
  if (status === "no-player-found") return <CreatePlayerPage />;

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
        <a href="/settings">
          <img src={settingsIcon} height={15} width={15} />
          Settings
        </a>
      </nav>
      <main>{renderPage(path)}</main>
    </>
  );
}

type Params = Record<string, string | undefined>;

const routes = [
  {
    pattern: new URLPattern({ pathname: "/create-player" }),
    render: () => <CreatePlayerPage />,
  },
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
  {
    pattern: new URLPattern({ pathname: "/settings" }),
    render: () => <SettingsPage />,
  },
];

const renderPage = (path: string) => {
  for (const { pattern, render } of routes) {
    const match = pattern.exec({ pathname: path });
    if (match) return render(match.pathname.groups);
  }
  throw Error(`page not found: ${path}`);
};

export default App;
