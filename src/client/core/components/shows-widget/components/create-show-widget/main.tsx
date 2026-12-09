import { msg } from "@lingui/core/macro";
import { useCallback, useState } from "react";

import type {
  CreateShowWidgetCreateInput,
  CreateShowWidgetInput,
} from "./types";

import { useNotifications } from "../../../../../../isomorphic/notifications/hooks/use-notifications";
import { CreateShowForm } from "./components/create-show-form";

export function CreateShowWidget({ onBack, onCreate }: CreateShowWidgetInput) {
  const [creating, setCreating] = useState(false);

  const { notifications } = useNotifications();

  const handleCreate = useCallback(
    async (input: CreateShowWidgetCreateInput) => {
      if (creating || !onCreate) return;

      setCreating(true);

      try {
        return await onCreate(input);
      } finally {
        setCreating(false);
      }
    },
    [onCreate, creating],
  );

  const handleError = useCallback(() => {
    notifications.error({ message: msg({ message: "Invalid input" }) });
  }, [notifications.error]);

  return (
    <CreateShowForm
      onCancel={onBack}
      onError={handleError}
      onSubmit={handleCreate}
    />
  );
}
