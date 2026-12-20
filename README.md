# TFT Bunny Coach

Windows app for Teamfight Tactics: MetaTFT stats (Platinum+), BunnyMuffins guides in their own tab, boards for every level, a leveling calculator and automatic lobby scouting. Everything is computed from data, no AI.

## Install

1. Open **[Releases](https://github.com/alex123alexx/tft-bunny-coach/releases/latest)** and download `TFT-Bunny-Coach-Setup-x.y.z.exe`.
2. Run it. The installer is not code-signed, so Windows SmartScreen may say "Windows protected your PC": click **More info → Run anyway**.
3. The app starts and adds a desktop shortcut. It updates itself when a new release is out.

On first start the app downloads the latest MetaTFT and BunnyMuffins data (about 30 seconds) and refreshes it once a day.

## Use

- **Coach**: pick your units, items, gold and stage; advice updates instantly.
- **Openeri / Kompovi**: openers, comps by tier, board for each level with substitutes.
- **Kalkulator**: leveling and roll odds.
- **Lobi**: during a game the app reads who is in your lobby (from the Riot/TFT client or the game) and pulls their recent games from MetaTFT to show what is open and what is contested.
- **Mini** button: a small window that stays above the game, with an opacity slider. TFT must be in Borderless or Windowed mode.
- Shortcuts: `Alt+Shift+K` check the lobby, `Alt+Shift+H` hide/show the window.

The app only reads data; it never sends input to the game.

## Live game state (shop, board, bench)

Two ways, both on the **Coach** tab:

**1. Shop from the screen (works in the installed app).** While TFT is open, the app reads the 5 shop slots from the TFT window with local OCR (nothing leaves your PC, no AI). When a unit disappears from an otherwise unchanged shop, it is added to your units and its cost is taken off your gold. Selling is not visible on screen, so remove sold units with a click. TFT must be in Borderless or Windowed mode (exclusive fullscreen gives a black picture). Toggle with **Šop sa ekrana**.

**2. Overwolf game events (shop, board, bench, items, gold, level, stage, all live).** Overwolf only allows this with your own developer access:
1. Apply at [console.overwolf.com](https://console.overwolf.com) (submit an app idea). After approval open *Profile → API Keys* and create a key.
2. Download this repo (*Code → Download ZIP*), extract it, close the installed TFT Bunny Coach, and double-click **`Pokreni-Overwolf.cmd`**.
3. The first time it asks for your Overwolf email and API key (stored encrypted for your Windows user; run with `-Reset` to change them), installs what it needs and starts the app. The Coach tab then shows "Overwolf: povezan sa TFT ✓" during a game.

Overwolf's dev mode only works when started this way (not from the installed .exe). Augment data is never read.

## Develop

```
npm install
npm start
```

Release: bump `version` in `package.json` and push to `main`. GitHub Actions builds the installer and publishes the release `vX.Y.Z`.

Not affiliated with Riot Games, MetaTFT or BunnyMuffins. TFT Bunny Coach isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
