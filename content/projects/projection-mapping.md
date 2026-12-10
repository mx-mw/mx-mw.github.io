---
title: Projection mapping
summary: Browser-controlled projection mapping, served from a Jetson Nano driving a projector.
year: 2026
status: In progress
stack: [Python, FastAPI, WebSockets]
featured: false
order: 8
links:
  - label: Source
    url: https://github.com/mx-mw/projection_mapping
---

A Python server runs on an NVIDIA Jetson Nano connected to a projector, and surfaces are mapped live from a browser on a laptop. Each surface's content is warped onto its four corners with a CSS perspective transform, so the output page needs no native graphics dependencies.

The server's scene model is the single source of truth for every surface, so a camera and OpenCV layer can later write detected corners straight into it.
