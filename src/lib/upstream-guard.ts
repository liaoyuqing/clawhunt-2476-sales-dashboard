/**
 * Upstream guard for the server-side proxy.
 *
 * The dashboard route only ever forwards to the customer's own backend, which
 * lives on a private network. If SALES_API_BASE_URL points at a public host we
 * refuse to forward, so a misconfigured environment cannot turn this route into
 * an outbound proxy that ships data to the public internet.
 */

export class UpstreamNotPrivateError extends Error {
  constructor(readonly hostname: string) {
    super("upstream host is not on a private network: " + hostname);
    this.name = "UpstreamNotPrivateError";
  }
}

const PRIVATE_V4 = [/^10\./, /^127\./, /^192\.168\./, /^169\.254\./];

export function isPrivateHostname(rawHostname: string): boolean {
  const host = rawHostname.trim().toLowerCase().replace(/^\[|\]$/g, "");
  if (!host) return false;
  if (host === "localhost" || host === "::1" || host.endsWith(".localhost")) return true;
  if (host.endsWith(".internal") || host.endsWith(".local")) return true;
  if (/^172\.(1[6-9]|2[0-9]|3[01])\./.test(host)) return true;
  return PRIVATE_V4.some((pattern) => pattern.test(host));
}

/** Throws unless the URL is http(s) and its host is private. */
export function assertPrivateUpstream(rawUrl: string): URL {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new UpstreamNotPrivateError(rawUrl);
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new UpstreamNotPrivateError(parsed.hostname);
  }
  if (!isPrivateHostname(parsed.hostname)) {
    throw new UpstreamNotPrivateError(parsed.hostname);
  }
  return parsed;
}
