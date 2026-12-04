import { useActionState } from "react";
import { createPlayer } from "../firebase/player";
import { auth } from "../firebase/firebase";

export const CreatePlayerPage: React.FC = () => {
  const [state, submit, isPending] = useActionState(onSubmit, { error: null });

  return (
    <form action={submit}>
      <input name="username" required autoComplete="off" />
      <button type="submit" disabled={isPending}>
        Create player
      </button>
      {state.error && <p>{state.error}</p>}
    </form>
  );
};

interface FormState {
  error: string | null;
}

const onSubmit = async (_: FormState, data: FormData): Promise<FormState> => {
  if (!auth.currentUser) return { error: "not logged in" };

  const username = data.get("username")!.toString();
  try {
    await createPlayer(auth.currentUser.uid, username);
    return { error: null };
  } catch (e) {
    const error = e instanceof Error ? e.message : "unknown error";
    return { error };
  }
};
