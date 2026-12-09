import type { NotFoundViewInput } from "../../../../types";

import { ModalNotFoundWidget } from "../../../../../isomorphic/core/components/modal-not-found-widget";
import { RouteModal } from "../../../../../isomorphic/generic/components/route-modal";

export async function ModalsNotFoundView({}: NotFoundViewInput) {
  return (
    <RouteModal fallback="/">
      <ModalNotFoundWidget />
    </RouteModal>
  );
}
