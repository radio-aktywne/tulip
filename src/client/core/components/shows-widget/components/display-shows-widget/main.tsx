import { msg } from "@lingui/core/macro";
import { Button, EmptyState, Group, Pagination, Table } from "@mantine/core";
import { Panel } from "@radio-aktywne/ui";
import { TbPlus } from "react-icons/tb";
import { useDeepCompareMemo } from "use-deep-compare";

import type { DisplayShowsWidgetInput } from "./types";

import { useLocalization } from "../../../../../../isomorphic/localization/hooks/use-localization";
import { SearchFilter } from "./components/search-filter";
import { ShowItem } from "./components/show-item";

export function DisplayShowsWidget({
  count,
  limit,
  onCreate,
  onDelete,
  onEdit,
  onPageChange,
  onQueryChange,
  page,
  query,
  shows,
}: DisplayShowsWidgetInput) {
  const { localization } = useLocalization();

  const showsIds = shows.map((show) => show.id);
  const pages = Math.ceil(count / limit);

  const deleteHandlers = useDeepCompareMemo(
    () => showsIds.map((id) => async () => await onDelete?.(id)),
    [showsIds, onDelete],
  );

  const editHandlers = useDeepCompareMemo(
    () => showsIds.map((id) => () => onEdit?.(id)),
    [showsIds, onEdit],
  );

  return (
    <Panel
      actions={
        <Button leftSection={<TbPlus />} onClick={onCreate} variant="outline">
          {localization.localize(msg({ message: "New" }))}
        </Button>
      }
      color="ra-red"
      footer={
        pages > 1 && (
          <Group justify="center">
            <Pagination onChange={onPageChange} total={pages} value={page} />
          </Group>
        )
      }
      title={localization.localize(msg({ message: `Shows · ${count}` }))}
      tools={<SearchFilter onQueryChange={onQueryChange} query={query} />}
    >
      {count === 0 ? (
        <EmptyState
          description={
            query
              ? localization.localize(
                  msg({ message: "No shows match the search" }),
                )
              : undefined
          }
          title={localization.localize(msg({ message: "No shows" }))}
        />
      ) : (
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>
                {localization.localize(msg({ message: "Title" }))}
              </Table.Th>
              <Table.Th />
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {shows.map((show, index) => (
              <ShowItem
                key={show.id}
                onDelete={deleteHandlers[index]}
                onEdit={editHandlers[index]}
                show={show}
              />
            ))}
          </Table.Tbody>
        </Table>
      )}
    </Panel>
  );
}
