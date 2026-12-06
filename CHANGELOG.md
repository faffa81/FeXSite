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
- Two ClickGUI cursors, the default arrow or a FeX dot with a ring, each with its
  own colour and size.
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
