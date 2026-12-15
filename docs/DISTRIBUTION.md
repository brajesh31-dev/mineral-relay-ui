# Distribution

Choose the path that matches your environment. Package manifests identify scoped names but do not prove publication to a registry.

| Channel | What to use | What it proves |
| --- | --- | --- |
| GitHub Pages | [Open the gallery](https://brajesh31-dev.github.io/mineral-relay-ui/) or a route such as [Prism Coupler](https://brajesh31-dev.github.io/mineral-relay-ui/prism/). | The interactive demonstration is available without installation. The [source marker](https://brajesh31-dev.github.io/mineral-relay-ui/version.json) identifies the deployed revision. |
| Tagged GitHub Release | [Download v1.0.0](https://github.com/brajesh31-dev/mineral-relay-ui/releases/tag/v1.0.0), with a browser ZIP, the umbrella, eight individual tarballs and `SHA256SUMS`. | These immutable versioned downloads are distinct from a registry. Verify the downloaded bytes. |
| Local checkout | Follow the [project quick start](../README.md#work-from-source) and pack from the component directory. | This reproduces the package locally without distributing it. |
| GitHub Packages or public npm | Confirm a specific version on the intended registry before using a registry install command. | Neither repository tags nor local package names prove registry publication. The GitHub and npm registries are independent. |

## Install the prism from a release archive

Download `brajesh31-dev-mineral-relay-ui-prism-1.0.0.tgz` and `SHA256SUMS` from the linked release to the same directory. Run the verification before installing. The excerpt below assumes a system with `sha256sum`.

```sh
archive=brajesh31-dev-mineral-relay-ui-prism-1.0.0.tgz
sum="$(grep -F "$archive" SHA256SUMS)"
test -n "$sum" && printf '%s\n' "$sum" | sha256sum --check -
```

After the checksum passes, move the archive into the consuming project's directory or pass its absolute path. From the consumer project:

```sh
npm install --ignore-scripts ./brajesh31-dev-mineral-relay-ui-prism-1.0.0.tgz
```

Import `@brajesh31-dev/mineral-relay-ui-prism` on the client and render `<mineral-prism>`. The individual tarball registers just one custom element; choose the umbrella for the whole instrument bench. Do not import both solely to register the same instrument.

## Pack your own copy

```sh
out="$(mktemp -d)"
npm pack ./prism --pack-destination "$out"
mkdir "$out/consumer"
cd "$out/consumer"
npm init -y
npm install --offline --ignore-scripts "$out"/brajesh31-dev-mineral-relay-ui-prism-*.tgz
```

A local install is an independent smoke check, not a release. See [release phases](../PHASES.md) and [verification](VERIFICATION.md) for the maintainer gates and supported test scope.
