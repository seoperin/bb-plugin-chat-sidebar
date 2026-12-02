# Chat Sidebar for bb

A messenger-style sidebar for [bb](https://getbb.app). Each task gets one row
with its live status. Folders show what needs you, each project has its own
colour, and search covers every chat. Clicking a row opens bb's own thread
view, so nothing about how bb works changes.

<p>
  <img src="docs/screenshots/tabs-dark.png" alt="Chat list with folder tabs, live status and project colours" width="260">
  <img src="docs/screenshots/rail-dark.png" alt="The same list with folders on a rail at the left" width="260">
  <img src="docs/screenshots/project-colour.png" alt="Right-click menu picking a project colour" width="350">
</p>

<p>
  <img src="docs/screenshots/folder-editor.png" alt="The folder editor: every folder on the left, a folder's icon and the rule that picks its chats on the right" width="640">
</p>

## Features

- **One row per task.** Sub-agents and forks fold into their parent chat and
  lift its status. The row counts busy sub-agents, and its menu jumps to any
  of them.
- **Sub-agents under their chat** (optional). Turn on **Expandable sub-agents**
  and a chat with sub-agents gets an arrow with their count. It opens them as
  small rows under the chat, each under the thread that started it, so a lead
  and its workers read as one tree. They have bb's thread menu, the row
  buttons, and **Make a separate chat**, which takes a sub-agent out of the tree.
- **Live status.** You can see at a glance whether a chat needs you
  (a question, an approval, a failed send, an error), is working (and on what:
  a turn, a workflow, background agents, commands, planning), finished
  unread, or holds an unsent draft. Statuses that other plugins set on a row
  show up too.
- **Folders.** All, Attention (waiting, working, or unread), one per project in
  order of use, one per bb section, and Archive. Each has an unread badge and
  a status dot. Show them as tabs above the list, or as a Telegram-style rail
  on the left that scrolls on its own. Without names the rail lays out roomier
  icons, Discord-style. On phones the folders sit as tabs by default, since
  bb's navigation rail already takes the left edge there. Drag a folder to
  move it. A folder can wear a picture instead of its icon (experimental).
- **Your own folders.** Like Telegram's: pick chats by status, project,
  section, agent, words in the title or branch, how long they have waited, or
  when they were last active, and add or leave out chats by hand. Ready-made
  ones to start from: today, last 24 hours, waiting over an hour, failed today,
  working now, unread, pinned. **Today** collects chats active since midnight in your
  browser's local time zone, including activity in folded sub-agents, and
  refreshes every 30 seconds. Add it from **Edit folders → Ready-made folders →
  Today**. **Last 24 hours** uses a rolling window instead; choose **Last N hours**
  in any folder's activity filter to set a whole number of hours (1–8760).
  Hide, rename, reorder, and give any folder an icon and a colour.
  The folders sync across your devices; the last 20 versions are kept, and
  deleting, resetting and restoring ask first.
- **Chat icons.** Set **Chat avatar** to **Icon from the title** and every
  chat's avatar wears an icon picked from words in its title, on its
  project's colour; titles no rule knows get a stable icon of their own.
  Right-click a chat → **Chat icon…** to pick another; the pick syncs across
  your devices. The default stays the project's letter.
- **Project colours.** Clear colours are assigned automatically, so a few
  projects never look alike. Right-click a project to pick one of 15. The pick
  syncs across your devices, and a folder about one project wears its
  colour.
- **Thread colours.** Right-click a chat to give it its own colour within the
  project. Its sub-agents show the same colour.
- **New chat in context.** The **+** starts a chat in the open project or
  section. Right-click it to choose any project. While the plugin is enabled,
  opening the new-thread composer or changing its project restores that
  project's last saved provider, model and reasoning over bb's client-wide
  preference. You can then pick another model for that chat. Projects without
  saved defaults keep bb's selection; permissions and environment stay yours.
- **Search** by title, project, branch, or sub-agent, and inside the
  conversations across all active chats, regardless of the selected folder.
  Titles rank first: exact names, prefixes, phrases, then words
  in any order. Case, separators and ё/е do not matter; task keys work with or
  without separators. Words of five or more letters allow one typo; numbers
  are never corrected. Message hits show a matching excerpt. A result found
  in a folded sub-agent opens that sub-agent. Archived titles use the same
  matching rules and appear below active results. Enter opens the first hit,
  including an archive-only hit. Message search starts at three characters;
  incomplete or failed searches are shown explicitly. Equally relevant hits
  prefer the current folder. Project names stay visible while searching;
  clearing the query returns to the selected folder.
- **bb's own thread menu.** Right-click a chat for the same menu as bb's
  rows and thread header: split, copy link, read, pin, rename, archive,
  delete, per-thread notifications, and whatever other plugins add, plus the
  list's own items (sub-agents, project colour, new chat in the project).
  **Add to folder** and, when you have bb sections, **Move to section** are in
  the thread header's menu as well.
- **Muted chats** (bb's notifications set to Muted) show a muted bell and a
  grey unread dot, count in no folder badge, and stay out of Attention, as in
  Telegram.
- **Row buttons.** Pick up to three actions from that menu to show at the
  right of a chat while you point at it: right-click a chat → Row buttons…
  The pick syncs across your devices.
- **Messenger order.** Pinned chats sit on top in your order (drag to
  reorder), the rest follow by latest activity. A back-to-top button appears
  once you scroll.
- **Everything bb's own row does:** ⌘-click or drag to split, ⌘1…9 and
  next/previous shortcuts, rename in place, pin, read/unread, copy link,
  archive, delete.
- **English and Russian.** The default follows your system language.

## Install

```sh
bb plugin install git:https://github.com/seoperin/bb-plugin-chat-sidebar.git@^0.2.0
```

bb uses the first thread-list plugin you install. If you already chose
another one, pick **Chats** under **Settings → Appearance → Sidebar**. Pick
bb's own list there to switch back at any time.

Requires bb 0.46 or later. On bb 0.44–0.45, 0.2.1 is the last version that
works.

## Using it

| To | Do |
| --- | --- |
| Open a chat | Click the row |
| Open it in a split | ⌘-click (Ctrl-click), or drag the row into the main area |
| Rename | Double-click the row, or right-click → Rename |
| Reorder pinned chats | Drag them up or down |
| Start a chat in a project | Open its folder and press **+**, or right-click **+** |
| Read everything in a folder | Right-click the folder → Mark all as read |
| Arrange folders | **Folders** at the foot of the rail, the sliders at the end of the tabs, or right-click a folder → Edit folders |
| Move a folder | Drag it in the rail or the tabs. On a touch screen, hold it first |
| Put a chat in a folder | Right-click the chat → Add to folder |
| Change a project's colour | Right-click its folder, heading, or any of its chats |
| Search | Type in the search bar. Enter opens the first match, and ↓ moves into the list |
| Show a chat's sub-agents | With **Expandable sub-agents** on: click the arrow on the row, or press → on it (← hides them) |
| Make a sub-agent its own chat | Right-click it under its chat → Make a separate chat |

## Settings

The settings are under **Settings → Installed plugins → Chat Sidebar** in bb. You can also
change them from the CLI:

```sh
bb plugin config chat-sidebar                           # show all
bb plugin config chat-sidebar set folderLayout "Rail on the left"
bb plugin config chat-sidebar unset folderLayout        # back to the default
```

| Key | Values | Default |
| --- | --- | --- |
| `language` | `Auto`, `English`, `Русский` | `Auto` |
| `projects` | `Folders`, `List headers`, `Off` | `Folders` |
| `folderLayout` | `Tabs above the list`, `Rail on the left` | `Tabs above the list` |
| `phoneFolderLayout` | `Tabs above the list`, `Same as on wider screens` | `Tabs above the list` |
| `folderNames` | names under the rail's icons; off leaves an icon-only rail | `true` |
| `density` | `Comfortable`, `Compact` | `Comfortable` |
| `avatar` | `Project letter`, `Icon from the title` | `Project letter` |
| `stickyHeadings` | keep the current project heading under the tabs (`List headers`) | `true` |
| `sectionFolders` | a folder per bb section | `true` |
| `archiveFolder` | the Archive folder | `true` |
| `foldChildren` | sub-agents and forks share their parent's row | `true` |
| `expandChildren` | with `foldChildren`, an arrow on the row opens its sub-agents under it | `false` |
| `hideQuietAfterDays` | hide calm, read, unpinned chats older than this. `0` turns it off | `0` |

`projects`, `sectionFolders` and `archiveFolder` are kept in step with the
folder editor: hiding Archive there turns `archiveFolder` off, and the other
way round.

## Data and privacy

The plugin makes no network requests of its own and needs no accounts or
keys. It reads threads through bb's plugin SDK; message search goes through
bb's own thread search. Project colours, the folder layout and its last 20
versions, and the row buttons are stored in the plugin's key-value storage
inside bb. To leave muted chats out of the badges, the list reads bb's
notifications plugin's per-thread levels (thread metadata) and its defaults. The open folder and collapsed headings are remembered in the
browser's localStorage, along with a copy of the project colours and folders
so they show before bb answers.

## Development

```sh
npm install
npm run check                 # typecheck, tests, bb plugin build
bb plugin install .           # install from the working copy
bb plugin reload chat-sidebar # after each change
```

`bb plugin types` keeps `@get-bb/plugin-sdk` in step with the bb you run.

The code is laid out like this:

```
app.tsx                 registers the thread-list slot, Add to folder, and menu icons
server.ts               settings, project colours, folders, row buttons (RPC + realtime)
lib/                    pure logic, unit-tested
  model.ts              chats, folding, folders, project groups, search, pin order
  search.ts             title matching, normalization, typo tolerance, result ranking
  folders.ts            the folder layout, custom folder rules, templates, icons
  folder-store.ts       the stored layout: revisions, history, restore
  folder-settings.ts    the old folder settings kept in step with the layout
  status.ts             bb thread state → needs you / working / done + a status message
  muted.ts              bb's per-thread notification levels → which chats are muted
  colors.ts             palette and automatic colour assignment
  i18n/                 typed translator, en.ts is the source of truth
  settings.ts           setting definitions and parsing
components/             the UI (chat-list.tsx puts it together)
  folder-editor/        the folder editor dialog (a bottom sheet on phones)
hooks/                  scroll area, paging, pinned order, drag to reorder (dnd-kit), message search, muted chats
assets/icons/           folder icons from Hugeicons, declared in the manifest
components/ui/          components vendored from bb's plugin registry
test/                   vitest, including a rendered-list test with bb's SDK test harness
```

A few details that matter if you change things:

- Every row's anchor carries `data-sidebar-thread-shortcut-target` and
  `data-sidebar-thread-id`. bb's thread shortcuts find rows by these.
- Rows spread bb's split-drag handler on pointer events. Reordering pinned
  chats and folders uses @dnd-kit, as bb's own sidebar does
  (`hooks/use-sortable.ts`); it listens to mouse and touch events, so both
  gestures keep working.
- bb owns the scroll area, so the list finds it in the DOM
  (`hooks/use-scroll-area.ts`). The list must not shrink inside it, or the
  sticky search bar scrolls away.
- The frontend imports only types from `lib/rpc.ts`, which keeps zod out of
  the app bundle.
- The row menu is bb's (`experimental_ThreadActionsContextMenu`); the list
  adds inline items to it. "Add to folder" is a registration
  (`components/thread-actions.tsx`), so it runs outside the list and reads
  the folders from a store the list publishes while it is mounted.
- bb's sidebar container has Tailwind's bare `group` class, so a bare
  `group-hover:` in the list fires whenever the pointer is anywhere over the
  sidebar. Use named groups (`group/row`, `group/entry`).
- A folder save names the revision it was made on, and the backend refuses
  one made on an older revision, so a device that was offline cannot undo
  newer folders.

### Adding a language

1. Copy `lib/i18n/ru.ts` to `lib/i18n/<code>.ts` and translate the values.
   Keep the `{placeholders}`.
2. Register it in `CATALOGS` in `lib/i18n/index.ts`.
3. Add it to `LANGUAGE_OPTIONS` and the map in `parseSettings`
   (`lib/settings.ts`).
4. Run `npm test`. A test checks that every message keeps its placeholders.

Setting labels and the manifest stay in English, because bb shows them as
written.

## Contributing

Issues and pull requests are welcome. Please run `npm run check` before
opening a PR, and add a test when you change anything in `lib/`.

## License

[MIT](LICENSE). Bundled third-party code is listed in
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
