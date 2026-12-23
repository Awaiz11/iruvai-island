# Iruvai

**Live:** https://iruvai-island.vercel.app

![A seaplane above the atolls](img/cover.jpg)

A concept website for a made-up private island in the Maldives. Scrolling takes you from a seaplane at 600 metres down to the island, into a water villa, through its glass floor and along the reef to 15 metres, then back up to a beach at night.

## What is in it

- One continuous 3D scene in three.js. There are no 3D models: the island, palms, villas, seaplane, corals, turtle, sharks and manta rays are all built in code.
- Water that works from the air, at eye level and from below, with colour that follows the real depth of the sea floor.
- A villa you can see in the morning, at sunset and at night.
- Glowing plankton that follows the pointer on the night beach.
- An altimeter that shows your height or depth and opens the menu.
- Villa plans, a month-by-month season guide and a booking form with validation. Nothing is sent.
- Picture quality that adjusts itself to the visitor's graphics chip. Add `?q=0` for the best quality or `?q=5` for the lightest.
- Keyboard support, reduced-motion support and layouts from phone to wide desktop.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page content and styles |
| `app.js` | Menu, altimeter, villas, seasons and booking |
| `scene.js` | The 3D scene |
| `img/` | Stills rendered from the scene |

It is a static site with no build step. Serve the folder with any web server.

Designed and built by [Muhammad Aawaiz Ijaz](https://portfolio1-hazel-seven.vercel.app).
