import { useState } from "react";
import { authText } from "../../data/authData";
import { AuthError, errorMessage } from "../../data/authApi";

// Run a button's request, then `done`. A 404 here can be a deleted user, so the
// message is shown and the reload decides whether this is still an admin.
export function useAdminAction(done, onDenied) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function run(action) {
    setBusy(true);
    setError("");
    try {
      await action();
      done();
    } catch (err) {
      if (err instanceof AuthError && err.status === 401) return onDenied();
      setError(errorMessage(err, authText.errors));
      done();
    } finally {
      setBusy(false);
    }
  }

  return { busy, error, run };
}
