import type { ShowsModelsShow } from "../../../../../../common/apis/beaver/types";

export type DisplayShowsWidgetInput = {
  count: number;
  limit: number;
  onCreate?: () => void;
  onDelete?: (id: string) => Promise<unknown>;
  onEdit?: (id: string) => void;
  onPageChange?: (page: number) => void;
  onQueryChange?: (query: string) => void;
  page: number;
  query?: string;
  shows: Omit<ShowsModelsShow, "events">[];
};
