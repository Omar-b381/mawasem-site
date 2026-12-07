---
version: alpha
name: Mawasem El Khairat — website
description: Design language of the Mawasem El Khairat informational website, documented from the brand logo and the approved brand constants.
colors:
  brand-green: "#3F8F52"
  brand-gold: "#F2A93C"
typography:
  sans:
    fontFamily: Cairo
---

## Overview

Informational website for Mawasem El Khairat (natural honey and natural food
products), in Arabic (default, RTL) and English. One light theme. Warm,
Egyptian family-home tone. The fixed headline is
«كل بيت له حكاية مع مواسم الخيرات».

## Colors

- Green `#3F8F52` is the primary colour: headings, primary actions, and the
  footer. Gold `#F2A93C` is the single accent per view: dividers, highlights,
  and the secondary action. No other accent colour appears in the same view.
- Surfaces are white. Text is a near-black green ink.
- No gradients anywhere. No purple or multicolour gradients.

Eyed values (≈, read from the logo image, not measured — to be confirmed
before they become tokens): deep green ≈ `#14532D` (logo calligraphy and
ribbon) and cream ≈ `#F7F9EC` (logo background). They are used in the
scaffold as approximations only. TBD: exact ink colour and exact cream
surface value.

## Typography

- Cairo is the only typeface, for Arabic and Latin. Tajawal is the fallback
  when Cairo cannot load. No other font is introduced.
- Headings are bold (700–800) with `text-balance`; body text is regular (400)
  with `text-pretty`. Numbers use `tabular-nums`.
- Letter-spacing is not modified.

## Layout

- Mobile-first. Content column is centred, `max-w-5xl`, with `px-4` gutters.
- Fixed elements use `h-dvh`, not `h-screen`, and respect safe-area insets.

## Do's and Don'ts

- Do use the logo image as-is for the hero; do not crop, redraw, or recolour it.
- Do use real product photos only; never generate product imagery.
- Do not show pickled-olive products or photos anywhere until stock returns
  (management rule, 11 November 2026). Olive oil is allowed.
- Do not put a product-name label, pill, or badge on a design; the only
  design text is the headline, and the product name lives on the jar label.
- Do not add animation unless a step explicitly requests it; when it is
  requested, animate only `transform` and `opacity`, keep feedback under
  200ms, and respect `prefers-reduced-motion`.
