---
'@open-earth-foundation/gds-react': minor
'@open-earth-foundation/gds-tokens': minor
---

The shell can match the final screens of the 1508 Figma file. Both additions are off until you ask for them; code written for 1.0.0 keeps its look and behaviour, except on a phone as below.

- `ToolSwitcher` takes `view="panel"`: "Your apps", a panel with a card for each tool. Items take a `description` and a `status`, and `home`, `heading`, `context` and `closeLabel` fill the rest. Without it the pill opens the same list as before.
- `AppShell.Root` takes `sheen`: the soft light of the pages over the tool ground. White text in the light corner is below 4.5:1 on every tool but Report, so check what you place there.
- Fix: on a phone the city's name was cut to a letter in `TopBar`. The `ToolSwitcher` in the bar is now its round button there, with the same accessible name.
