import type { ErrorViewInput } from "../../../types";

import { ErrorWidget } from "../../../../isomorphic/core/components/generic/error-widget";

export function MainDetailErrorView({ reset }: ErrorViewInput) {
  return <ErrorWidget reset={reset} />;
}
