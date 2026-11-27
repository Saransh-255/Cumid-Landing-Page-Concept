// 0.5mm pen stroke width calibration:
// A standard physical memo pad is ~120mm wide.
// On our 1024x1024 canvas texture, 0.5mm equals (0.5 / 120) * 1024 = 4.27px.
// This projects to ~2.0 CSS pixels on typical screens, exactly matching a physical 0.5mm fine pen.
export const PEN_05MM_STROKE_WIDTH = 4.27;

export const PEN_COLORS = [
  { id: 'navy', label: 'Navy Gel', hex: '#16325c' },
  { id: 'black', label: 'Jet Black', hex: '#18181b' },
  { id: 'crimson', label: 'Crimson Red', hex: '#b91c1c' },
  { id: 'green', label: 'Emerald Green', hex: '#14532d' },
];
