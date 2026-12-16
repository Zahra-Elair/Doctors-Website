"use client";

import { useCallback, useRef, useState } from "react";

export type SubmitStatus = "idle" | "submitting" | "success" | "error";
export type SubmitError = "generic" | "rateLimited";

/** Minimal JSON POST helper with status handling (no external dependency). */
export function useFormSubmit(endpoint: string) {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [error, setError] = useState<SubmitError | null>(null);
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const inFlight = useRef(false);

  const submit = useCallback(
    async (payload: unknown) => {
      if (inFlight.current) return false;
      inFlight.current = true;
      setStatus("submitting");
      setError(null);
      setServerErrors({});
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          setStatus("success");
          return true;
        }
        const data = (await res.json().catch(() => ({}))) as { errors?: Record<string, string> };
        if (res.status === 422 && data.errors) setServerErrors(data.errors);
        setError(res.status === 429 ? "rateLimited" : "generic");
        setStatus("error");
        return false;
      } catch {
        setError("generic");
        setStatus("error");
        return false;
      } finally {
        inFlight.current = false;
      }
    },
    [endpoint],
  );

  const reset = useCallback(() => {
    setStatus("idle");
    setError(null);
    setServerErrors({});
  }, []);

  return { status, error, serverErrors, submit, reset };
}
