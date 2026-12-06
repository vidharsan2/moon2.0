# What changed

## index.html (moon page) - latest version
- REMOVED: the digit circles, keypad and any password entry on the moon. The password is never typed here; you enter it on password.html yourself.
- Astronaut: soft warm glow that gently breathes (a touch stronger after ~15s of searching). Bigger tap area, and he stands 12 degrees closer to the side you see first (astronaut lon in the settings).
- Star gathering: when he is tapped the camera turns him into view, small stars fade in one by one around him, then drift along curved paths to a spot on the moon. When the last star arrives there is a bloom of golden light and a ring, and the password appears as plain glowing text (digit by digit, stays visible). A moment later a "Next Page" button fades in with a soft pulse; it fades out and goes to password.html.
- Reduced-motion devices skip the star flight and just show the password and the button.
- Zoom, much calmer: the fly-in is slower and stops farther from the moon (R*2.6), you can no longer zoom in as close (min distance R+2.2), wheel is about 1.4% per notch, pinch is damped and capped per event, and everything eases. Tune with wheelZoom, pinchZoom, zoomSmoothing at the top of the script. Rotation controls are unchanged.
- Captions get a soft dark fade + shadow so they stay readable on phones and desktops.
- The password still comes from "pin" in config.js (one place to change it).

## main.html / config.js / telegram-worker (unchanged from the previous round)
Wish box + Make a wish button posting to your Telegram relay; shooting star only after confirmed delivery. Setup: telegram-worker/README.md. Put your relay address in wishEndpoint in config.js.

## password.html: unchanged.

## Latest small adjustments (index.html only)
- Phones/tablets (touch screens): the first touch now settles at 92% of the "whole moon fits" distance, and a pinch can only move between 85% and 110% of it. The whole moon always stays in view (never covers the screen). Change touchStart / touchMin / touchMax in the settings. Desktop zoom is unchanged.
- Astronaut glow: brighter soft warm glow that keeps the same on-screen size at any zoom (at least ~44px across, so it is easy to spot on phones), fades out when he is behind the moon's edge, and no longer gets clipped by the surface. Tune with glowStrength and glowSize.
- His tap area is at least ~26px in radius on every screen size.
