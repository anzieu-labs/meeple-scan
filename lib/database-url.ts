/**
 * Neon's connection strings say `sslmode=require`, which pg already treats as `verify-full` while warning on
 * every cold start that pg 9 will stop checking the server's certificate for it. Naming the mode we get keeps
 * that check and stops the warning.
 */
export function withVerifiedSsl(url: string): string;
export function withVerifiedSsl(url: string | undefined): string | undefined;
export function withVerifiedSsl(url: string | undefined) {
  return url?.replace(/([?&]sslmode=)(?:prefer|require|verify-ca)(?=&|$)/, "$1verify-full");
}
