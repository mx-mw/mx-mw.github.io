---
title: Airfoil optimisation research
summary: A comparison of five parameterisation methods against five optimisation algorithms for hydrofoil sections. 2nd in Physics, STANSW Young Scientist Awards 2025.
year: 2024
status: Complete
role: HSC Science Extension major work
stack: [Python, XFoil, SciPy, PyTorch]
featured: true
order: 2
cover: "@media/airfoil-research/ga-sca-convergence.png"
coverAlt: Convergence of the objective function over 500 iterations for each parameterisation method, using the genetic algorithm and the sine cosine algorithm.
links:
  - label: Paper (PDF)
    url: /files/airfoil-optimisation-paper.pdf
  - label: Source and data
    url: https://github.com/mx-mw/scx_project
gallery:
  - image: "@media/airfoil-research/pso-convergence.png"
    caption: A noisy convergence curve from one of the trust-region runs.
---

*Comparative analysis of the performance of airfoil parameterisation and optimisation methods* was my research project for HSC Science Extension.

Optimising an airfoil's cross-section comes down to two choices: how the shape is described (the parameterisation) and how the search is run (the optimisation algorithm). I compared combinations of five of each on their ability to maximise the lift to drag ratio, coupling XFoil to the optimisers and including a BSpline-GAN parameterisation alongside the classical methods.

Each run lasted five hundred iterations, with Reynolds number, Mach number and angle of attack held at values measured from a sailing hydrofoil. NURBS with the genetic algorithm, Hicks-Henne bump functions with particle swarm optimisation, and NURBS with particle swarm optimisation performed statistically equivalently under Welch's t-test, and ahead of the rest.

The project placed 2nd in the Physics category of the STANSW Young Scientist Awards in 2025.
