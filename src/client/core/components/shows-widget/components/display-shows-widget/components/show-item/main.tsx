import { msg } from "@lingui/core/macro";
import {
  ActionIcon,
  Group,
  Table,
  Text,
  Tooltip,
  useMantineTheme,
} from "@mantine/core";
import { useCallback, useState } from "react";
import { TbPencil, TbTrash } from "react-icons/tb";

import type { ShowItemInput } from "./types";

import { useLocalization } from "../../../../../../../../isomorphic/localization/hooks/use-localization";

export function ShowItem({ onDelete, onEdit, show }: ShowItemInput) {
  const [deleting, setDeleting] = useState(false);

  const { localization } = useLocalization();
  const theme = useMantineTheme();

  const handleDelete = useCallback(async () => {
    if (deleting || !onDelete) return;

    setDeleting(true);

    try {
      await onDelete();
    } finally {
      setDeleting(false);
    }
  }, [deleting, onDelete]);

  const editLabel = localization.localize(msg({ message: "Edit" }));
  const deleteLabel = localization.localize(msg({ message: "Delete" }));

  return (
    <Table.Tr>
      <Table.Td>
        <Text fw="bold" inherit={true} lineClamp={1}>
          {show.title}
        </Text>
      </Table.Td>
      <Table.Td>
        <Group gap={0} justify="flex-end" wrap="nowrap">
          <Tooltip label={editLabel}>
            <ActionIcon aria-label={editLabel} onClick={onEdit}>
              <TbPencil />
            </ActionIcon>
          </Tooltip>
          <Tooltip label={deleteLabel}>
            <ActionIcon
              aria-label={deleteLabel}
              color={theme.other.colors.error}
              disabled={deleting}
              onClick={handleDelete}
            >
              <TbTrash />
            </ActionIcon>
          </Tooltip>
        </Group>
      </Table.Td>
    </Table.Tr>
  );
}
