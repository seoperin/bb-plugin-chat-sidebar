# Changelog

## 0.2.15

- **Thread colours.** Right-click a chat that is not a sub-agent → **Thread
  colour** to tell it apart from the other chats of its project. Its sub-agents
  show the same colour, and moving a sub-agent under another chat takes that
  chat's colour. **Same as project** goes back. Picks sync across devices.
  Contributed in #3.

## 0.2.14

- Build and type-check against plugin SDK 0.6.216 (bb 0.51). Thread menus
  keep handing bb the thread fields older hosts read; bb 0.51 reads only the
  id and resolves the rest itself. No change in behavior.

## 0.2.13

- A custom folder about several projects or sections gets a "New chat in…"
  submenu in its right-click menu with every project of its rule in every
  section of its rule. Projects and sections bb no longer has are skipped; a
  folder about one project keeps its single "New chat in" item.

## 0.2.12

- Add a thin separator at the bottom of the chat list. Keep it with the list
  in one layout container so the sidebar gap does not add unnecessary scrolling.

## 0.2.11

- Search every active chat regardless of the selected folder, rank by match
  quality, and prefer the current folder only for equally relevant hits.
  Show project names in search results and keep archives in their own trailing
  group. Clearing the query returns to the selected folder.

## 0.2.10

- Prioritize title matches over pinned chats and message-only matches. Match
  words in any order, normalize separators and ё/е, and allow one typo in
  words of five or more letters without correcting task numbers.
- Apply the same title matching to paginated archive metadata. Open the matched
  sub-agent, support Enter for archive-only results, and show search failures
  and incomplete message results explicitly. Keep the existing search field
  and folder controls.
- Use synthetic, anonymous search fixtures and record public marketplace
  compatibility and patch-release rules in AGENTS.md.

## 0.2.9

- Fix live activity status on bb 0.49: use the current workflow, background
  agent, background command and plan-mode counters instead of retired goal
  fields. Build and type-check against plugin SDK 0.6.132.
- Keep sub-agent rendering tests independent of Node's native localStorage.

- Optional chat icons: set **Chat avatar** to **Icon from the title** and each
  chat's avatar shows an icon picked from words in its title (English and
  Russian rules), or a stable one by a hash of the title. Right-click a chat →
  **Chat icon…** to pick another; picks sync across devices. The default
  stays **Project letter**.
- Keep icon updates in revision order, retry failed loads, and save manual
  picks sequentially without rolling back newer changes after an error.
- **Phone layout.** Folder-tab counts are centred in their pills (flex,
  `line-height: 1`, tabular digits). The search field, the + button and the
  tabs share one 6px gap and, on phones, one row rhythm: a 40px search and +
  button, 32px tabs with a 44px tap target. The search icon and clear button
  are centred on the field's height.
- The tab strip's edge fade is wider (2.5rem) so a half-visible tab reads as
  "more this way", and it also sets `-webkit-mask-image` for older Safari.

## 0.2.8

- Add a **Last 24 hours** smart folder alongside **Today**. Any custom folder
  can use **Last N hours** with an adjustable rolling window of 1–8760 hours.
  **Today** continues to start at local midnight.
- Validate the hour count before saving and on the backend; existing folder
  rules keep their behavior.

## 0.2.7

- Add a ready-made **Today** folder for chats active since midnight in the
  browser's local time zone, including activity in folded sub-agents.
  Create it from **Edit folders → Ready-made folders → Today**; the contents
  refresh every 30 seconds.
- Test folder creation, local midnight boundaries, and rollover to a new day.

## 0.2.6

- Preserve the child thread's **Notify parent** setting in bb's thread menu
  on bb 0.48.1. Older bb payloads keep the default Auto setting.
- Build and type-check against plugin SDK 0.6.104.

## 0.2.5

- **The project's model in new chats.** Opening the new-thread composer or
  switching projects restores that project's saved provider, model and
  reasoning instead of carrying over bb's client-wide model preference.
  Manual picks after that are kept. Late responses from a previous project
  cannot replace the current choice; projects without saved defaults keep
  bb's selection. Permissions and environment are not set by the plugin.
- Adds regression tests for project switching, manual choices, stale
  responses and loading failures. Built with plugin SDK 0.6.94; the minimum
  supported bb and SDK versions remain unchanged.

## 0.2.4

- **Sub-agents under their chat.** With the new **Expandable sub-agents**
  setting, a folded chat gets an arrow with its sub-agent count. It opens
  them as small rows under the chat, each nested under the thread that
  started it, with their status, unread dot and time; → and ← open and close
  them from the keyboard, and the list remembers which chats are open. While
  you are in a sub-agent, its row is the one highlighted.
- **Sub-agents have the full thread menu.** Right-click one for bb's thread
  menu, hover for the row buttons, double-click to rename. **Make a separate
  chat** takes it out of the tree: it becomes its own chat, with its own
  sub-agents, and stops reporting to the old parent.
- **Folder pictures (experimental).** Right-click a folder → Set picture…, or
  pick one in the folder editor, to show a picture in place of its icon and
  colour, like a Discord server. Drag and zoom to crop it; the picture syncs
  across your devices.
- **Look of the folders in the folder editor.** Placement (tabs or rail), the
  layout on phones, and names under the rail's folders can now be changed
  there too, in step with the plugin settings.

## 0.2.3

- **Muted chats stay quiet.** A chat whose bb notifications are muted, by
  itself or by a parent, counts in no folder badge and stays out of
  Attention, as in Telegram. It still shows in its other folders.
- **Archive in search.** Archived chats the search finds are listed under the
  results, a few at first and the rest one click away, whether or not the
  archive has been opened.
- **Folder layout on phones.** bb's navigation rail now sits beside the list
  on phones too, so the folders show as tabs there by default. The new
  **Folder layout on phones** setting can follow **Folder layout** instead.
- **Move to section** in bb's thread menus, while you have bb sections.

## 0.2.2

Follows bb 0.46, which needs this version: 0.2.1 is the last one for bb 0.44–0.45.

- **bb's own thread menu.** Right-clicking a chat opens the same menu as bb's
  rows and thread header, so it now has bb's per-thread notifications and
  whatever other plugins add, next to the list's own items (sub-agents,
  project colour, new chat in the project, reading a whole folded row).
  **Add to folder** shows in the thread header's menu too.
- **Search inside messages.** From three letters, the search also asks bb's
  thread search, so a chat that only its messages mention shows up, with the
  matching words under its title.
- **Muted chats.** A chat whose bb notifications are muted shows a muted bell,
  and its unread dot turns grey.
- **Row buttons.** Pick up to three actions from the menu (right-click a chat →
  Row buttons…) to show at the right of a chat on hover. None are picked to
  begin with, and the pick syncs across your devices.
- **Roomier icons-only rail.** With folder names off, folders are 40px
  squares with more space between them, badges sit at the corner, and the +
  matches them, above a divider.
- Folder names on the rail no longer stay dim until the pointer is over the
  sidebar.
- Built with plugin SDK 0.6.37. Opening chats and starting new ones go
  through `useBbNavigate`, renaming through `threads.update`, marking read
  through `threads.markRead`.

## 0.2.1

- **Icons-only rail.** A new setting, **Folder names on the rail**, turns off
  the names under the rail's icons. The rail gets narrower, and a folder's
  name still shows on hover. It is on by default, so nothing changes until
  you turn it off.

## 0.2.0

- **Your own folders**, like Telegram's. Pick chats by status, project,
  section, agent, words in the title or branch, how long they have waited, or
  when they were last active, and add or leave out chats by hand. Ready-made
  folders to start from: waiting over an hour, failed today, working now,
  unread, pinned.
- **Arrange every folder** in a new editor: hide, rename, reorder, and give
  each an icon (over 130 to choose from) and a colour. It opens from
  **Folders** at the foot of the rail, the sliders at the end of the tabs, or
  a folder's menu, and is a bottom sheet on phones.
- **Drag to reorder like bb's own sidebar**: neighbours make room as you
  drag, folders move in the rail, the tabs and the editor, a folder per
  project moves as one block, and the keyboard works too (Space, then the
  arrows). On a touch screen, hold a folder or a pinned chat to pick it up;
  letting go without moving opens its menu. Pinned chats can now be dragged
  on a touch screen as well.
- **Add to folder** in a chat's menu, and **New chat in …** in the menu of a
  folder about one project.
- **Safe folders.** They sync across your devices, and a device that was
  offline cannot undo newer changes. The last 20 versions are kept and can be
  restored. Deleting a folder, resetting and restoring ask first, and
  deleting and resetting can be undone from the notification.
- **Colours.** Three more to pick: yellow, brown and slate. Violet and
  magenta are easier to tell from their neighbours. A folder about one
  project wears that project's colour.
- Nothing changes until you arrange the folders: they are built from the
  existing settings, which now stay in step with the editor.

## 0.1.2

- Checked against bb 0.45 and built with its plugin SDK (0.6.15). bb no
  longer reports the "machine reconnecting" thread status, so the list drops
  it too. Still works with bb 0.44.

## 0.1.1

- Project colours no longer fall back to automatic ones when bb mounts the
  list again or the backend answers late. The last colours seen are shown
  straight away, a failed load is retried, and colours are reloaded after the
  realtime connection comes back.

## 0.1.0

First release.

- A messenger-style replacement for bb's sidebar thread list. Each task gets
  one row, sub-agents and forks fold into their parent, and the row shows live
  status, drafts, and other plugins' row statuses.
- Folders: All, Attention, projects, sections, and Archive, shown as tabs or
  as a rail on the left.
- Project colours, assigned automatically or picked per project and synced
  across devices.
- Context-aware **+** for a new chat, search, pinned-chat reordering,
  back-to-top, and paging for long lists.
- English and Russian.
