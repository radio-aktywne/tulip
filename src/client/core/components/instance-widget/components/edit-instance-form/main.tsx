import { msg } from "@lingui/core/macro";
import {
  Button,
  Group,
  Modal,
  Select,
  SimpleGrid,
  Stack,
  useMantineTheme,
} from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import { Panel } from "@radio-aktywne/ui";
import { useState } from "react";
import { TbTrash } from "react-icons/tb";

import type { EditInstanceFormInput } from "./types";

import { dayjs } from "../../../../../../common/dates/vars/dayjs";
import { useForm } from "../../../../../../isomorphic/core/hooks/use-form";
import { useLocalization } from "../../../../../../isomorphic/localization/hooks/use-localization";
import { Schemas } from "./schemas";

export function EditInstanceForm({
  actions,
  deleting,
  initialValues,
  instance,
  onDelete,
  onError,
  onSubmit,
}: EditInstanceFormInput) {
  const [values, setValues] = useState(initialValues);

  const { localization } = useLocalization();
  const theme = useMantineTheme();

  const types = [
    { label: localization.localize(msg({ message: "Live" })), value: "live" },
    {
      label: localization.localize(msg({ message: "Prerecorded" })),
      value: "prerecorded",
    },
    {
      label: localization.localize(msg({ message: "Replay" })),
      value: "replay",
    },
  ];

  const { form, handleFormSubmit, submitting } = useForm({
    initialValues: initialValues,
    inputSchema: Schemas.Input,
    onError: onError,
    onSubmit: onSubmit,
    onValuesChange: ({ current }) => setValues(current),
    outputSchema: Schemas.Output,
  });

  return (
    <Panel
      actions={
        <>
          {actions}
          <Modal.CloseButton
            aria-label={localization.localize(msg({ message: "Close" }))}
          />
        </>
      }
      color="ra-red"
      component="form"
      footer={
        <Group justify="space-between">
          <Button
            color={theme.other.colors.error}
            disabled={submitting}
            leftSection={<TbTrash />}
            loading={deleting}
            onClick={onDelete}
            variant="outline"
          >
            {localization.localize(msg({ message: "Delete" }))}
          </Button>
          <Button disabled={deleting} loading={submitting} type="submit">
            {localization.localize(msg({ message: "Save" }))}
          </Button>
        </Group>
      }
      onSubmit={handleFormSubmit}
      title={localization.localize(msg({ message: "Edit instance" }))}
    >
      <Stack p="md">
        <Select
          data={
            instance.event.show
              ? [
                  {
                    label: instance.event.show.title,
                    value: instance.event.show.id,
                  },
                ]
              : []
          }
          disabled={true}
          label={localization.localize(msg({ message: "Show" }))}
          placeholder={localization.localize(msg({ message: "Select show" }))}
          required={false}
          value={instance.event.show ? instance.event.show.id : undefined}
        />
        <Select
          data={types}
          disabled={true}
          label={localization.localize(msg({ message: "Type" }))}
          placeholder={localization.localize(msg({ message: "Select type" }))}
          required={true}
          value={instance.event.type}
        />
        <SimpleGrid cols={2}>
          <DateTimePicker
            key={form.key("start")}
            label={localization.localize(msg({ message: "Start" }))}
            placeholder={localization.localize(
              msg({ message: "Select start date and time" }),
            )}
            required={true}
            valueFormat="LLL"
            {...form.getInputProps("start")}
          />
          <DateTimePicker
            disabled={true}
            label={localization.localize(msg({ message: "End" }))}
            placeholder={localization.localize(
              msg({ message: "Select end date and time" }),
            )}
            required={true}
            value={dayjs
              .tz(values.start, instance.event.timezone)
              .add(dayjs.duration(instance.event.duration))
              .format("YYYY-MM-DD HH:mm:ss")}
            valueFormat="LLL"
          />
        </SimpleGrid>
      </Stack>
    </Panel>
  );
}
