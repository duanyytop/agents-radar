import { describe, it, expect, vi, afterEach } from "vitest";
import fs from "node:fs";
import { toRepoConfig, loadConfig } from "../config.ts";

// ---------------------------------------------------------------------------
// toRepoConfig
// ---------------------------------------------------------------------------

describe("toRepoConfig", () => {
  it("converts a basic entry", () => {
    const result = toRepoConfig({ id: "test", repo: "org/test", name: "Test" });
    expect(result).toEqual({ id: "test", repo: "org/test", name: "Test" });
  });

  it("includes paginated when true", () => {
    const result = toRepoConfig({ id: "test", repo: "org/test", name: "Test", paginated: true });
    expect(result).toEqual({ id: "test", repo: "org/test", name: "Test", paginated: true });
  });

  it("omits paginated when false", () => {
    const result = toRepoConfig({ id: "test", repo: "org/test", name: "Test", paginated: false });
    expect(result).not.toHaveProperty("paginated");
  });

  it("includes discussions when true", () => {
    const result = toRepoConfig({ id: "test", repo: "org/test", name: "Test", discussions: true });
    expect(result).toEqual({ id: "test", repo: "org/test", name: "Test", discussions: true });
  });

  it("omits discussions when false", () => {
    const result = toRepoConfig({ id: "test", repo: "org/test", name: "Test", discussions: false });
    expect(result).not.toHaveProperty("discussions");
  });
});

// ---------------------------------------------------------------------------
// loadConfig
// ---------------------------------------------------------------------------

describe("loadConfig", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns defaults when config file does not exist", () => {
    vi.spyOn(fs, "existsSync").mockReturnValue(false);
    const config = loadConfig("/nonexistent/config.yml");
    expect(config.cliRepos.length).toBeGreaterThan(0);
    expect(config.skillsRepo).toBe("anthropics/skills");
    expect(config.ade.id).toBe("orca");
    expect(config.adePeers.length).toBe(9);
    expect(config.infraRepos.length).toBeGreaterThan(0);
  });

  it("loads infra_repos from valid YAML", () => {
    vi.spyOn(fs, "existsSync").mockReturnValue(true);
    vi.spyOn(fs, "readFileSync").mockReturnValue(`
infra_repos:
  - id: custom-engine
    repo: org/custom-engine
    name: Custom Engine
    paginated: true
`);
    const config = loadConfig("test.yml");
    expect(config.infraRepos).toEqual([
      { id: "custom-engine", repo: "org/custom-engine", name: "Custom Engine", paginated: true },
    ]);
  });

  it("falls back to defaults for empty infra_repos", () => {
    vi.spyOn(fs, "existsSync").mockReturnValue(true);
    vi.spyOn(fs, "readFileSync").mockReturnValue("infra_repos: []");
    const config = loadConfig("test.yml");
    expect(config.infraRepos.length).toBeGreaterThan(0);
    expect(config.infraRepos[0]!.id).toBe("vllm");
  });

  it("loads cli_repos from valid YAML", () => {
    vi.spyOn(fs, "existsSync").mockReturnValue(true);
    vi.spyOn(fs, "readFileSync").mockReturnValue(`
cli_repos:
  - id: custom
    repo: org/custom
    name: Custom Tool
skills_repo: custom/skills
`);
    const config = loadConfig("test.yml");
    expect(config.cliRepos).toHaveLength(1);
    expect(config.cliRepos[0]!.id).toBe("custom");
    expect(config.skillsRepo).toBe("custom/skills");
  });

  it("falls back to defaults for empty cli_repos", () => {
    vi.spyOn(fs, "existsSync").mockReturnValue(true);
    vi.spyOn(fs, "readFileSync").mockReturnValue("cli_repos: []");
    const config = loadConfig("test.yml");
    expect(config.cliRepos.length).toBeGreaterThan(0);
    expect(config.cliRepos[0]!.id).toBe("claude-code");
  });

  it("falls back to defaults for empty skills_repo", () => {
    vi.spyOn(fs, "existsSync").mockReturnValue(true);
    vi.spyOn(fs, "readFileSync").mockReturnValue("skills_repo: ''");
    const config = loadConfig("test.yml");
    expect(config.skillsRepo).toBe("anthropics/skills");
  });

  it("parses ade from YAML", () => {
    vi.spyOn(fs, "existsSync").mockReturnValue(true);
    vi.spyOn(fs, "readFileSync").mockReturnValue(`
ade:
  id: myade
  repo: org/myade
  name: My ADE
  paginated: true
`);
    const config = loadConfig("test.yml");
    expect(config.ade).toEqual({ id: "myade", repo: "org/myade", name: "My ADE", paginated: true });
  });

  it("falls back to default ade when incomplete", () => {
    vi.spyOn(fs, "existsSync").mockReturnValue(true);
    vi.spyOn(fs, "readFileSync").mockReturnValue("ade:\n  id: partial\n");
    const config = loadConfig("test.yml");
    expect(config.ade.id).toBe("orca");
  });
});
