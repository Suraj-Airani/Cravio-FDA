# Order Food Online from Delivery Restaurants

## Overview

**Product:** Order Food Online from Delivery Restaurants
**URL:** https://www.zomato.com/delivery
**Surface type:** e-commerce
**Audience:** Consumers and shoppers
**Brand character:** Product-focused shopping experience with a rich, diverse color palette and a complementary two-font typographic system.

### Design Principles

- Trust signals first — credibility reduces friction more than clever copy.
- Clear path to action — one primary CTA per view, never stacked.
- Speed over polish — perceived performance is part of the design system.

## Colors

| Token | Value | Role |
|-------|-------|------|
| color-12 | `#F8F8F8` | Background |
| color-1 | `#1C1C1C` | Text Primary |
| color-3 | `#0000EE` | Text Primary |
| color-4 | `#696969` | Text Primary |
| color-7 | `#828282` | Text Secondary |
| color-8 | `#9C9C9C` | Text Secondary |
| color-5 | `#FF5200` | Accent |
| color-6 | `#FFA700` | Accent |
| color-11 | `#E8E8E8` | Border |
| color-2 | `#0E5020` | Background Dark |
| color-9 | `#B5B5B5` | Text Light |
| color-10 | `#CFCFCF` | Text Light |
| color-13 | `#FFFFFF` | Text Light |

## Typography

**Font stack:** Okra, Times New Roman

| Level | Size | Usage |
|-------|------|-------|
| text-xs | 0px | Captions, metadata |
| text-sm | 6px | Labels, secondary text |
| text-base | 9px | Body text (default) |
| text-lg | 12px | Subheadings, emphasis |
| text-xl | 14px | Section headings |
| text-2xl | 16px | Section headings |
| text-3xl | 18px | Section headings |
| text-4xl | 20px | Section headings |
| text-9 | 30px | General use |

**Weight scale:** 300 · 400 · 500 · 600
**Line heights:** 36px · 20.4px · 12px · 32px · 18px · 21px · 16px · 27px · 17px

## Spacing

**Base unit:** 4px

`space-1: 1px` · `space-2: 2px` · `space-3: 3px` · `space-4: 4px` · `space-5: 5px` · `space-6: 6px` · `space-7: 8px` · `space-8: 10px` · `space-9: 12px` · `space-10: 14px` · `space-11: 16px` · `space-12: 17px` · `space-13: 20px` · `space-14: 25px` · `space-15: 32px` · `space-16: 36px` · `space-17: 40px` · `space-18: 210px`

## Shapes

**Border radius:** `radius-sm: 0px 2px 2px 0px` · `radius-md: 2px` · `radius-lg: 4px` · `radius-xl: 6px` · `radius-full: 8px` · `radius-6: 15px` · `radius-full: 50%`

## Elevation

- **shadow-sm:** `rgb(232, 232, 232) 0px -0.5px 0px 0px inset`
- **shadow-md:** `rgba(54, 54, 54, 0.06) 0px 1px 2px 0px`
- **shadow-lg:** `rgba(0, 0, 0, 0.2) 0px 3px 5px -1px, rgba(0, 0, 0, 0.14) 0px 6px 10px 0px, rgba(0, 0, 0, 0.12) 0px 1px 18px 0px`
- **shadow-xl:** `rgba(28, 28, 28, 0.08) 0px 2px 8px 0px`
- **shadow-5:** `rgba(0, 0, 0, 0.08) 0px 3px 12px 0px`

## Motion

- **duration-fast:** `all`
- **duration-fast:** `none`
- **duration-base:** `opacity 0.25s, transform 0.25s`
- **duration-base:** `opacity 0.25s ease-out`
- **duration-base:** `opacity 0.25s linear, visibility 0.25s linear, height 0.25s cubic-bezier(0.52, 0.16, 0.24, 1)`
- **duration-base:** `opacity 0.25s linear, height 0.56s cubic-bezier(0.52, 0.16, 0.24, 1)`
- **duration-base:** `transform 0.25s ease-in-out`
- **duration-slow:** `transform 0.45s ease-in-out`
- **duration-slow:** `1.5s linear infinite forwards jCOzbu`

## Components

- **Buttons:** 14 detected
- **Links:** 217 detected
- **Inputs:** 7 detected
- **Navigation:** 5 elements
- **Lists:** 2 detected
- **Images:** 68 detected

## Do's and Don'ts

### Do

- Reference tokens by name, not raw values — agents and developers should use `color.text.primary`, not `#171717`.
- Define all interactive states: default, hover, focus-visible, active, disabled.
- Use the spacing scale for all padding, margin, and gap values.
- Write content in sentence case. Reserve ALL CAPS for acronyms only.
- Test every component at the smallest and largest breakpoint before shipping.

### Don't

- Do not introduce colors outside the extracted palette.
- Do not use arbitrary spacing values — stick to the scale.
- Do not mix border-radius values. Pin to the detected set (0px 2px 2px 0px, 2px, 4px, 6px, 8px, 15px, 50%).
- Do not stack more than one primary CTA per viewport.
- Do not use red for non-error UI — reserve it for destructive actions and warnings.
- Do not ship components without defining hover, focus-visible, and disabled states.

## Writing Tone

Persuasive, benefit-driven, trustworthy. Active voice, urgency without pressure.

## Authoring Workflow

When creating or updating a component guideline for this system, follow this sequence:

1. **State the intent** — one sentence on what the component does and why it exists.
2. **Map tokens** — list every color, spacing, typography, and radius token the component uses. No raw values.
3. **Define anatomy** — break the component into named parts (container, label, icon, etc.) with their token assignments.
4. **Specify states** — document every state: default, hover, focus-visible, active, disabled, loading, error, empty.
5. **Describe interactions** — keyboard, pointer, and touch behavior, including edge cases (long content, overflow, truncation).
6. **Add accessibility criteria** — write testable pass/fail checks (e.g. "focus ring must be visible at 3:1 contrast").
7. **List anti-patterns** — concrete examples of misuse with a brief explanation of why each is wrong.
8. **Close with a QA checklist** — a mechanical list of verifiable items (see Definition of Done below).

## Required Output Structure

Every component guideline produced from this system must contain these sections, in order:

1. Overview — purpose, when to use, when not to use.
2. Tokens and foundations — all referenced tokens from the tables above.
3. Anatomy and variants — named parts, variant matrix, responsive behavior.
4. States and interactions — full state table, keyboard/pointer/touch behavior.
5. Accessibility — ARIA attributes, contrast requirements, focus management, screen reader behavior.
6. Content guidelines — copy length, tone, capitalisation, placeholder text rules.
7. Anti-patterns — explicit examples of what not to build, with reasoning.

## Component Requirements

Every component built against this system must:

- Reference only tokens defined in the tables above — no hardcoded hex, px, or font values.
- Define all interactive states: default, hover, focus-visible, active, disabled, loading, error.
- Specify responsive behavior at the smallest and largest supported breakpoint.
- Handle edge cases: empty state, overflow / truncation, maximum content length.
- Include keyboard navigation (Tab, Enter, Escape, Arrow keys where applicable).
- Document ARIA roles, labels, and live-region behavior where relevant.
- Include known page component density: - **Buttons:** 14 detected
- **Links:** 217 detected
- **Inputs:** 7 detected
- **Navigation:** 5 elements
- **Lists:** 2 detected
- **Images:** 68 detected

## Definition of Done

A component is not complete until every item below is checked:

- Renders correctly in its default state (smoke test).
- All states documented and visually verified (hover, focus, disabled, loading, error, empty).
- All visual values use design tokens — zero hardcoded values.
- Keyboard navigation works without a pointer.
- No critical accessibility violations (contrast, ARIA, focus order).
- Tested at smallest and largest breakpoint.
- Anti-patterns section lists at least one concrete misuse example.
- Documentation covers purpose, usage, props/API, and limitations.
