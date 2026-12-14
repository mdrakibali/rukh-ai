import { parseInput } from "@rukh/http/validate";
import { normalizeActionError } from "@rukh/http/normalize-error";
import type { ActionResult } from "@rukh/http/action-result";
import {
  profileSchema,
  type ProfileField,
  type ProfileInput,
} from "./validators/profile.validator";

export type ProfileSaved = { saved: true };

export type ProfileSubmit = (
  input: ProfileInput,
  signal: AbortSignal,
) => Promise<ProfileSaved>;

export function createProfileAction(submit: ProfileSubmit) {
  return async (
    input: unknown,
    context: { signal: AbortSignal },
  ): Promise<ActionResult<ProfileSaved, ProfileField>> => {
    const parsed = parseInput<ProfileInput, ProfileField>(profileSchema, input);
    if (!parsed.success) return parsed;
    try {
      const data = await submit(parsed.data, context.signal);
      return { success: true, data, message: "Profile saved." };
    } catch (error) {
      return normalizeActionError(error);
    }
  };
}
