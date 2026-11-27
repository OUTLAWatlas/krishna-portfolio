export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** The 1440px structural column every section sits inside. */
export const SHELL = "mx-auto w-full max-w-[1440px] border-x border-line";
