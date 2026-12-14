# Architecture

Each root-level component directory owns its standalone HTML entry, one browser module, an npm manifest, and MIT terms. Modules embed shadow-scoped CSS and original SVG. No shared runtime imports, fonts, third-party artwork, frameworks, or canonical source subfolder. The umbrella registers all eight.

The Pages build copies explicit files with relative links and writes `version.json` with a manifest version and exact hosted `GITHUB_SHA`. A normal local build records `sha: null` unless a valid commit is provided. The release job compares the live version and SHA to the intended current main revision before any publication.
