# Contributing to Mineral Relay UI

The bench is a set of independent, browser-native instruments. Keep each standalone module usable on its own, preserve its accessible input, and avoid adding runtime dependencies just to support the gallery. Report an existing issue before writing a large redesign so maintainers can agree on the interaction change.

## Set up and verify

Use Node.js 24 and a local Chromium. Start in a clean checkout.

```sh
npm test
npm run build:pages
python3 -m http.server 8080 --directory site
# In a second shell:
CHROMIUM_BIN=/path/to/chromium npm run test:browser
```

Open the gallery and the affected standalone route. Use the standalone route first: it catches missing assets and accidental imports from other controls. Next test the gallery to detect multiple-registration errors and layout regressions. The local version marker has a null SHA by design; the hosted workflow supplies the commit SHA. See [verification](docs/VERIFICATION.md) for the test's scope and optional evidence captures.

## Preserve the interaction contract

1. State what changes for the person using the instrument, not only which CSS properties changed. Name the control, its initial state and expected committed value.
2. Check the normal pointer action, its keyboard equivalent, and a canceled touch gesture. Repeat with reduced motion enabled. A visual preview of a value must not emit an event until the control commits.
3. Capture the held, transition and resting states when changing choreography. For example, the prism spectrum should remain dark while the cradle preloads; the quartz moves into the beam after commitment, then the spectrum settles into its final fan.
4. Keep authored SVG and CSS with their own instrument. Use original or properly licensed assets and update the relevant notices when licensing changes. Do not add real sensor inputs or present a demo control as scientific equipment.
5. Keep a single changed file per meaningful commit. Let package tests prove that a component-only install registers only that element and that the umbrella registers all eight.

## Ask for review

Use the [interaction issue form](.github/ISSUE_TEMPLATE/interaction.yml) for browser, input or motion problems. Give the exact commit or release, browser and device, the gallery or direct route, the action sequence and the result you expected. Link a minimal fictional-data reproduction where useful.

In a pull request, include the changed behavior, tests run, and any known browser or accessibility gap. For visual changes, include short before-and-after recordings or authentic screenshots. Give reviewers a URL or exact local steps. Use the [security policy](SECURITY.md) rather than an issue for vulnerabilities or sensitive reports. See the [code of conduct](CODE_OF_CONDUCT.md) for community standards.
