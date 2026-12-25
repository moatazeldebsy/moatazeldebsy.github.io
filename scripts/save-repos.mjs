// Saves the public repositories next to the site, for when GitHub refuses a visitor's request.
import { writeFileSync } from "node:fs";

const FIELDS = ["id", "name", "description", "html_url", "stargazers_count", "forks_count", "language", "topics", "fork"];

try {
  const token = process.env.GITHUB_TOKEN;
  const res = await fetch("https://api.github.com/users/moatazeldebsy/repos?per_page=100&type=owner&sort=pushed", {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
  const repos = (await res.json()).filter((repo) => !repo.private);
  writeFileSync("dist/repos.json", JSON.stringify(repos.map((repo) => Object.fromEntries(FIELDS.map((f) => [f, repo[f]])))));
  console.log(`Saved ${repos.length} repositories`);
} catch (error) {
  // The site works without the copy, so this must not stop a publish.
  console.log(`::warning::Could not save the repositories: ${error.message}`);
}
