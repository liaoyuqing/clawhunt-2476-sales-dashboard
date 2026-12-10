import { describe, expect, it } from "vitest";
import { assertPrivateUpstream, isPrivateHostname, UpstreamNotPrivateError } from "../upstream-guard";

describe("isPrivateHostname", () => {
  it("accepts RFC1918 ranges and loopback", () => {
    for (const host of ["10.1.2.3", "192.168.8.20", "172.16.0.9", "172.31.4.4", "127.0.0.1", "::1", "localhost"]) {
      expect(isPrivateHostname(host)).toBe(true);
    }
  });

  it("accepts internal service names used for private deployments", () => {
    expect(isPrivateHostname("dashboard.internal")).toBe(true);
    expect(isPrivateHostname("sales-api.local")).toBe(true);
    expect(isPrivateHostname("api.localhost")).toBe(true);
  });

  it("rejects public hosts, public DNS names and outside-the-range 172 addresses", () => {
    for (const host of ["8.8.8.8", "172.32.0.1", "172.15.255.255", "api.example.com", "example.cn", ""]) {
      expect(isPrivateHostname(host)).toBe(false);
    }
  });
});

describe("assertPrivateUpstream", () => {
  it("returns a parsed URL for private http and https origins", () => {
    expect(assertPrivateUpstream("http://10.0.0.12:8000").hostname).toBe("10.0.0.12");
    expect(assertPrivateUpstream("https://dashboard.internal/").hostname).toBe("dashboard.internal");
  });

  it("throws a typed error for public hosts so the route can fall back to the mock", () => {
    expect(() => assertPrivateUpstream("https://api.example.com")).toThrow(UpstreamNotPrivateError);
  });

  it("throws for non-http protocols and malformed values", () => {
    expect(() => assertPrivateUpstream("ftp://10.0.0.1")).toThrow(UpstreamNotPrivateError);
    expect(() => assertPrivateUpstream("not-a-url")).toThrow(UpstreamNotPrivateError);
  });
});
