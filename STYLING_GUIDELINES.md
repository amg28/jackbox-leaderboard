# Styling Guidelines

## Purpose

Provide a clear, readable, low-fatigue UI for long Jackbox sessions with a consistent visual system across dark and light themes.

## Design Principles

- Keep hierarchy clear with layered surfaces.
- Use one strong accent color for navigation and focus.
- Keep score colors semantic (only for score actions/indicators).
- Favor readability over decoration.

## Theme Architecture

- Theme tokens: `src/theme/appTheme.ts`
- Shared layout/card styles: `src/features/leaderboard/styles.ts`
- Background assets:
  - Dark: `public/bg-dark.png`
  - Light: `public/bg-light.png`

## Dark Theme Palette

### Core surfaces

| Role | Value |
| --- | --- |
| App background | `#1F2937` |
| Secondary background | `#243447` |
| Card surface | `#2F3E53` |
| Player row surface | `#334155` |
| Card border | `#3A4A63` |

### Text

| Role | Value |
| --- | --- |
| Primary | `#F1F5F9` |
| Secondary | `#CBD5E1` |
| Muted | `#94A3B8` |
| Disabled | `#64748B` |

### Accent and interaction

| Role | Value |
| --- | --- |
| Primary accent | `#2ED3B7` |
| Accent hover | `#21BFA5` |
| Secondary accent | `#FFC857` |
| Focus glow | `0 0 0 3px rgba(46, 211, 183, 0.25)` |
| Hover surface | `rgba(20, 184, 166, 0.08)` |
| Active surface | `rgba(20, 184, 166, 0.16)` |

## Light Theme Palette

### Core surfaces

| Role | Value |
| --- | --- |
| Page gradient | `linear-gradient(135deg, #E9EEF5 0%, #DCE6F2 100%)` |
| Card background (glass) | `rgba(255,255,255,0.85)` |
| Card border (glass) | `rgba(255,255,255,0.4)` |
| Player row surface | `#F8FAFC` |
| Panel/soft surface | `#F1F5F9` |
| Border | `#E5E7EB` |

### Text

| Role | Value |
| --- | --- |
| Primary | `#111827` |
| Secondary | `#374151` |
| Muted | `#6B7280` |
| Disabled | `#9CA3AF` |

### Accent and interaction

| Role | Value |
| --- | --- |
| Primary accent | `#0EA5A4` |
| Accent hover | `#028C8C` |
| Highlight | `#F59E0B` |
| Focus glow | `0 0 0 3px rgba(14, 165, 164, 0.25)` |
| Hover surface | `rgba(14, 165, 164, 0.08)` |
| Active surface | `rgba(14, 165, 164, 0.16)` |

## Score Colors (Semantic Only)

Use tinted backgrounds + colored text/borders.

| Action | Dark text | Dark tint | Light text | Light tint |
| --- | --- | --- | --- | --- |
| `+5` | `#22C55E` | `rgba(34, 197, 94, 0.15)` | `#15803D` | `#DCFCE7` |
| `+3` | `#14B8A6` | `rgba(20, 184, 166, 0.15)` | `#047857` | `#D1FAE5` |
| `+1` | `#60A5FA` | `rgba(96, 165, 250, 0.15)` | `#0369A1` | `#E0F2FE` |
| `-1` | `#FBBF24` | `rgba(251, 191, 36, 0.15)` | `#B45309` | `#FEF3C7` |
| `-3` | `#FB923C` | `rgba(251, 146, 60, 0.15)` | `#C2410C` | `#FED7AA` |
| `-5` | `#EF4444` | `rgba(239, 68, 68, 0.15)` | `#B91C1C` | `#FEE2E2` |

## Component Rules

- Card radius: `16px`
- Button radius: `10px`
- Control height: `42px`
- App shell includes:
  - textured overlays
  - centered radial highlight in light mode
  - decorative layer opacity:
    - Dark: `0.06`
    - Light: `0.12`
- Light mode uses glass-card styling:
  - `backdrop-filter: blur(12px)`
  - `background: rgba(255,255,255,0.85)`
  - `border: 1px solid rgba(255,255,255,0.4)`
- Dark mode cards stay solid with subtle overlay blur.

## UX Consistency Rules

- Teal accent is the navigation anchor:
  - add player button
  - focus rings
  - selected player highlight
  - leaderboard left border
- Leaderboard rows always keep a left accent border.
- Recent points panel keeps an invisible vertical scrollbar and compact viewport (`maxHeight: 220`).
- Theme switch uses a floating FAB in the bottom-left corner.

## Accessibility

- Text contrast target: at least `4.5:1`.
- Button contrast target: at least `3:1`.
- Do not place text directly on decorative background layers; use card surfaces.
