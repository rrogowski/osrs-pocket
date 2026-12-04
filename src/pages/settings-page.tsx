import { useActionState } from "react";
import { auth } from "../firebase/firebase";
import { changeUsername } from "../firebase/player";
import { usePlayer } from "../firebase/session";

export const SettingsPage: React.FC = () => {
  const player = usePlayer();

  const [state, submit, isPending] = useActionState(onSubmit, {
    error: null,
    success: null,
  });

  return (
    <form action={submit}>
      <label htmlFor="username">Username: </label>
      <input
        name="username"
        required
        autoComplete="off"
        defaultValue={player.username}
      />
      <button type="submit" disabled={isPending}>
        Save
      </button>
      {state.error && <p>{state.error}</p>}
      {state.success && <p>{state.success}</p>}
    </form>
  );
};

interface FormState {
  error: string | null;
  success: string | null;
}

const onSubmit = async (_: FormState, data: FormData): Promise<FormState> => {
  if (!auth.currentUser) return { error: "not logged in", success: null };

  const username = data.get("username")!.toString();
  try {
    await changeUsername(auth.currentUser.uid, username);
    return { error: null, success: `changed username to ${username}` };
  } catch (e) {
    const error = e instanceof Error ? e.message : "unknown error";
    return { error, success: null };
  }
};
