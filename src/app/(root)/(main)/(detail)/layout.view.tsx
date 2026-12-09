import { Suspense } from "react";

import type { LayoutViewInput } from "../../../types";
import type { Schemas } from "./schemas";
import type { Keys } from "./types";

import { LoadingWidget } from "../../../../common/core/components/generic/loading-widget";

export async function MainDetailLayoutView({
  main,
  modals,
}: LayoutViewInput<typeof Schemas.Path, Keys.Slots>) {
  return (
    <Suspense fallback={<LoadingWidget color="ra-red" />}>
      {main}
      {modals}
    </Suspense>
  );
}
