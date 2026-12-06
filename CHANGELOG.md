# Changelog

All notable changes to FeX are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
FeX versions use a calendar year and a release counter, so `2026.1-beta` is the
first beta release of 2026.

FeX starts from plain Tater Client, so the first release only lists additions:
every line below is something a player coming from TClient does not have yet.

## [2026.1-beta] - 2026-12-06

### Added

- A glass interface: liquid glass that bends the backdrop and separates its
  colours, and frosted glass that blurs and desaturates it, each with its own
  opacity, plus labels that use either glass style.
- A dashboard main menu with a navigation rail, a player card that shows your
  real tee skin, quick access cards, news and a status line.
- Five menu backgrounds — the animated map scene plus Aurora, Dusk, Mint and an
  accent background — with dim and widget controls in the dashboard editor.
- Three button surfaces (soft, glass and outline), switched live in FeX settings.
- The FeX ClickGUI: one overlay for every FeX feature, opened with right shift.
  Categories and module cards unfold, the search field filters every module, and
  the red surface drifts while it is open without spilling over the panel's
  rounded corners. The module list scrolls with the wheel or its bar, and every
  card stays whole instead of being cut off at the bottom. It only lists FeX
  features.
- Three ClickGUI cursor presets: the default arrow, a FeX dot with a ring, or a
  soft halo. The halo's outer ring and inner dot each have their own colour,
  opacity and rainbow switch.
- A HUD editor that moves, scales and hides every element, including chat and
  the TClient status bar and frozen display. A grid opens around the pointer,
  and right-clicking an element opens its settings and shows where it sits.
- Anchoring and connecting HUD elements: an anchored element follows the one it
  points at, and connected elements join with liquid rounded corners.
- Per-element liquid, frosted or solid backgrounds, with separate background and
  text colours, rounding, padding and opacity.
- Editable password and quick-action pages inside FeX settings, so logins,
  actions, cooldowns and conditions can be added and changed without the
  console.
- Rebindable ClickGUI hotkeys for the panel, password manager, quick actions,
  HUD editor and 1v1 panel.
- FeX Fast input, measured in game ticks: every extra tick removes a tick of
  visible delay, up to five, with a smoothing slider, an automatic safety margin
  and an option to give other players the same lead.
- A FeX 1v1 mode: name both sides, choose the points needed to win and the delay
  a side has to stay frozen, and the score and tracked players sit under the
  timer. The panel opens from the ClickGUI.
- Quick actions on a radial wheel, a ten-slot hotbar or a searchable palette,
  built from saved console sequences with conditions, toggles, cooldowns, delays
  and paired key commands, behind a safety gate for rcon, quit, restart and exec.
- A Passwords page for saved server logins that sends the server's `/register`
  or `/login` command.
- Discord rich presence built from format strings, so your profile can show the
  version, server, map, name, clan, skin and player count.
- An in-game updater that reads FeX releases from GitHub and only offers an
  update when the newest release is newer than the running version.
- English and German interface languages, with a language switch in FeX settings.
- FeX settings split into FeX, Theme and Info pages and saved in their own file
  instead of the DDNet and TClient settings files.
- Shared eased menu animations with motion profiles, a speed setting and a debug
  overlay.
- A settings page that matches the dashboard: a rail with four categories that
  expand in place, a search field and the active page on its own card.
- A redesigned escape menu that leads with the server name, map, game type and
  live player count. Its frame hugs the tab bar on the Game page and opens to the
  full panel for Players, Server info, Browser, Ghost, Call vote and Settings.
- One layout across the server browser, LAN and favorites pages: a page title,
  the list, a status bar and Filters, Info and Friends tabs.
- A new ghost page with sortable columns, striped rows, an active marker and the
  refresh, directory and activate actions.
- Buttons painted as one clean fill with an eased hover and press, and main-menu
  rows that animate their accent bar, icon and label.
- PLAY, Enter and P open the server browser directly, without a preview card.
- Dashboard cards and the edit panel swing over instead of sliding, and the news
  card follows the same motion.
- Pill switches with one shared geometry, so the knob never overlaps its track
  and switches that show a value are wide enough for their digits.
- HUD editor outlines that hug the score, timer and health elements at any size,
  and a clean selected marker on background and text colour swatches instead of
  white corners.
- Saved logins stored in an encrypted vault instead of the readable settings
  file; leaving the label empty remembers the current server and signs in
  automatically when it is joined again.
- A small FeX version and build number label at the bottom of the screen, with
  a switch in FeX settings.
- The running FeX version and build number are reported to servers in the
  normal version handshake.
- ClickGUI sliders that ease into a new value and respond to the mouse wheel,
  and settings sliders that can be wheeled without holding a modifier.
- Turning animations off also stops the HUD editor's pulsing, rocking and the
  cursor rainbow instead of leaving some motion running.
- A quick actions overhaul: the editor is now a bind-wheel-style circle with
  click-to-select and right-click swapping, and the in-game wheel follows the
  pointer with the same cursor and opening motion.
- The FeX logo now appears in the main-menu header instead of falling back to the letter tile.
- Encrypted playtime tracking that shows total hours, in-game hours, the launch count and the first-played date in the main menu.
- A one-time 20-second cosmic opening sequence with sound on first launch, and a loading screen rebuilt with stars, orbit rings and a trailer-style progress line.
- Stretched-aspect presets from 4:3 through 32:9 and portrait 9:16, with Everything, Game only, HUD only and Menus only scopes that leave the actual resolution untouched.
