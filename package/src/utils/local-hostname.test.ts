import { describe, expect, it } from "vitest";
import { isLocalDevelopmentHostname } from "./local-hostname";

describe("isLocalDevelopmentHostname", () => {
  it("matches localhost and localhost subdomains (RFC 6761)", () => {
    expect(isLocalDevelopmentHostname("localhost")).toBe(true);
    expect(isLocalDevelopmentHostname("app.localhost")).toBe(true);
    expect(isLocalDevelopmentHostname("preview.app.localhost")).toBe(true);
  });

  it("matches .local domains", () => {
    expect(isLocalDevelopmentHostname("demo.local")).toBe(true);
    expect(isLocalDevelopmentHostname("team.demo.local")).toBe(true);
  });

  it("matches loopback addresses", () => {
    expect(isLocalDevelopmentHostname("127.0.0.1")).toBe(true);
    expect(isLocalDevelopmentHostname("127.0.0.42")).toBe(true);
    expect(isLocalDevelopmentHostname("::1")).toBe(true);
    expect(isLocalDevelopmentHostname("[::1]")).toBe(true);
    expect(isLocalDevelopmentHostname("0.0.0.0")).toBe(true);
  });

  it("does not match non-local hostnames", () => {
    expect(isLocalDevelopmentHostname("example.com")).toBe(false);
    expect(isLocalDevelopmentHostname("local.example.com")).toBe(false);
    expect(isLocalDevelopmentHostname("localhost.example.com")).toBe(false);
  });

  it("does not match invalid loopback-style addresses", () => {
    expect(isLocalDevelopmentHostname("127.0.0.256")).toBe(false);
    expect(isLocalDevelopmentHostname("127.0.0.01")).toBe(false);
    expect(isLocalDevelopmentHostname("127.0.0")).toBe(false);
  });
});
