import { onAuthStateChanged } from "firebase/auth";
import { useSyncExternalStore } from "react";
import { auth } from "./firebase";
import { subscribeToPlayer, type Player } from "./player";

type Session =
  | { status: "authenticating" }
  | { status: "signed-out" }
  | { status: "loading-player" }
  | { status: "no-player-found" }
  | { status: "ready"; player: Player };

type SessionStatus = Session["status"];

let session: Session = { status: "authenticating" };
let unsubscribeFromPlayer: VoidFunction | undefined;

onAuthStateChanged(auth, (user) => {
  unsubscribeFromPlayer?.();
  unsubscribeFromPlayer = undefined;

  if (user === null) return setSession({ status: "signed-out" });

  setSession({ status: "loading-player" });
  unsubscribeFromPlayer = subscribeToPlayer(user.uid, (player) => {
    if (player === null) return setSession({ status: "no-player-found" });
    setSession({ status: "ready", player });
  });
});

const subscribe = (callback: VoidFunction) => {
  window.addEventListener("app:session-change", callback);
  return () => window.removeEventListener("app:session-change", callback);
};

const setSession = (next: Session) => {
  session = next;
  window.dispatchEvent(new Event("app:session-change"));
};

export const useSessionStatus = (): SessionStatus => {
  return useSyncExternalStore(subscribe, () => session.status);
};

export const usePlayer = (): Player => {
  return useSyncExternalStore(subscribe, () => {
    if (session.status !== "ready") throw Error("player not signed in");
    return session.player;
  });
};
