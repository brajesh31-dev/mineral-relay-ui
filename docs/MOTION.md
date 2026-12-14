# Motion design

![Pressure, first spectrum, and settled light on the Prism Coupler](visuals/motion.svg)

The prism uses a three-part sequence: hold loads the cradle, release starts the stone's travel, then the light fan arrives after clearance. The initial glow scales with hold duration. It drops to a lower static level after the breakthrough. Reverse while travelling and interpolation starts from the current pose. A cancelled pointer input doesn't couple the prism.

Facet Azimuth uses a small temporary overrun before settling at the requested mark. Stamp Index counts one slot and sends one visible stroke. The fictional chamber visibly deposits grains over its progress and freezes both the art and progress on pause. Sample Balance uses a damped counterweight; the remaining controls take their states directly from native choices. Idle controls don't loop.

Reduced motion snaps auxiliary visuals at committed state. It retains the numeric settling progress in the browser's real progress element and omits transient sweeps/flare.
