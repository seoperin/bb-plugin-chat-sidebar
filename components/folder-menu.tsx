// Shared folder pieces for the tab strip and the rail: the folder's label,
// "mark all as read", and the right-click menu.
import { useCallback, type ReactNode } from "react";
import { toast } from "sonner";
import { useBbNavigate, useSdk } from "@get-bb/plugin-sdk/app";

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { Icon } from "@/components/ui/icon";
import { swatch } from "@/lib/colors";
import type { EntryKind } from "@/lib/folders";
import type { MessageKey } from "@/lib/i18n";
import { composeTarget, unreadIdsIn, type Chat, type Folder, type StartOption } from "@/lib/model";
import { useT } from "./chat-context";
import { useFolderImages } from "./folder-images";
import { useFolders } from "./folders-context";
import { ProjectColorSubmenu, useProjectColors } from "./project-colors";

const BUILT_IN: Partial<Record<EntryKind, MessageKey>> = {
  all: "folder.all",
  attention: "folder.attention",
  archive: "folder.archive",
  projects: "folders.kind.projects",
  sections: "folders.kind.sections",
  custom: "folders.new",
};

/**
 * A folder's or a layout entry's name: what the user typed, else the
 * project's or section's, else the translated built-in name.
 */
export function useFolderLabel() {
  const t = useT();
  return useCallback(
    (folder: { name: string | null; personal?: boolean; kind: EntryKind }): string => {
      if (folder.personal === true) return t("folder.personal");
      if (folder.name !== null && folder.name.trim() !== "") return folder.name;
      const key = BUILT_IN[folder.kind];
      return key === undefined ? "" : t(key);
    },
    [t],
  );
}

/** Mark every unread thread in a folder as read, like Telegram's "Mark as read". */
function useMarkFolderRead(rows: readonly Chat[]) {
  const t = useT();
  const sdk = useSdk();
  return async (folder: Folder) => {
    const ids = unreadIdsIn(rows, folder);
    if (ids.length === 0) return;
    const results = await Promise.allSettled(ids.map((threadId) => sdk.threads.markRead({ threadId })));
    const failed = results.filter((result) => result.status === "rejected").length;
    if (failed > 0) toast.error(t("toast.markReadFailed", { failed, total: ids.length }));
  };
}

/** "New chat in…" with every project and section a folder's rule names. */
function StartOptionsSubmenu({ options }: { options: readonly StartOption[] }) {
  const t = useT();
  const navigate = useBbNavigate();
  const { colorOf } = useProjectColors();
  return (
    <ContextMenuSub>
      <ContextMenuSubTrigger>
        <Icon name="MessageSquarePlus" />
        {t("newChat.pick")}
      </ContextMenuSubTrigger>
      <ContextMenuSubContent className="min-w-44 max-w-72">
        {options.map(({ project, section }) => (
          <ContextMenuItem
            key={`${project?.id ?? ""}:${section?.id ?? ""}`}
            onSelect={() =>
              navigate.toCompose({
                ...composeTarget({
                  ...(project !== null ? { projectId: project.id } : {}),
                  ...(section !== null ? { sectionId: section.id } : {}),
                }),
                focusPrompt: true,
              })
            }
          >
            {project !== null ? (
              <span
                aria-hidden="true"
                className="size-3 shrink-0 rounded-full"
                style={{ background: swatch(colorOf(project.id, project.id)) }}
              />
            ) : (
              <Icon name="Folder" />
            )}
            <span className="truncate">
              {[project === null ? null : project.isPersonal ? t("folder.personal") : project.name, section?.name ?? null]
                .filter((part) => part !== null)
                .join(" · ")}
            </span>
          </ContextMenuItem>
        ))}
      </ContextMenuSubContent>
    </ContextMenuSub>
  );
}

/** Right-click menu of a folder: read everything, start a chat, colour a project, edit. */
export function FolderMenu({ folder, rows, children }: { folder: Folder; rows: readonly Chat[]; children: ReactNode }) {
  const t = useT();
  const markRead = useMarkFolderRead(rows);
  const navigate = useBbNavigate();
  const { openEditor } = useFolders();
  const { imageOf, pickImage, removeImage } = useFolderImages();
  const label = useFolderLabel();
  const unread = unreadIdsIn(rows, folder).length;
  const projectId = folder.id.startsWith("project:") ? folder.id.slice("project:".length) : null;
  // A custom folder about one project (or section) starts its chats there, like "+".
  const startIn = folder.kind === "custom" ? folder.startIn : null;
  // A custom folder about several projects (or sections) lets you pick one.
  const startOptions = folder.kind === "custom" ? folder.startOptions : [];
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>{children}</ContextMenuTrigger>
      <ContextMenuContent className="min-w-52">
        <ContextMenuItem disabled={unread === 0} onSelect={() => void markRead(folder)}>
          <Icon name="Check" />
          {unread === 0 ? t("folder.allRead") : t("folder.markRead", { count: unread })}
        </ContextMenuItem>
        {projectId !== null ? (
          <ContextMenuItem onSelect={() => navigate.toCompose({ projectId, focusPrompt: true })}>
            <Icon name="MessageSquarePlus" />
            {t("folder.newChat")}
          </ContextMenuItem>
        ) : null}
        {startOptions.length > 1 ? (
          <StartOptionsSubmenu options={startOptions} />
        ) : startIn !== null ? (
          <ContextMenuItem onSelect={() => navigate.toCompose({ ...composeTarget(startIn), focusPrompt: true })}>
            <Icon name="MessageSquarePlus" />
            {t("newChat.in", { name: label(folder) })}
          </ContextMenuItem>
        ) : null}
        {projectId !== null || folder.linkedProjectId !== null ? (
          <ProjectColorSubmenu projectId={projectId ?? folder.linkedProjectId!} />
        ) : null}
        {folder.id.startsWith("section:") ? (
          <ContextMenuItem
            onSelect={() =>
              navigate.toCompose({ ...composeTarget({ sectionId: folder.id.slice("section:".length) }), focusPrompt: true })
            }
          >
            <Icon name="MessageSquarePlus" />
            {t("folder.newChatSection")}
          </ContextMenuItem>
        ) : null}
        <ContextMenuSeparator />
        <ContextMenuItem onSelect={() => pickImage(folder.id, label(folder))}>
          <Icon name="chat-sidebar/camera" />
          {t("image.menu")}
        </ContextMenuItem>
        {imageOf(folder.id) !== null ? (
          <ContextMenuItem onSelect={() => removeImage(folder.id)}>
            <Icon name="Trash2" />
            {t("image.remove")}
          </ContextMenuItem>
        ) : null}
        <ContextMenuItem onSelect={() => openEditor(folder.entryId)}>
          <Icon name="Edit" />
          {t("folders.editOne")}
        </ContextMenuItem>
        <ContextMenuItem onSelect={() => openEditor(null)}>
          <Icon name="SlidersHorizontal" />
          {t("folders.edit")}
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
