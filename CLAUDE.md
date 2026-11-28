# Torque Spec Studios website

This repo is the public website (GitHub Pages). It also holds the public beta copy of each game.
Each game also has its own **private** backup repo on GitHub.

## Rule: every game change goes to the game's own repo too

Whenever you change a game, commit and push the change to **both** places:

1. **The game's private repo** (its own backup and full history), and
2. **this site repo**, if the game has a public beta page here.

Never put one game's files into another game's repo.

| Game | Private repo | Beta copy in this site repo |
| --- | --- | --- |
| Swervy | `torquespecstudios/swervy` (game file `hairpin.html`) | `play/index.html` (beta), `swervy/` (game page) |
| Swoopy Wings | `torquespecstudios/swoopy` (game file `swoopy.html`) | none (beta taken down) |
| Tuggy | `torquespecstudios/tuggy` | `tug/index.html` (beta, restored Nov 22, 2026) |
| Scoopy | `torquespecstudios/scoopy` | none (beta taken down) |
| Poker Floor | `torquespecstudios/poker-floor` (source at `app/index.html`; build the site copy with `node scripts/web.mjs`) | `poker/index.html` (scrambled build, unlisted) |

**Nov 21, 2026: the owner took the Swoopy Wings, Tuggy and Scoopy betas off the site; on Nov 22 Tuggy came back** (its `tug/` page, home-page section and images are restored). Swoopy's and Scoopy's `swoopy-beta/` and `scoopy-beta/` pages, home-page sections and images stay off so the site focuses on Swervy and Tuggy. Their private repos are unchanged. Don't publish the Swoopy or Scoopy betas here again unless the owner asks; until then, changes to those games go to their private repos only. The notes below say how each beta was built, for when one comes back.

Notes:
- **Poker Floor:** `poker/index.html` is a **scrambled (obfuscated) build**, never the readable source. The owner does not want the code readable. Rebuild it in the poker-floor repo with `node scripts/web.mjs` and copy `dist/web/index.html` here. It is unlisted on purpose: not on the home page or in sitemap.xml, and it has a noindex tag. Commit style: "Poker Floor vN: what changed".
- **Tuggy:** the private repo's `index.html` is the same file as `tug/index.html` here. Copy it across unchanged and use the same commit message (e.g. "Tuggy beta v36").
- **Scoopy:** the private repo holds the full project (`index.html`, README, icons, Capacitor files). `scoopy-beta/index.html` here is the same game with beta-only `<head>` tags added (noindex, Open Graph, manifest) and the offline `lib/three.min.js` fallback line removed. Make game changes in the private repo first, then copy them into `scoopy-beta/index.html`, keeping those head differences. Bump the version label in Settings ("Scoopy beta vN") in both.
- **Swervy:** `play/index.html` is the private repo's `hairpin.html` with beta-only `<head>` tags added; keep those when copying.
- **Swoopy:** rebuild `swoopy-beta/` from the private repo with `python3 web/build_beta.py <this repo>/swoopy-beta`.
- Each private repo also has its own `CLAUDE.md` with the same rule.
- If you can't push to a game's private repo (for example a cloud session without access to it), say so plainly to the user. Don't skip it silently, and don't push it to a different repo instead.
- Commit messages follow the existing style: "<Game> beta vN: what changed".

## Visit counting (GoatCounter)

Every page on this site has this line just before `</head>`:

```html
<script data-goatcounter="https://torquespecstudios.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
```

It is a website-only addition. When you copy or rebuild a game's beta page from its private repo (Tuggy, Swervy, Swoopy, Scoopy), put this line back if the copy removed it. Any new page added to the site gets it too. Stats: torquespecstudios.goatcounter.com
