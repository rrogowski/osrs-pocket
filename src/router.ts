import { useSyncExternalStore } from "react";

navigation.addEventListener("navigate", (event) => {
  if (event.canIntercept) {
    event.intercept();
  }
});

const subscribe = (callback: VoidFunction) => {
  navigation.addEventListener("currententrychange", callback);
  return () => {
    navigation.removeEventListener("currententrychange", callback);
  };
};

export const usePath = () => {
  return useSyncExternalStore(subscribe, () => window.location.pathname);
};

export const navigate = (path: string) => {
  navigation.navigate(path);
};
