```ts
// Price Radar: flag an offer that moved past the cap
import { notify, type Offer } from "./radar";

const PRICE_CAP = 0.15;
const GTIN = /^\d{8,14}$/;

export class Watch<T extends Offer> {
  private seen = new Map<string, number>();

  async check(offer: T): Promise<boolean> {
    if (!GTIN.test(offer.gtin)) throw new TypeError(`bad GTIN ${offer.gtin}`);
    const last = this.seen.get(offer.gtin) ?? offer.price;
    const drift = (offer.price - last) / last;
    if (Math.abs(drift) < PRICE_CAP) return false;
    this.seen.set(offer.gtin, offer.price);
    await notify(`${offer.gtin} moved ${drift.toFixed(2)}`);
    return true;
  }
}
```

```rust
/// A band of twilight, by how far the sun is down.
#[derive(Debug, Clone, Copy, PartialEq)]
pub enum Band { Civil, Nautical, Astronomical, Night }

impl Band {
    pub fn of(altitude: f64) -> Option<Self> {
        match -altitude {
            d if d <= 0.0 => None,
            d if d <= 6.0 => Some(Band::Civil),
            d if d <= 12.0 => Some(Band::Nautical),
            d if d <= 18.0 => Some(Band::Astronomical),
            _ => Some(Band::Night),
        }
    }
}
```

```css
/* the caret, and nothing else */
.editor:focus-within {
  caret-color: var(--core, #f43f5e);
  background: rgb(21 21 23 / 92%);
}
```

```sql
SELECT night, max(kp) AS kp, count(*) AS frames
FROM observations
WHERE sky = 'clear' AND kp >= 4
GROUP BY night ORDER BY night DESC;
```

```bash
#!/usr/bin/env bash
for f in frames/*.raw; do
  echo "developing ${f##*/}" && convert "$f" -resize 50% "out/$(basename "$f" .raw).png"
done
```

```json
{ "station": "Tromsø", "latitude": 69.65, "observed": true, "clouds": null }
```

```diff
- const night = "dark";
+ const night = "blue";
```

```
No language. Plain text in a block.
```

Inline: `const night = true` in a sentence, and `a very long piece of inline code that has to wrap at the end of the line` after it.
