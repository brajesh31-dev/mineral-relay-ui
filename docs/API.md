# Component API

Every component exposes `value` and `disabled` as properties and attributes. Native user input emits the composed, bubbling `mineral-value-change` event with `detail.value`. A programmatic change draws immediately or animates to the target without replaying a user event. Numeric values are rounded/clamped and invalid numbers ignored.

| Tag | Value | Default |
| --- | --- | --- |
| `mineral-prism` | 0 uncoupled or 1 coupled. A hold changes cradle preload and momentary flash, not the binary value. | 0 |
| `mineral-azimuth` | Integer 0–100 illustrated travel range. | 40 |
| `mineral-tray` | 0 quartz, 1 calcite, 2 mica. | 0 |
| `mineral-gate` | Defensive copy of `[lower, upper]` between 0 and 100. The markup attribute accepts a comma pair; the native ranges cannot cross. | [24, 76] |
| `mineral-press` | Integer 0–4 stamped slots. | 0 |
| `mineral-settle` | Integer 0–100 progress in a 3.2-second illustrated cycle. Emits at completion or changed reset. Programmatic changes pause the cycle first. | 0 |
| `mineral-matrix` | Bitmask: amber=1, lilac=2, pearl=4. Combine bits for independent optics. | 1 |
| `mineral-balance` | Left relative share 0–100; right is complementary. | 50 |
