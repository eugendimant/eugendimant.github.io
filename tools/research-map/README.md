# Research DNA map

The 🧬 Research DNA button in the Research tab opens `/research-map.js`, a map of all papers built with
[research-map](https://github.com/xuyiqing/research-map) by Yiqing Xu (MIT licence, see `LICENSE`).

## It updates itself

When `index.html` (where the papers live) or anything in this folder changes on `main`, the GitHub Action
`.github/workflows/research-map.yml` rebuilds the map and commits `/research-map.js`, `papers.yaml` and
`themes.yaml`, then asks GitHub Pages to publish. Nothing to do by hand. A failed run shows up in the
repository's Actions tab, and GitHub emails the owner.

To rebuild on your own computer instead:

```bash
pip install pyyaml                     # once
node tools/research-map/update.mjs     # from the repository root
```

The script reads the `papers` array in `index.html`, writes `papers.yaml` and `themes.yaml` here (generated,
do not edit), runs `build.py` and copies the result to `/research-map.js`.

## Change the themes

Edit `config.json`:

- `themes`: name, colour and ring order. Names follow the site's `topicLabels`.
- `rules`: a paper goes to the theme of its first topic tag; a first tag of `norms` plus a `nudging` tag goes to
  Nudging & Behavior Change; a paper with no tags goes to Meta-science & Replication.
- `overrides`: paper id to theme id, for papers the rules place badly.
- `ignore_words`: boilerplate words in abstracts that would otherwise link unrelated papers.
- `cut` / `add`: remove or add a single link, as pairs of keys such as `["p12", "p53"]`.

## Changes from upstream (research-map 1.0.0, see CHANGELOG.md)

- `src/map.css`: dark colours to match the site, including the shadow of a dragged card.
- `src/map.js`: hollow dots filled with the page colour; paper cards add "Show in the publication list".
- `build.py`: passes a paper's `site` field (its `#paper-ID` anchor) to the map.
- Not-yet-published papers show the full journal field, so the card keeps the exact status wording
  (Revise & Resubmit, Reject & Resubmit, Under Review, Work in Progress).
