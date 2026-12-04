export const dynamic = "force-dynamic";

/**
 * The commit this container was deployed from, read from the environment the
 * deployment started it with.
 *
 * Read at request time rather than baked into the image, so the answer comes
 * from the deployment that is actually running and a cached build layer cannot
 * leave an old value behind. When the deployment does not set a commit the
 * answer is null, which is honest, rather than a placeholder that looks real.
 */
export function GET() {
  const commit = (process.env.SOURCE_COMMIT ?? "").trim();
  return Response.json({
    commit: /^[0-9a-f]{7,40}$/.test(commit) ? commit : null,
  });
}
