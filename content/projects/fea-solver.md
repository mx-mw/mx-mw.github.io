---
title: Beam FEA solver
summary: A Timoshenko beam finite element solver written from scratch, used to size hydrofoil thickness and torsional stiffness.
year: 2025
status: Complete
stack: [Rust, nalgebra]
featured: false
order: 5
cover: "@media/fea-solver/beam-deflection.png"
coverAlt: Plot of a beam deflected under two point loads and a moment, with the vertical scale greatly exaggerated.
links:
  - label: Source
    url: https://github.com/mx-mw/FEA_solver
---

I wrote this before starting my degree, as an extension of my airfoil research. I used it to model the stiffness of hydrofoils, to find their minimum thickness and torsional stiffness constraints. It was validated against analytical beam deflections.

Once I started university I realised the tools available there are far more capable, and likely more accurate. It was still worth doing: it gave me a head start on the linear algebra, calculus and physics in my first semester.
