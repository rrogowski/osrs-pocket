import { useTransition } from "react";

export function useAction(action: () => Promise<unknown>) {
  const [isPending, startTransition] = useTransition();

  const run = () => {
    startTransition(async () => {
      try {
        await action();
      } catch (e) {
        alert(e instanceof Error ? e.message : String(e));
      }
    });
  };

  return { run, isPending };
}
