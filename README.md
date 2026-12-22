# TFT Bunny Coach

Windows app for Teamfight Tactics that tells you **which opener and which comp to play**, based only on the [BunnyMuffins](https://bunnymuffins.lol) guides. Everything is computed from the guide, no AI.

## Install

1. Open **[Releases](https://github.com/alex123alexx/tft-bunny-coach/releases/latest)** and download `TFT-Bunny-Coach-Setup-x.y.z.exe`.
2. Run it. The installer is not code-signed, so Windows SmartScreen may say "Windows protected your PC": click **More info → Run anyway**.
3. The app starts and adds a desktop shortcut. It updates itself when a new release is out.

On first start the app downloads the latest BunnyMuffins guides and refreshes it once a day.

## Use

- **Coach**: click the units, items and augments you have.
  - *Koji opener da igram?* The closest opener, its board, what to look for in the shop and which comps it leads to (stages 1 and 2).
  - *Koji komp da igram?* Three comps with **IGRAJ / MOŽE / NE**, the reasons, and the guide's own conditions checked against what you have.
  - *Instant savet*: what to buy, level or roll, items, positioning and what to sell.
- **Openeri / Kompovi**: the full opener guide and tier list with boards.
- **Kalkulator**: leveling and roll odds.
- **Mini** button: a small window above the game with an opacity slider (TFT in Borderless/Windowed). `Alt+Shift+H` hides or shows the window.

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
