# KodNest Premium Build System

Design system for a serious B2C product. Calm, intentional, coherent, confident. Not flashy, not loud, not playful.

---

## Design philosophy

- **Calm, intentional, coherent, confident**
- No gradients, glassmorphism, neon, or animation noise
- One mind designed it — no visual drift

---

## Color system (max 4 in use)

| Token | Value | Use |
|-------|--------|-----|
| `--kn-background` | `#F7F6F3` | Page and surface background |
| `--kn-text` | `#111111` | Primary text |
| `--kn-accent` | `#8B0000` | Primary actions, links, focus |
| `--kn-success` | `#4A6B4A` | Success, shipped state |
| `--kn-warning` | `#8B6914` | In progress, warning state |

Borders use `--kn-border` (rgba of text). No other colors.

---

## Typography

- **Headings:** `--kn-font-serif` (Georgia), large, confident, generous spacing. Use `.kn-heading`.
- **Body:** `--kn-font-sans` (system UI), 16–18px, line-height 1.6–1.8. Use `.kn-text-block` for max-width 720px.
- No decorative fonts, no random sizes.

---

## Spacing (strict scale)

Use only: **8px, 16px, 24px, 40px, 64px**

| Token | Value |
|-------|--------|
| `--kn-space-1` | 8px |
| `--kn-space-2` | 16px |
| `--kn-space-3` | 24px |
| `--kn-space-4` | 40px |
| `--kn-space-5` | 64px |

Never use 13px, 27px, etc. Whitespace is part of the design.

---

## Global layout structure

Every page must follow:

1. **Top Bar** — Left: project name. Center: progress (Step X / Y). Right: status badge (Not Started / In Progress / Shipped).
2. **Context Header** — Large serif headline, one-line subtext, clear purpose, no hype.
3. **Primary Workspace (70%)** — Main product interaction. Clean cards, predictable components.
4. **Secondary Panel (30%)** — Step explanation, copyable prompt box, actions: Copy, Build in Lovable, It Worked, Error, Add Screenshot.
5. **Proof Footer** — Checklist: □ UI Built □ Logic Working □ Test Passed □ Deployed. Each requires user proof.

Classes: `.kn-app`, `.kn-topbar`, `.kn-context-header`, `.kn-main`, `.kn-workspace`, `.kn-panel`, `.kn-proof-footer`.

---

## Components

- **Primary button:** `.kn-btn.kn-btn--primary` — solid deep red. **Secondary:** `.kn-btn.kn-btn--secondary` — outlined.
- Same hover and border radius everywhere: `--kn-radius: 6px`, `--kn-transition: 150ms ease-in-out`.
- **Inputs:** `.kn-input`, `.kn-textarea` — clean borders, no heavy shadows, clear focus.
- **Cards:** `.kn-card` — subtle border, no drop shadows, padding from spacing scale.
- **Badges:** `.kn-badge`, `.kn-badge--not-started`, `.kn-badge--progress`, `.kn-badge--shipped`.
- **Prompt box:** `.kn-prompt-box` inside `.kn-panel__section`.
- **Proof checklist:** `.kn-proof-item` with checkbox + label in `.kn-proof-footer__checklist`.

---

## Interaction

- Transitions: 150–200ms, ease-in-out. No bounce, no parallax.

---

## Error & empty states

- **Errors:** `.kn-error-box` — explain what went wrong and how to fix. Never blame the user.
- **Empty:** `.kn-empty-state` — provide next action. Never feel dead.

---

## File structure

```
design-system/
  tokens.css      # Colors, typography, spacing, layout, component tokens
  base.css        # Reset, body, headings, text blocks, focus
  layout.css      # Top bar, context header, main, workspace, panel, proof footer
  components.css  # Buttons, badges, inputs, cards, panel, proof items, error/empty
  index.css       # Single import entry
  DESIGN_SYSTEM.md
```

Link `design-system/index.css` in your app. No product features are included; this is the design system only.
