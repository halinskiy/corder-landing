// Pages that hold a session or an auth token in the URL. No third party
// script (Clarity, X pixel, Plausible, Paddle) may run on them: a session
// recorder would capture the admin user list and the account page, and any
// compromised vendor script would run next to the stored Supabase session.
// Every way into these pages is a full page load (VerifyClient uses
// location.replace, other links are plain anchors), so checking the path
// when the page loads is enough.
export const PRIVATE_SECTIONS = ["admin", "account", "verify"] as const;

export function isPrivatePath(pathname: string): boolean {
  const first = pathname.split("/")[1] ?? "";
  return (PRIVATE_SECTIONS as readonly string[]).includes(first);
}
