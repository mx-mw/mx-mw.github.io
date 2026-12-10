---
title: RoofCAD
summary: A browser roof modeller that lays out solar roof tiles and produces quotes, bills of materials and yield estimates. Commissioned by FreeSuns.
year: 2026
status: In progress
role: Commissioned work for FreeSuns
stack: [TypeScript, WebGL, Google Solar API, PostgreSQL]
featured: true
order: 4
cover: "@media/roofcad/3d-preview.png"
coverAlt: 3D preview of a hipped roof covered in solar tiles, with ridge, eave and spacer courses colour-coded.
---

FreeSuns makes solar roof tiles. RoofCAD lets their customers and engineers produce an accurate quote for a roof.

A roof is traced from Google's Solar API, which gives an outline of the house and an estimate of its pitch, or drawn by hand in plan view. Either way it is solved into real hips and valleys with a live 3D preview, so the automatic approximation can be refined quickly.

RoofCAD then lays the tiles out for the best solar yield without cutting any, and produces a bill of materials and a cutting list for the trim. Using real solar data, it estimates what a year on that roof generates and what that is worth.
