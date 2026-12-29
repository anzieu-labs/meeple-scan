import { describe, expect, it } from "vitest";

import { withVerifiedSsl } from "./database-url";

describe("withVerifiedSsl", () => {
  it.each(["prefer", "require", "verify-ca"])("replaces sslmode=%s, keeping the rest of the URL", (mode) => {
    expect(withVerifiedSsl(`postgresql://u:p@host/db?sslmode=${mode}&channel_binding=require`)).toBe(
      "postgresql://u:p@host/db?sslmode=verify-full&channel_binding=require",
    );
    expect(withVerifiedSsl(`postgresql://u:p@host/db?channel_binding=require&sslmode=${mode}`)).toBe(
      "postgresql://u:p@host/db?channel_binding=require&sslmode=verify-full",
    );
  });

  it.each([
    "postgresql://u:p@localhost/db",
    "postgresql://u:p@localhost/db?sslmode=disable",
    "postgresql://u:p@host/db?sslmode=verify-full",
  ])("leaves %s alone", (url) => {
    expect(withVerifiedSsl(url)).toBe(url);
  });

  it("accepts a missing URL", () => {
    expect(withVerifiedSsl(undefined)).toBeUndefined();
  });
});
