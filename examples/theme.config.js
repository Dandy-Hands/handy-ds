// handy-ds theme config. Built with the theme customization tool.
// Run: hds-theme theme.config.js > theme.css
export default {
  "meta": {
    "version": "1.1.0"
  },
  "picks": {
    "action/primary/active/bg": "primary/800",
    "action/primary/default/bg": {
      "light": "primary/700",
      "dark": "primary/700"
    },
    "surface/sunken/bg": "neutral/50",
    "surface/base/bg": "neutral/50",
    "action/primary/default/fg": "primary/50",
    "field/default/bg": "neutral/50",
    "action/tertiary/hover/bg": "primary/200",
    "action/tertiary/active/bg": "primary/200",
    "action/tertiary/selected/bg": "primary/700",
    "action/tertiary/selected/fg": "primary/50",
    "surface/floating/bg": "neutral/50",
    "surface/modal/bg": "neutral/50",
    "surface/raised/bg": "neutral/50",
    "action/secondary/default/fg": "primary/800",
    "action/tertiary/default/fg": "primary/800",
    "action/danger/default/bg": "danger/700",
    "action/danger/default/fg": "neutral/50",
    "field/default/placeholder": "neutral/700",
    "field/default/border": "neutral/600"
  },
  "typography": {
    "styles": {
      "display": {
        "leading": "tight",
        "tracking": "tight"
      },
      "headline": {
        "leading": "snug"
      }
    }
  },
  "radius": {
    "control": "050",
    "container": "400"
  },
  "color": {
    "primary": "oklch(45.0% 0.232 263.7)",
    "secondary": "oklch(80.5% 0.200 79.5)",
    "contrast": -0.3,
    "lightness": {
      "min": 0.25,
      "max": 0.98,
      "curve": "ease-out",
      "strength": 0.5
    },
    "darkLightness": {
      "curve": "ease-in",
      "strength": 0.4,
      "max": 0.875,
      "min": 0.225
    }
  },
  "shadow": {
    "strength": 0.5,
    "softness": 0.5
  },
  "roles": {
    "danger": "hue-3"
  }
};
