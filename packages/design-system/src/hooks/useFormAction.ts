import { useCallback, useEffect, useRef, useState } from "react";
import type { ActionResult } from "@rukh/http/action-result";
import { normalizeActionError } from "@rukh/http/normalize-error";

export type FormActionContext = { signal: AbortSignal };

export type FormAction<TData, TField extends string = string> = (
  input: unknown,
  context: FormActionContext,
) => Promise<ActionResult<TData, TField>>;

export function useFormAction<TData, TField extends string = string>(
  action: FormAction<TData, TField>,
) {
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<ActionResult<TData, TField> | null>(
    null,
  );
  const mounted = useRef(true);
  const generation = useRef(0);
  const inFlight = useRef(false);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      generation.current += 1;
      abortRef.current?.abort();
    };
  }, []);

  const execute = useCallback(
    async (input: unknown) => {
      if (inFlight.current) return undefined;
      const controller = new AbortController();
      const id = generation.current + 1;
      generation.current = id;
      inFlight.current = true;
      abortRef.current = controller;
      setPending(true);
      setResult(null);
      try {
        const next = await action(input, { signal: controller.signal });
        if (mounted.current && generation.current === id) setResult(next);
        return next;
      } catch (error) {
        const next = normalizeActionError(error) as ActionResult<TData, TField>;
        if (mounted.current && generation.current === id) setResult(next);
        return next;
      } finally {
        if (generation.current === id) {
          inFlight.current = false;
          abortRef.current = null;
          if (mounted.current) setPending(false);
        }
      }
    },
    [action],
  );

  const clearFlight = useCallback(() => {
    generation.current += 1;
    abortRef.current?.abort();
    abortRef.current = null;
    inFlight.current = false;
  }, []);

  const reset = useCallback(() => {
    clearFlight();
    if (mounted.current) {
      setPending(false);
      setResult(null);
    }
  }, [clearFlight]);

  const cancel = useCallback(() => {
    clearFlight();
    if (!mounted.current) return;
    setPending(false);
    setResult({
      success: false,
      code: "cancelled",
      message: "",
      retryable: false,
      outcomeUnknown: true,
    });
  }, [clearFlight]);

  const failure = result && !result.success ? result : null;
  return {
    execute,
    pending,
    result,
    fieldErrors: failure?.fieldErrors,
    formError:
      failure && failure.code !== "cancelled" ? failure.message : undefined,
    reset,
    cancel,
  };
}
