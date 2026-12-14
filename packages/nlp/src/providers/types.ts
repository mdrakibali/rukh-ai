import type { CheckRequest, CheckResponse } from "@rukh/shared";

export interface BanglaSuggestionProvider {
  readonly name: string;
  check(request: CheckRequest, requestId?: string): Promise<CheckResponse>;
  rewrite?(text: string, options?: unknown): Promise<unknown>;
  tone?(text: string, options?: unknown): Promise<unknown>;
}
export type SuggestionProvider = BanglaSuggestionProvider;
export interface RewriteProvider {
  readonly name: string;
  rewrite(text: string, instruction?: string): Promise<unknown>;
}
