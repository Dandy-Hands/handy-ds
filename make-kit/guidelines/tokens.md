# Tokens

Tokens are CSS variables. The token `hds/sem/color/content/muted/fg` is `var(--hds-sem-color-content-muted-fg)`.

Use only `--hds-sem-*`. Never use `--hds-prim-*`.

## Values and units

| Tokens | Value |
|---|---|
| `measure`, `radius`, `typography` size and leading | `rem` lengths |
| `border` | `px` lengths |
| `typography` weight | Unitless number (`400`, `700`) |
| `typography` tracking | `em` length |
| `elevation` | A full `box-shadow` value |
| `motion` duration | `ms` |

Every value already has its unit. Do not append `px`. A step name such as `400` is not a pixel value: `space/400` is `1rem`.

In component props, give the step as a string: `gap="400"`, not `gap={16}`.

## Color

Choose the category by purpose.

| Purpose | Variables |
|---|---|
| Text and icons | `--hds-sem-color-content-{strong,default,muted,accent,link}-fg` |
| Containers | `--hds-sem-color-surface-{sunken,base,raised,floating,modal}-{bg,border}` |
| Status | `--hds-sem-color-feedback-{danger,warning,success,info}-{bg,fg,border,icon}` |
| Lines | `--hds-sem-color-graphic-divider-{default,strong}` |
| Clickable | `--hds-sem-color-action-{primary,secondary,tertiary,danger}-{default,hover,active,disabled,selected}-{bg,fg,border}` |
| Inputs | `--hds-sem-color-field-{default,hover,focus,error,disabled,checked}-{bg,fg,border,placeholder}` |

## Charts

- Series: `--hds-sem-color-graphic-categorical-1` to `-8`
- Low to high: `--hds-sem-color-graphic-sequential-1` to `-9`
- Below and above a midpoint: `--hds-sem-color-graphic-diverging-1` to `-9`

## Space, size, shape

- Space: `--hds-sem-measure-space-{050,100,200,300,400,600,800,1000,1200,1600,2400}`
- Size: `--hds-sem-measure-size-{200,300,400,500,600,800,1000,1200,1600,2400,3200}`
- Width: `--hds-sem-measure-width-{6400,8000,9600,12800,content,content-narrow}`
- Radius: `--hds-sem-radius-{control,container,indicator,round}`
- Border: `--hds-sem-border-{control,container,divider,focus}`
- Shadow: `--hds-sem-elevation-{raised,floating,modal}`

## Type

Use `Text`. In app CSS (for example SVG chart labels):

- `--hds-sem-typography-{display,headline,body,label,caption}-{family,weight,tracking}`
- `--hds-sem-typography-{role}-{size,leading}-{sm,md,lg}`
