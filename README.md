# TFT Bunny Coach

Windows app for Teamfight Tactics: MetaTFT stats (Platinum+), BunnyMuffins guides in their own tab, boards for every level, a leveling calculator and automatic lobby scouting. Everything is computed from data, no AI.

## Install

1. Open **[Releases](https://github.com/alex123alexx/tft-bunny-coach/releases/latest)** and download `TFT-Bunny-Coach-Setup-x.y.z.exe`.
2. Run it. The installer is not code-signed, so Windows SmartScreen may say "Windows protected your PC": click **More info → Run anyway**.
3. The app starts and adds a desktop shortcut. It updates itself when a new release is out.

On first start the app downloads the latest MetaTFT and BunnyMuffins data (about 30 seconds) and refreshes it once a day.

## Use

Made to go **with** MetaTFT, not instead of it:

- **Coach → Koji komp da igram?** Your items, units, HP and lobby give three comps with **IGRAJ / MOŽE / NE** and the reasons (items for the carry, units you have, 2★ carry, reroll pair, HP vs. Fast 9, who else plays it, MetaTFT average). "plan" opens the comp's boards for each level.
- **Coach → Instant savet**: what to buy from the shop, level or roll, items to make, where to place units, and what to sell.
- **Lobi**: during a game, reads who is in your lobby and their recent MetaTFT games, so you see which comps are free or contested.
- **Kalkulator**: leveling and roll odds.
- **Mini** button: a small window above the game with an opacity slider (TFT in Borderless/Windowed).
- Shortcuts: `Alt+Shift+K` check the lobby, `Alt+Shift+H` hide/show the window.

The app only reads data; it never sends input to the game.

## Live shop

While TFT is open, the app reads the 5 shop slots from the TFT window with local OCR (nothing leaves your PC, no AI). When a unit disappears from an otherwise unchanged shop, it is added to your units and its cost is taken off your gold. Selling is not visible on screen, so remove sold units with a click. TFT must be in Borderless or Windowed mode (exclusive fullscreen gives a black picture). Toggle with **Šop sa ekrana** on the Coach tab; **Dijagnostika uživo** shows what was read.

## Develop

```
npm install
npm start
```

Release: bump `version` in `package.json` and push to `main`. GitHub Actions builds the installer and publishes the release `vX.Y.Z`.

Not affiliated with Riot Games, MetaTFT or BunnyMuffins. TFT Bunny Coach isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
