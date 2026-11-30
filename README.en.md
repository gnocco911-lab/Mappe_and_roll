# Mappe and Roll

[**⬇️ Download for Windows and Mac**](https://github.com/gnocco911-lab/Mappe_and_roll/releases/latest) · [**♥ Donate with PayPal**](https://www.paypal.me/fiume1991) (the app is free; donations are optional) · [Italiano](README.md)

A free app to **draw battle maps for fantasy role-playing games** (5th edition compatible) and **print them at real scale** for your table and miniatures.

- **1 square = 5 ft = 1 inch** when printed: the right size for 25–28 mm miniatures.
- Works **completely offline**: no account, no subscription, no internet connection.
- **English and Italian** interface (switch from the top bar or *Help → Language*).
- Windows and macOS.
- All textures and built-in elements are **drawn by the app itself**: no licensing issues, you can print and share your maps freely.

## Download and install

Go to the **[Download page](https://github.com/gnocco911-lab/Mappe_and_roll/releases/latest)** and pick the file for your computer:

| Computer | File |
|---|---|
| **Windows** | `Mappe-and-Roll-…-Windows-Installazione.exe` (installs the app with a desktop shortcut) or `…-Windows-Portatile.exe` (portable: runs without installing, even from a USB stick) |
| **Mac** (Intel or Apple chip, macOS 11 or later) | `Mappe-and-Roll-…-Mac.dmg`: open it and drag the app into *Applications* |

The app is not digitally signed (signing costs money), so the first time your system asks for confirmation:
- **Windows:** "Windows protected your PC" → **More info → Run anyway**.
- **Mac:** right-click the app → **Open** → **Open**.

## Your first map in 5 minutes

1. **New** → pick a template (e.g. *Tavern*) or *Blank map* and set the size in squares (e.g. 30 × 20).
2. **Floors:** in the *Terrain* panel choose a texture (stone, wood, grass…) and use Brush, Bucket, Rectangle or Polygon from the left toolbar.
3. **Walls:** open the **Walls & doors** tab (on the left, next to Terrain) and pick *Wall*: drag along the grid. With *Room* (Q) drag diagonally to get all four walls. Then use the **Bucket** inside the room: the fill stops at walls.
4. **Doors and windows:** in the same **Walls & doors** tab pick the type (door, locked, **secret**, window, bars, opening) and click on a wall. Stairs, trapdoors and bridges are there too.
5. **Furniture:** *Library* tab: click an element and then the map (or drag it). Select it to move, rotate, resize, flip, recolor, duplicate or lock it.
6. **For the GM:** traps, GM notes (tool *M*) and secret doors only appear in the GM version.
7. **Export / Print:** choose *Real-scale PDF on multiple sheets*, press **Print preview** to check, then **Export…**.

### Printing and assembling
- Print the PDF at **100 %** ("actual size"), *not* "fit to page". The assembly page has a **1-inch square** to check the scale.
- Each sheet has **crop marks** and its **sheet number** with its neighbours (▲ ◀ ▶ ▼). Trim the white margins and, on the left and top, the overlap strip (red dashed line), line the sheets up as in the diagram and tape them together on the back.
- **Two versions:** "GM" (complete) and "Players" (without the GM layer; secret doors become plain walls). You can export both at once.
- **Ink saver:** *Color*, *Ink saver (light)* or *Black and white*.
- Other formats: PDF or PNG on a single page (reduced), high-resolution **300 DPI** PNG at real scale.

## Features
- **Square or hex grid**, size in squares; grid show/hide, color, width and opacity.
- **Floors** with brush, bucket, rectangle and polygon; 10 procedural textures (stone, wood, grass, dirt, sand, water, lava, snow, ice, swamp).
- **Walls** on the grid lines with doors (normal, locked, secret), windows, bars and openings; text, labels, arrows and room numbers.
- **Built-in library**: furniture, dungeon, nature, lights, traps, numbered tokens and travel-map symbols. Every element can be moved, rotated (free or 90° steps), resized, flipped, duplicated, recolored and locked.
- **Your own images** (PNG, JPG, WebP, SVG): import files or whole folders (also by drag and drop), make a background color transparent, set the size in squares (e.g. 2×2 for a Large creature), name, category and tags, search.
- **Element packs** (`.dndlib`): bundle your elements with name, author, description and a donation link, and share them for free.
- **Layers**: terrain, walls, objects, tokens and GM notes; each can be hidden and locked.
- **Projects** in a single `.dndmap` file (images included), autosave, unlimited undo/redo, copy/paste, keyboard shortcuts, templates (empty room, cave, tavern, forest, road, travel map).
- **Random generator** for dungeons, caves and hex travel maps; **paper minis** to cut out and fold.

## Report a problem or suggest an idea
From **Help → Report a problem…** or **Suggest an idea…** (or the *About* window) a GitHub form opens in your browser, already filled in with the app version and your operating system. You need a free GitHub account. All reports are here: <https://github.com/gnocco911-lab/Mappe_and_roll/issues>

## Support the project
The app is and will stay **free for everyone**: donations are optional and unlock nothing. The **♥ Donate** button opens PayPal in your browser. Thank you!

## For developers
See the Italian [README](README.md) for the full developer guide (install with `npm install`, run with `npm run dev`, build with `npm run dist:win` / `npm run dist:mac`, tests with `npm test`). Translations live in `src/renderer/src/i18n/en.ts`.

License: **MIT**.
