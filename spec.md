# Shade Structure Planner

A simple web app to assist in the design of EMT conduit shade structures.

## Background

EMT conduit shade structures are built modularly from the following main components:

- **Pipes.** EMT conduit pipes are used as supports and tops. Tops are always 10' long, supports are typically 8'.
- **Fittings.** The pipes slot into these and are secured via eyebolts. There are foot fittings for the supports, and cross, T, and corner fittings for the tops. Each top fitting has an additional slot to connect to a support.
- **Coverings.** Shade cloths and/or tarps are affixed to the tops to provide shade, typically with bungee balls.

In this app, we are only concerned with flat-top shade structures - no pitched roofs.

Other parts used in these shade structures:

- **Lag bolts.** These are driven through the foot fittings (1 per fitting) to secure the structure to the ground.
- **Ratchet straps.** Attached to the perimeter of the structure to stabilize it against wind, typically 1-2' away.
- **Chain link pairs.** A lag bolt is driven through one link of the pair to provide an attachment point for the ratchet straps.
- **Bungee balls.** Used to affix the coverings to the top of the structure.

## App overview

The main view of the app is a grid, which can be panned via arrow keys or click + drag, as well as zoomed in and out. The user can left-click drag rectangle selections onto the grid to define new areas of shade. Right-click drag removes areas of shade. As the user defines shaded areas, the app updates a visible count of needed equipment (supports, tops, fittings, etc) to help the user plan how much equipment is needed for the planned structure.
