# Distribution

| Channel | Required verification |
| --- | --- |
| Static source | The exact build and all nine routes locally. |
| Pages | Successful push checks and a live version marker for the exact main SHA. |
| GitHub Packages | Each of nine scoped artifacts independently authenticated, installed and integrity-tested. |
| GitHub Release | New exact tag plus nine tarballs, browser ZIP, and downloaded checksum verification. |
| Public npm | Separate registry credentials and exact npmjs.com version lookup. |

A local candidate doesn't imply any live channel. To try the real standalone package without a registry:

```sh
out="$(mktemp -d)"
npm pack ./prism --pack-destination "$out"
mkdir "$out/consumer"
cd "$out/consumer"
npm init -y
npm install --offline --ignore-scripts "$out"/brajesh31-dev-mineral-relay-ui-prism-*.tgz
```

Import from a browser bundle. The GitHub Packages scope mapping and credentials are private consumer configuration; public npm is independent. See [release phases](../PHASES.md).
