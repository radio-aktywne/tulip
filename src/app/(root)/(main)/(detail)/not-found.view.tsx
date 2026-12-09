import type { NotFoundViewInput } from "../../../types";

import { NotFoundWidget } from "../../../../isomorphic/core/components/generic/not-found-widget";

export async function MainDetailNotFoundView({}: NotFoundViewInput) {
  return <NotFoundWidget />;
}
