![Mineral Relay bench plate showing a quartz prism splitting an incoming warm light into a spectrum](docs/visuals/hero.svg)

# Mineral Relay UI

[![Pages workflow](https://github.com/brajesh31-dev/mineral-relay-ui/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/brajesh31-dev/mineral-relay-ui/actions/workflows/pages.yml) · [MIT](LICENSE)

[Live gallery](https://brajesh31-dev.github.io/mineral-relay-ui/) · [v1.0.0 downloads](https://github.com/brajesh31-dev/mineral-relay-ui/releases/tag/v1.0.0) · [API](docs/API.md) · [Motion design](docs/MOTION.md)

Eight browser-native instruments from an imagined mineral bench. Press and hold the coupler to tension its brass cradle; release and the quartz moves before its spectrum gets bright. The first flash settles into a steady fan. Stone, light, copper, and etched scales are original SVG; the controls are native browser inputs.

![Prism Coupler pressure, breakthrough, and steady spectrum](docs/visuals/motion.svg)

## Contents

- [Instruments and individual packages](#instruments)
- [Run and embed from source](#work-from-source)
- [Install a verified release archive](docs/DISTRIBUTION.md#install-the-prism-from-a-release-archive)
- [Architecture and interaction flow](docs/ARCHITECTURE.md)
- [Documentation hub](#documentation-hub)

## Instruments

The links open standalone source entries for local HTTP use. Each control also has a separately installable archive in the tagged release. [Pick the correct distribution channel](docs/DISTRIBUTION.md) before installing.

| Standalone | Element | Purpose | Individual package name |
| --- | --- | --- | --- |
| [Prism Coupler](prism/index.html) | `mineral-prism` | Tension the cradle, then couple the prism to split the light. | `@brajesh31-dev/mineral-relay-ui-prism` |
| [Facet Azimuth](azimuth/index.html) | `mineral-azimuth` | Rotate the facet target and watch the index settle against the etched wheel. | `@brajesh31-dev/mineral-relay-ui-azimuth` |
| [Specimen Tray](tray/index.html) | `mineral-tray` | Slide the tray to view its three different specimens. | `@brajesh31-dev/mineral-relay-ui-tray` |
| [Light Gate Band](gate/index.html) | `mineral-gate` | Set two physical-looking aperture marks without crossing their ranges. | `@brajesh31-dev/mineral-relay-ui-gate` |
| [Stamp Index](press/index.html) | `mineral-press` | Index four specimen slots with a stone stamp, then reset the plate. | `@brajesh31-dev/mineral-relay-ui-press` |
| [Settling Viewer](settle/index.html) | `mineral-settle` | Run a short illustrated settling cycle, pause it, or clear the chamber. | `@brajesh31-dev/mineral-relay-ui-settle` |
| [Optic Matrix](matrix/index.html) | `mineral-matrix` | Open amber, lilac, and pearl channels independently. | `@brajesh31-dev/mineral-relay-ui-matrix` |
| [Sample Balance](balance/index.html) | `mineral-balance` | Shift the sample load left or right and let the scale settle. | `@brajesh31-dev/mineral-relay-ui-balance` |

## Work from source

```sh
npm run build:pages
python3 -m http.server 8080 --directory site
```

Open `http://localhost:8080/` for all eight, or `http://localhost:8080/prism/` for only the coupler. Nothing needs a remote runtime asset. [An offline tarball works without publication](docs/DISTRIBUTION.md).

```html
<mineral-prism value="0"></mineral-prism>
<output id="status">Uncoupled</output>
<script type="module">
  import "./prism/prism.js";
  document.querySelector("mineral-prism").addEventListener("mineral-value-change", ({detail}) => {
    document.querySelector("#status").value = detail.value ? "Coupled" : "Uncoupled";
  });
</script>
```

Serve the example from the checkout root. A standalone module registers one element; use the umbrella only if you want all eight. Programmatic `value` changes don't emit a user event.

## Documentation hub

| What to check | Guide |
| --- | --- |
| Values and events | [API](docs/API.md) |
| Physical cues and exact resting states | [Motion design](docs/MOTION.md) |
| Native keyboard, touch, and reduced motion | [Accessibility](ACCESSIBILITY.md) |
| Standalone structure and exact Pages build identity | [Architecture](docs/ARCHITECTURE.md) |
| Registry separation and release requirements | [Distribution](docs/DISTRIBUTION.md) · [Release phases](PHASES.md) |
| Reproduce quality checks | [Verification](docs/VERIFICATION.md) |
| Contribute and report | [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Security](SECURITY.md) |
| Original visuals and structured index | [Notices](NOTICE.md) · [llms.txt](llms.txt) |

These purely fictional illustrations do not measure minerals or provide real lab procedures. Original work by Brajesh Kumar, under the [MIT License](LICENSE).
