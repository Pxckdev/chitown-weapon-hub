# Chi-Town Roleplay | Weapon & Drug Hub

Static site (no build step). Drop the whole folder into a GitHub repo, then
**Settings > Pages > Deploy from branch > main / (root)**.

## Editing
Everything is in **`config.js`**. It has a guide at the top.

- Add a weapon: copy a line in a tier's `weapons: [ ]`.
- Add a tier: copy a whole tier block, give it a new `id`.
- Add a drug: copy a block in `drugs: [ ]`.
- Odds: `rarity`, `weight` and each tier's `include` control the spin.
  Open **Randomize > Show drop odds** to see the exact percentages.
- If config.js has a typo, the site shows a red banner explaining it.

## Images
Images live in the repo root (same folder as index.html). Point `img` at the file name, e.g. `"my-gun.png"`.
All weapon and drug images from your Lua files are in the root. A few weapons (Glock 21 Binary, Glock 47 Switch, Glock 19 With A Switch, Knife, Baseball Bat, Brass Knuckles, Kitchen Knife) and the Halloween extras have no image file yet; drop them in the root with the names in config.js. Missing images show the item name instead.

## Files
`index.html` page, `style.css` colors/theme (see the variables at the top),
`app.js` logic, `config.js` your data.
