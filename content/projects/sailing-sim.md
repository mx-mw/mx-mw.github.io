---
title: Sailing simulator
summary: A real-time simulator for wind-driven craft, with a custom 6-DOF physics engine.
year: 2026 - now
status: In progress
stack: [Rust, Bevy, 6-DOF dynamics]
featured: true
order: 3
cover: "@media/sailing-sim/dinghy-reaching.jpg"
coverAlt: A simple dinghy sailing on a wave field, with speed, heading, heel and apparent wind readouts.
gallery:
  - image: "@media/sailing-sim/dinghy-close.jpg"
    caption: Close view of the dinghy with its sheet eased.
progress:
  - goal: Configure arbitrary sailing craft
    status: Not started
    notes: Only a simple dinghy so far. The aim is any configuration of sails, hulls and foils, including vertically lifting foils.
  - goal: Simulate wind, waves and tides
    status: In progress
    notes: Simple waves and a constant wind field. No gusts, wind gradient or tides yet.
  - goal: Real-time, low fidelity simulation
    status: V1 complete
    notes: Lift, drag and moment coefficients for the sails and foils are precomputed; the rigid-body physics runs in real time.
  - goal: High fidelity simulation
    status: Not started
    notes: Full fluid-structure interaction for non-rigid sails, hulls and foils, with better wave, wind and tide models.
  - goal: Northbridge Sailing Club simulator
    status: Not started
    notes: A modern replacement for the club's existing simulator software.
---

A simulator for sailing boats, written in Rust on the Bevy engine with a 6-DOF physics engine of my own.

It grew out of my hydrofoil research. The end goal is a platform where any wind-driven craft can be designed, tested and optimised: dinghies, kiteboards, wingfoils, windsurfers and boats with foils.
