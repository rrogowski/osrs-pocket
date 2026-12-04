import { onAuthStateChanged, type User } from "firebase/auth";
import { useEffect, useState } from "react";
import { auth } from "./firebase";

interface State {
  user: User | null;
  isLoading: boolean;
}

export const useAuth = () => {
  const [state, setState] = useState<State>({ user: null, isLoading: true });

  useEffect(() => {
    return onAuthStateChanged(auth, (user) => {
      return setState({ user, isLoading: false });
    });
  }, []);

  return state;
};
