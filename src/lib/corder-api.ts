/**
 * Base URL of the corder-api Worker. Point a local build at the sandbox
 * test Worker (`wrangler deploy --env dev`) or a `wrangler dev` with
 * NEXT_PUBLIC_CORDER_API.
 */
export const CORDER_API =
  process.env.NEXT_PUBLIC_CORDER_API ??
  "https://corder-api.empqwork.workers.dev";
