/** Terra design-system tokens as JS constants.
 *  Use in contexts where Tailwind classes aren't available (e.g. canvas, chart libs). */
export const TERRA_COLORS = {
  primary:              '#4a7c59',
  primaryContainer:     '#78a886',
  onPrimary:            '#ffffff',
  secondary:            '#6b6358',
  secondaryContainer:   '#f0e8db',
  tertiary:             '#705c30',
  tertiaryContainer:    '#c4a66a',
  background:           '#faf6f0',
  surface:              '#faf6f0',
  surfaceContainerLow:  '#f5f1ea',
  surfaceContainer:     '#f0ece4',
  onSurface:            '#2e3230',
  onSurfaceVariant:     '#4a4e4a',
  outline:              '#74796e',
  outlineVariant:       '#c4c8bc',
  error:                '#b83230',
} as const

export const TERRA_RADIUS = {
  default: 12,
  sm:       8,
  lg:      16,
  full:  9999,
} as const

export const TERRA_SHADOW = '0 4px 20px rgba(46, 50, 48, 0.06)' as const
