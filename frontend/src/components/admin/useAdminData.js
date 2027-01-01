import { useCallback, useEffect, useState } from "react";
import { AuthError } from "../../data/authApi";

// Load one admin resource. `onDenied` runs when the server says this isn't an
// admin any more (logged out, blocked or demoted). `key` reloads when it changes.
export function useAdminData(load, key, onDenied) {
  const [state, setState] = useState({ data: null, failed: false });
  const [attempt, setAttempt] = useState(0);
  const reload = useCallback(() => setAttempt((n) => n + 1), []);

  useEffect(() => {
    let cancelled = false;
    load()
      .then((data) => !cancelled && setState({ data, failed: false }))
      .catch((err) => {
        if (cancelled) return;
        if (err instanceof AuthError && (err.status === 401 || err.status === 404)) onDenied();
        else setState({ data: null, failed: true });
      });
    return () => {
      cancelled = true;
    };
    // `load` is a new function on every render; `key` says when it really changed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, attempt]);

  return { ...state, reload };
}
