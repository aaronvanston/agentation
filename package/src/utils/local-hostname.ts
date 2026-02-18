/**
 * RFC 6761 reserves localhost and subdomains of localhost for loopback use.
 * https://www.rfc-editor.org/rfc/rfc6761
 */
function isLoopbackIPv4(hostname: string): boolean {
  const octets = hostname.split(".");

  if (octets.length !== 4) {
    return false;
  }

  const parsed = octets.map((octet) => Number.parseInt(octet, 10));
  if (
    parsed.some(
      (value, index) =>
        Number.isNaN(value) ||
        value < 0 ||
        value > 255 ||
        `${value}` !== octets[index],
    )
  ) {
    return false;
  }

  return parsed[0] === 127;
}

/**
 * Determines if a hostname should be treated as local development.
 * Supports localhost subdomains (RFC 6761) and .local dev domains.
 */
export function isLocalDevelopmentHostname(hostname: string): boolean {
  const normalizedHostname = hostname.trim().toLowerCase();

  return (
    normalizedHostname === "localhost" ||
    normalizedHostname.endsWith(".localhost") ||
    normalizedHostname === "127.0.0.1" ||
    normalizedHostname === "0.0.0.0" ||
    normalizedHostname === "::1" ||
    normalizedHostname === "[::1]" ||
    isLoopbackIPv4(normalizedHostname) ||
    normalizedHostname.endsWith(".local")
  );
}
