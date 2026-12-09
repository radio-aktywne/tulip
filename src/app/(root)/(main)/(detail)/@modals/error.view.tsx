import type { ErrorViewInput } from "../../../../types";

import { ModalErrorWidget } from "../../../../../isomorphic/core/components/modal-error-widget";
import { RouteModal } from "../../../../../isomorphic/generic/components/route-modal";

export function ModalsErrorView({ reset }: ErrorViewInput) {
  return (
    <RouteModal fallback="/">
      <ModalErrorWidget reset={reset} />
    </RouteModal>
  );
}
