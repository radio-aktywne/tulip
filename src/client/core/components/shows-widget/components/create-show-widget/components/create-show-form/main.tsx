import { msg } from "@lingui/core/macro";
import { Button, Group, Stack, TextInput } from "@mantine/core";
import { Panel } from "@radio-aktywne/ui";

import type { CreateShowFormInput } from "./types";

import { useForm } from "../../../../../../../../isomorphic/core/hooks/use-form";
import { useLocalization } from "../../../../../../../../isomorphic/localization/hooks/use-localization";
import { Schemas } from "./schemas";

export function CreateShowForm({
  initialValues,
  onCancel,
  onError,
  onSubmit,
}: CreateShowFormInput) {
  const { localization } = useLocalization();

  const { form, handleFormSubmit, submitting } = useForm({
    initialValues: initialValues,
    inputSchema: Schemas.Input,
    onError: onError,
    onSubmit: onSubmit,
    outputSchema: Schemas.Output,
  });

  return (
    <Panel
      color="ra-red"
      component="form"
      footer={
        <Group justify="flex-end">
          <Button disabled={submitting} onClick={onCancel} variant="outline">
            {localization.localize(msg({ message: "Cancel" }))}
          </Button>
          <Button loading={submitting} type="submit">
            {localization.localize(msg({ message: "Create" }))}
          </Button>
        </Group>
      }
      onSubmit={handleFormSubmit}
      title={localization.localize(msg({ message: "Create show" }))}
    >
      <Stack p="md">
        <TextInput
          key={form.key("title")}
          label={localization.localize(msg({ message: "Title" }))}
          placeholder={localization.localize(
            msg({ message: "Enter show title" }),
          )}
          required={true}
          {...form.getInputProps("title")}
        />
        <TextInput
          key={form.key("description")}
          label={localization.localize(msg({ message: "Description" }))}
          placeholder={localization.localize(
            msg({ message: "Enter show description" }),
          )}
          required={false}
          {...form.getInputProps("description")}
        />
      </Stack>
    </Panel>
  );
}
