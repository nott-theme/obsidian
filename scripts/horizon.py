"""Puts the horizon scene into theme.css, one small SVG per variant.

    python3 scripts/horizon.py <folder with nott-desktop.svg, rokkr-desktop.svg, dagr-desktop.svg>

In the dark variants the sky is raised by one step of the palette, so that its top is the
page and the cliff is the frame of the window.
"""
import pathlib
import re
import sys
from urllib.parse import quote

CSS = pathlib.Path(__file__).resolve().parent.parent / "theme.css"
SKY = {
    "nott": [("#000000", "#151517"), ("#151517", "#1E1E21"), ("#1E1E21", "#2B2B2F")],
    "rokkr": [("#181818", "#242424"), ("#242424", "#2A2A2A"), ("#2A2A2A", "#363636")],
    "dagr": [],
}


def scene(folder, variant):
    svg = (folder / f"{variant}-desktop.svg").read_text()
    sky = re.search(r'<g id="sky">.*?</g>', svg, re.S).group(0)
    raised = re.sub(
        r'(<rect[^>]*fill=")(#\w+)"',
        lambda m: m.group(1) + dict(SKY[variant]).get(m.group(2), m.group(2)) + '"',
        sky,
    )
    svg = svg.replace(sky, raised)
    svg = re.sub(r"<!--.*?-->", "", svg, flags=re.S)
    svg = re.sub(r"\s+", " ", svg)
    svg = re.sub(r"> <", "><", svg)
    svg = re.sub(r' id="[^"]*"', "", svg).replace(' transform="translate(0 0)"', "").strip()
    return 'url("data:image/svg+xml,' + quote(svg.replace('"', "'"), safe=" ='/:,.()-;") + '")'


folder = pathlib.Path(sys.argv[1])
css = CSS.read_text()
scenes = iter(scene(folder, v) for v in ("nott", "rokkr", "dagr"))
css, n = re.subn(r'(--nott-horizon-\w+: )url\("[^"]*"\)', lambda m: m.group(1) + next(scenes), css)
assert n == 3, n
CSS.write_text(css)
print("horizon written for", n, "variants")
