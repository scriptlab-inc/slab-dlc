import { execFileSync } from "node:child_process";
import { analyzeCommits as analyzeAll } from "@semantic-release/commit-analyzer";
import { generateNotes as generateAllNotes } from "@semantic-release/release-notes-generator";

// Only the commits main records itself, one merge per pull request, decide the
// version; the upstream commits an upstream sync brings in sit on the merged
// branch beside them and are not counted. This holds while main takes pull
// requests as merge or squash commits whose first line is the pull request's
// title (the repository's merge settings), and nobody pushes to main directly.
function mainLineCommits({ cwd, commits, lastRelease }) {
  const onMain = new Set(
    execFileSync("git", ["rev-list", "--first-parent", `${lastRelease.gitHead}..HEAD`], { cwd, encoding: "utf8" })
      .split("\n")
      .filter(Boolean),
  );
  return commits.filter((commit) => onMain.has(commit.hash));
}

const quiet = { log() {}, error() {} };

export async function analyzeCommits({ major, ...analyzerConfig }, context) {
  if (!context.lastRelease.version) {
    context.logger.log("No slab-v tag yet: the first version is tagged by hand.");
    return null;
  }
  const commits = mainLineCommits(context);
  if (major) {
    // A second run started by hand before the first one tagged would
    // otherwise raise the major version twice over the same commits.
    if (commits.length === 0) throw new Error(`Nothing on main since ${context.lastRelease.gitTag} to release.`);
    return "major";
  }
  const type = await analyzeAll(analyzerConfig, { ...context, commits });
  if (type === "major") {
    const marked = [];
    for (const commit of commits) {
      if ((await analyzeAll(analyzerConfig, { ...context, logger: quiet, commits: [commit] })) === "major") {
        marked.push(commit.subject);
      }
    }
    throw new Error(
      `Marked as breaking since ${context.lastRelease.gitTag}: ${marked.join("; ")}. ` +
        "No version is released until a newer slab-v tag is on main: run this workflow by hand with major set, " +
        "or, if the mark is a mistake, tag the intended slab-v version by hand on that merge or a later commit on main " +
        "(a tag made by hand gets no GitHub Release).",
    );
  }
  return type;
}

export async function generateNotes(pluginConfig, context) {
  return generateAllNotes(pluginConfig, { ...context, commits: mainLineCommits(context) });
}
