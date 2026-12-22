---
tags:
  - almanac
  - night/polar
station: "[[Tromsø]]"
date: 2026-12-21
latitude: 69.65
noon altitude: -3.09
observed: true
aliases:
  - Mørketid
---

The sun has been below the horizon since late November, and the light has not gone out. At noon it stands three degrees under the sea, close enough to turn the south blue for a few hours. We call the season dark, but what it really does is slow the [[Twilight|twilight]] down until you can ==watch it being made==. #almanac

## What the noon still gives

Altitude at noon is `90 - latitude + declination`. Tonight that comes to −3.09°, which is still [[Twilight#Civil|civil twilight]]: enough to read a page outdoors, not enough for a shadow.

> [!tip] Look south, then turn around
> The blue belt opposite the sun is the shadow of the Earth. It rises as the light goes, and the pink band above it is the last of the day.

| Twilight     | Sun below horizon | What you lose     |
| ------------ | ----------------: | ----------------- |
| Civil        |          0° to 6° | Colour, then text |
| Nautical     |         6° to 12° | The horizon       |
| Astronomical |        12° to 18° | The last grey     |

### Before the clouds

- [x] Level the tripod and leave it out to cool
- [x] Set the red lamp, not the white one
- [ ] Count the bands in [[Aurora, 18 December|the aurora]] again
- [ ] Ask [[Ingrid]] for her [[Halo at 22 degrees|halo]] frames

```python
from math import radians, degrees, sin, cos, asin

def altitude(lat: float, dec: float, hour: float) -> float:
    """Sun above the horizon, in degrees."""
    h = radians(15 * (hour - 12))
    a, d = radians(lat), radians(dec)
    return degrees(asin(sin(a) * sin(d) + cos(a) * cos(d) * cos(h)))

print(f"{altitude(69.65, -23.44, 12):.2f}")  # -3.09
```

> Night was dark and swarthy, as befitted her kin.

That line is from the [[Prose Edda]], where [[Nótt]] drives ahead and her son [[Dagr]] follows.[^1] The order matters. The day is the one that has to catch up.

[^1]: *Gylfaginning*, chapter 10. The wording here is a loose translation.
