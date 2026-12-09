import { msg } from "@lingui/core/macro";

import type { NotFoundViewInput } from "../../../../../../types";

import { ModalNotFoundWidget } from "../../../../../../../isomorphic/core/components/modal-not-found-widget";
import { RouteModal } from "../../../../../../../isomorphic/generic/components/route-modal";

export async function ModalsEventsIdNotFoundView({}: NotFoundViewInput) {
  return (
    <RouteModal fallback="/">
      <ModalNotFoundWidget message={msg({ message: "Event not found" })} />
    </RouteModal>
  );
}
