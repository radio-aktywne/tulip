import { msg } from "@lingui/core/macro";
import { useCallback, useState } from "react";
import { useDeepCompareMemo } from "use-deep-compare";

import type { EditShowWidgetInput, EditShowWidgetSaveInput } from "./types";

import { useNotifications } from "../../../../../../isomorphic/notifications/hooks/use-notifications";
import { EditShowForm } from "./components/edit-show-form";

export function EditShowWidget({ onBack, onSave, show }: EditShowWidgetInput) {
  const [saving, setSaving] = useState(false);

  const { notifications } = useNotifications();

  const initialValues = useDeepCompareMemo(
    () => ({ description: show.description, title: show.title }),
    [show],
  );

  const handleSave = useCallback(
    async (input: EditShowWidgetSaveInput) => {
      if (saving || !onSave) return;

      setSaving(true);

      try {
        return await onSave(input);
      } finally {
        setSaving(false);
      }
    },
    [onSave, saving],
  );

  const handleError = useCallback(() => {
    notifications.error({ message: msg({ message: "Invalid input" }) });
  }, [notifications.error]);

  return (
    <EditShowForm
      initialValues={initialValues}
      onCancel={onBack}
      onError={handleError}
      onSubmit={handleSave}
    />
  );
}
