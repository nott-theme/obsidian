# NOTT for Obsidian

Nótt, Rökkr and Dagr, the dark, graphite and light variants of [NOTT theme](https://github.com/nott-theme/nott), for Obsidian.

<!-- screenshots -->
<p><img src="images/nott.png" alt="NOTT Nótt in Obsidian"></p>

<p><img src="images/rokkr.png" alt="NOTT Rökkr in Obsidian"></p>

<p><img src="images/dagr.png" alt="NOTT Dagr in Obsidian"></p>
<!-- /screenshots -->

## What it does

- **Marks in the margin.** The `#` of a heading and the `>` of a quote stand outside the text, in the same place while you read and while you write. Words do not move when you start to edit a line.
- **One caret.** The caret is the only thing in its colour. A second one stands behind the name of the open file in the file tree.
- **Notes coloured like source.** Links, code, tags, numbers and dates take the colours that the [spec](https://github.com/nott-theme/nott/blob/main/SPEC.md) gives them in code.
- **A horizon in an empty tab.** Night, twilight or day, depending on the variant.
- **Twenty task states**, from `[/]` in progress to `[!]` important.
- **Readable text.** Text reaches 4.5:1 (WCAG AA) on the ground it stands on, in every variant.

It works on desktop, tablet and phone, uses the fonts you have, and loads nothing from the network. Dataview, Tasks, Kanban and Calendar take the look of the theme.

<p><img src="images/horizon.png" alt="An empty tab in Nótt, Rökkr and Dagr"></p>

## Install

1. Download `manifest.json` and `theme.css` from the [latest release](https://github.com/nott-theme/obsidian/releases/latest).
2. Put both files into `.obsidian/themes/NOTT` in your vault. The folder name has to be `NOTT`.
3. In Obsidian, open **Settings → Appearance** and choose **NOTT** under **Themes**.

**Base color scheme** switches between Nótt (dark) and Dagr (light).

## Rökkr

Obsidian knows one dark and one light side, so Rökkr takes the place of Nótt. There are two ways to turn it on:

- With the [Style Settings](https://github.com/mgmeyers/obsidian-style-settings) plugin: open **Settings → Style Settings → NOTT** and set **Dark variant** to **Rökkr**.
- Without a plugin: put [`snippets/nott-rokkr.css`](snippets/nott-rokkr.css) into `.obsidian/snippets` in your vault and turn it on under **Settings → Appearance → CSS snippets**.

Style Settings also has switches for rose headings, for hiding the marks in the margin and for hiding the horizon.

## Contributing

Issues and pull requests are welcome. The colours come from the palette in [nott-theme/nott](https://github.com/nott-theme/nott), so a colour change starts there. `node scripts/check.mjs` compares the theme with that palette and checks the contrast. The folder [`demo-vault`](demo-vault) holds a note for every element.

## License

[MIT](./LICENSE)
