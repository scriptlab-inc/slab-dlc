// slab-dlc's own versions. The tags carry a prefix of their own so the
// upstream v* tags this fork shares neither count as its releases nor start
// .github/workflows/release.yml. The repository is named here because the
// root package.json still names the upstream one, which semantic-release would
// otherwise publish to.
export default {
  repositoryUrl: "https://github.com/scriptlab-inc/slab-dlc.git",
  branches: ["main"],
  tagFormat: `slab-v\${version}`,
  plugins: [
    [
      "./main-line-commits.mjs",
      { preset: "conventionalcommits", major: process.env.SLAB_RELEASE_MAJOR === "true" },
    ],
    ["@semantic-release/github", { successComment: false, failComment: false, releasedLabels: false }],
  ],
};
