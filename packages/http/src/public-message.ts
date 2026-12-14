const unsafeDetail =
  /(\bstack\b|traceback|sqlstate|syntax error|\bselect\b.+\bfrom\b|\/home\/|\/users\/|bearer\s+|eyJ[a-z0-9_-]{10,}|postgres:\/\/|[a-z]+:\/\/[^\s]+@|password\s*=)/i;

export function publicMessage(value: unknown, fallback: string): string {
  if (typeof value !== "string") return fallback;
  const text = value.trim();
  if (!text || text.length > 240 || unsafeDetail.test(text)) return fallback;
  return text;
}
