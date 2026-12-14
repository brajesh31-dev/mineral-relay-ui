# Release phases

1. Verify original artwork, demos, standalone packages and exact source locally.
2. Verify hosted green checks and a live Pages version marker on the exact main SHA.
3. Resolve applicable issues, PRs and security alerts. Attest Dependabot alert review only after actually reviewing the panel.
4. Dispatch with the intended exact SHA. The workflow independently authenticates/checks all nine packages, rechecks queues and main, and creates a new immutable tag. Never replace a version.
5. Confirm exact tag target and checksums after downloading every GitHub Release asset. Report npmjs.com separately from GitHub Packages.
