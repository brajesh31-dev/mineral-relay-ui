# Architecture

Each root-level component directory owns its standalone HTML entry, one browser module, an npm manifest, and MIT terms. Modules embed shadow-scoped CSS and original SVG. No shared runtime imports, fonts, third-party artwork, frameworks, or canonical source subfolder. The umbrella registers all eight.

The Pages build copies explicit files with relative links and writes `version.json` with a manifest version and exact hosted `GITHUB_SHA`. A normal local build records `sha: null` unless a valid commit is provided. The release job compares the live version and SHA to the intended current main revision before any publication.

## Interaction flow

The Prism Coupler is the reference interaction: preload is a visual state, not a committed value. The other instruments keep their own user-input semantics; they do not share a global motion controller.

```mermaid
flowchart TD
  A[Native pointer or keyboard input] --> B[Coupler preloads without changing value]
  B --> C{Commit or cancel?}
  C -->|Cancel| D[Restore the previous resting state]
  C -->|Commit| E[Update the instrument value]
  E --> F{Motion preference}
  F -->|Normal| G[Move quartz, flash, then settle]
  F -->|Reduced| H[Apply the final state immediately]
  E --> I[Emit one bubbling composed mineral-value-change event]
  I --> J[Host updates its own output or form field]
```

A host listens to the public event and reads `detail.value`; it should not query the shadow DOM or infer a value from the spectrum's opacity. Setting `value` programmatically updates presentation without emitting a user event. If you render on a server, register custom elements only on the client.

## Build and distribution boundaries

- The gallery imports the umbrella, while a standalone demo imports its own module.
- Package tests exercise each isolated registration in a separate consumer. This catches an accidental dependency on another instrument.
- Pages copies a fixed allowlist, not repository contents. Its version marker describes the delivered tree; it does not indicate a registry publish.
- The artwork and all labels are fictional. Nothing in a control reads sensor data, makes scientific measurements, or fetches third-party scripts.
