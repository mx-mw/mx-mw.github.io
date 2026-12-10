---
title: Rover suspension mount and motor housing
summary: Structural and integration work on the Sydney Interplanetary Rover Initiative's competition rover.
year: 2026 - now
status: In progress
role: Structures and integration, SIRI
stack: [Onshape, FEA, Design for manufacture, Electronics]
featured: true
order: 1
cover: "@media/siri/rover.jpg"
coverAlt: The SIRI rover on grass, with its maroon electronics box and white 3D printed wheels.
gallery:
  - image: "@media/siri/suspension-mount-a.png"
    caption: The first of the two redesigned suspension parts, bolted to the chassis extrusions.
  - image: "@media/siri/suspension-mount-b.png"
    caption: The second redesigned part, a box-section joint, modelled in Onshape.
  - image: "@media/siri/housing-cap.png"
    caption: Redesigned housing cap, so the drive and steering motor electronics share one sealed housing.
---

The Sydney Interplanetary Rover Initiative is a student team at the University of Sydney building a rover for the Australian Rover Challenge and the University Rover Challenge. I work in two subsystems: structures, and integration.

## Suspension mount

The rover's suspension mount needed a redesign. The previous design was weak, overcomplicated and difficult to align, and because manufacturing had not been considered properly the parts had to be modified during assembly. That weakened them further and invalidated the FEA that had supported the design.

Strength, manufacturability and simplicity were the priorities for the replacement. I produced both CAD models in Onshape, and as a team we are finalising materials and running FEA to validate them under the rover's operating loads.

The hardest part was not the geometry. It was communicating dimensions and interface requirements between team members. All my previous design work had been solo, and learning to specify a part so someone else can build against it is what I have worked hardest at.

## Moving the drive motor controller

In integration, I am moving the drive motor controller away from the drive motor and into the compartment above the steering motor. This improves thermals and lets the drive motor compartment be sealed against dust. It involved choosing a remote encoder for the controller, modelling a new housing cap, and learning how to keep sensor signals clean over a longer cable run than the controller was designed for.
