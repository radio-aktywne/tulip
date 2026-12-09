import { msg } from "@lingui/core/macro";
import { Button, Group, Modal, Select, SimpleGrid, Stack } from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import { Panel } from "@radio-aktywne/ui";
import { useMemo } from "react";

import type { SplitEventFormInput } from "./types";

import { useForm } from "../../../../../../isomorphic/core/hooks/use-form";
import { useLocalization } from "../../../../../../isomorphic/localization/hooks/use-localization";
import { Schemas } from "./schemas";

export function SplitEventForm({
  disabled,
  event,
  initialValues,
  onError,
  onSubmit,
}: SplitEventFormInput) {
  const timezones = useMemo(() => Intl.supportedValuesOf("timeZone"), []);

  const { localization } = useLocalization();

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
    outputSchema: Schemas.Output,
  });

  return (
    <Panel
      actions={
        <Modal.CloseButton
          aria-label={localization.localize(msg({ message: "Close" }))}
        />
      }
      color="ra-red"
      component="form"
      footer={
        <Group justify="flex-end">
          <Button disabled={disabled} loading={submitting} type="submit">
            {localization.localize(msg({ message: "Apply" }))}
          </Button>
        </Group>
      }
      onSubmit={handleFormSubmit}
      title={localization.localize(msg({ message: "Split event" }))}
    >
      <Stack p="md">
        <Select
          data={
            event.show
              ? [
                  {
                    label: event.show.title,
                    value: event.show.id,
                  },
                ]
              : []
          }
          disabled={true}
          label={localization.localize(msg({ message: "Show" }))}
          placeholder={localization.localize(msg({ message: "Select show" }))}
          required={false}
          value={event.show ? event.show.id : undefined}
        />
        <Select
          data={types}
          key={form.key("type")}
          label={localization.localize(msg({ message: "Type" }))}
          placeholder={localization.localize(msg({ message: "Select type" }))}
          required={true}
          {...form.getInputProps("type")}
        />
        <Select
          data={timezones.map((timezone) => ({
            label: timezone,
            value: timezone,
          }))}
          key={form.key("timezone")}
          label={localization.localize(msg({ message: "Timezone" }))}
          placeholder={localization.localize(
            msg({ message: "Select timezone" }),
          )}
          required={true}
          {...form.getInputProps("timezone")}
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
            key={form.key("end")}
            label={localization.localize(msg({ message: "End" }))}
            placeholder={localization.localize(
              msg({ message: "Select end date and time" }),
            )}
            required={true}
            valueFormat="LLL"
            {...form.getInputProps("end")}
          />
        </SimpleGrid>
      </Stack>
    </Panel>
  );
}
