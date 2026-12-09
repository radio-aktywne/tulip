import { msg, plural } from "@lingui/core/macro";
import {
  ActionIcon,
  Button,
  Group,
  InputWrapper,
  Modal,
  NumberInput,
  Select,
  SimpleGrid,
  Stack,
  Text,
  Tooltip,
  useMantineTheme,
} from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import { randomId } from "@mantine/hooks";
import { Panel } from "@radio-aktywne/ui";
import { useMemo, useState } from "react";
import { TbPlus, TbTrash, TbX } from "react-icons/tb";

import type { EditEventFormInput } from "./types";

import { useForm } from "../../../../../../isomorphic/core/hooks/use-form";
import { useLocalization } from "../../../../../../isomorphic/localization/hooks/use-localization";
import { Schemas } from "./schemas";

export function EditEventForm({
  deleting,
  event,
  initialValues,
  onDelete,
  onError,
  onSubmit,
}: EditEventFormInput) {
  const [values, setValues] = useState(initialValues);
  const [includeKeys, setIncludeKeys] = useState(
    initialValues.include?.map(() => randomId()) ?? [],
  );

  const timezones = useMemo(() => Intl.supportedValuesOf("timeZone"), []);

  const { localization } = useLocalization();
  const theme = useMantineTheme();

  const removeLabel = localization.localize(msg({ message: "Remove" }));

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
    onSubmit: async (currentValues) => {
      const result = await onSubmit?.(currentValues);

      if (result?.values?.include)
        setIncludeKeys(result.values.include.map(() => randomId()));

      return result;
    },
    onValuesChange: ({ current }) => setValues(current),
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
      title={localization.localize(msg({ message: "Edit event" }))}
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
        <Select
          data={[
            {
              label: localization.localize(msg({ message: "Yes" })),
              value: "yes",
            },
            {
              label: localization.localize(msg({ message: "No" })),
              value: "no",
            },
          ]}
          key={form.key("recurrence.recurring")}
          label={localization.localize(msg({ message: "Recurring" }))}
          placeholder={localization.localize(
            msg({ message: "Select if the event is recurring" }),
          )}
          required={true}
          {...form.getInputProps("recurrence.recurring")}
          onChange={(value) => {
            const values = form.getValues();

            if (value === values.recurrence.recurring) return;

            switch (value) {
              case "no":
                form.setFieldValue("recurrence", { recurring: "no" });
                return;
              case "yes":
                form.setFieldValue("recurrence", {
                  frequency: "daily",
                  interval: 1,
                  recurring: "yes",
                  termination: { ends: "never" },
                });
                return;
            }
          }}
        />
        {values.recurrence.recurring === "yes" && (
          <>
            <InputWrapper
              label={localization.localize(msg({ message: "Repeat every" }))}
              required={true}
            >
              <Group align="start">
                <NumberInput
                  flex={1}
                  inputSize="5"
                  key={form.key("recurrence.interval")}
                  min={1}
                  required={true}
                  {...form.getInputProps("recurrence.interval")}
                />
                <Select
                  data={[
                    {
                      label: localization.localize(
                        msg({
                          message: plural(values.recurrence.interval ?? 1, {
                            one: "day",
                            other: "days",
                          }),
                        }),
                      ),
                      value: "daily",
                    },
                    {
                      label: localization.localize(
                        msg({
                          message: plural(values.recurrence.interval ?? 1, {
                            one: "week",
                            other: "weeks",
                          }),
                        }),
                      ),
                      value: "weekly",
                    },
                    {
                      label: localization.localize(
                        msg({
                          message: plural(values.recurrence.interval ?? 1, {
                            one: "month",
                            other: "months",
                          }),
                        }),
                      ),
                      value: "monthly",
                    },
                    {
                      label: localization.localize(
                        msg({
                          message: plural(values.recurrence.interval ?? 1, {
                            one: "year",
                            other: "years",
                          }),
                        }),
                      ),
                      value: "yearly",
                    },
                  ]}
                  flex={1}
                  key={form.key("recurrence.frequency")}
                  placeholder={localization.localize(
                    msg({ message: "Select frequency" }),
                  )}
                  required={true}
                  {...form.getInputProps("recurrence.frequency")}
                />
              </Group>
            </InputWrapper>
            <InputWrapper
              label={localization.localize(msg({ message: "Ends" }))}
              required={true}
            >
              <Group align="start">
                <Select
                  data={[
                    {
                      label: localization.localize(msg({ message: "Never" })),
                      value: "never",
                    },
                    {
                      label: localization.localize(msg({ message: "On" })),
                      value: "on",
                    },
                    {
                      label: localization.localize(msg({ message: "After" })),
                      value: "after",
                    },
                  ]}
                  flex={1}
                  key={form.key("recurrence.termination.ends")}
                  placeholder={localization.localize(
                    msg({ message: "Select ending condition" }),
                  )}
                  required={true}
                  {...form.getInputProps("recurrence.termination.ends")}
                  onChange={(value) => {
                    const values = form.getValues();

                    if (
                      values.recurrence.recurring === "no" ||
                      value === values.recurrence.termination.ends
                    )
                      return;

                    switch (value) {
                      case "after":
                        form.setFieldValue("recurrence.termination", {
                          ends: "after",
                          times: 1,
                        });
                        return;
                      case "never":
                        form.setFieldValue("recurrence.termination", {
                          ends: "never",
                        });
                        return;
                      case "on":
                        form.setFieldValue("recurrence.termination", {
                          date: null,
                          ends: "on",
                        });
                        return;
                    }
                  }}
                />
                {values.recurrence.termination?.ends === "on" && (
                  <DateTimePicker
                    flex={1}
                    key={form.key("recurrence.termination.date")}
                    placeholder={localization.localize(
                      msg({ message: "Select recurrence end date and time" }),
                    )}
                    required={true}
                    valueFormat="LLL"
                    {...form.getInputProps("recurrence.termination.date")}
                  />
                )}
                {values.recurrence.termination?.ends === "after" && (
                  <Group flex={1} wrap="nowrap">
                    <NumberInput
                      flex={1}
                      inputSize="5"
                      key={form.key("recurrence.termination.times")}
                      min={1}
                      required={true}
                      {...form.getInputProps("recurrence.termination.times")}
                    />
                    <Text>
                      {localization.localize(
                        msg({
                          message: plural(
                            values.recurrence.termination?.times ?? 1,
                            {
                              one: "time",
                              other: "times",
                            },
                          ),
                        }),
                      )}
                    </Text>
                  </Group>
                )}
              </Group>
            </InputWrapper>
          </>
        )}
        <InputWrapper
          label={localization.localize(
            msg({ message: "Additional instances" }),
          )}
          required={false}
        >
          <Stack>
            {values.include?.map((_, index) => (
              <Group align="start" gap="xs" key={includeKeys[index]}>
                <DateTimePicker
                  flex={1}
                  key={form.key(`include.${index}.start`)}
                  placeholder={localization.localize(
                    msg({ message: "Select start date and time" }),
                  )}
                  required={true}
                  valueFormat="LLL"
                  {...form.getInputProps(`include.${index}.start`)}
                />
                <Tooltip label={removeLabel}>
                  <ActionIcon
                    aria-label={removeLabel}
                    onClick={() => {
                      const before = form.getValues();

                      if (before.include && before.include.length > index)
                        form.removeListItem("include", index);

                      const after = form.getValues();

                      if (after.include?.length === 0)
                        form.setFieldValue("include", null);

                      setIncludeKeys((prev) =>
                        prev.filter((_, i) => i !== index),
                      );
                    }}
                  >
                    <TbX />
                  </ActionIcon>
                </Tooltip>
              </Group>
            ))}
            <Button
              disabled={submitting}
              leftSection={<TbPlus />}
              onClick={() => {
                const values = form.getValues();
                const item = { start: null };
                const id = randomId();

                if (values.include) form.insertListItem("include", item);
                else form.setFieldValue("include", [item]);

                setIncludeKeys((prev) => [...prev, id]);
              }}
              variant="outline"
            >
              {localization.localize(msg({ message: "Add instance" }))}
            </Button>
          </Stack>
        </InputWrapper>
        {values.exclude && values.exclude.length > 0 && (
          <InputWrapper
            label={localization.localize(
              msg({ message: "Excluded instances" }),
            )}
            required={false}
          >
            <Stack>
              {values.exclude.map((item, index) => (
                <Group align="start" gap="xs" key={index}>
                  <DateTimePicker
                    disabled={true}
                    flex={1}
                    key={form.key(`exclude.${index}.start`)}
                    placeholder={localization.localize(
                      msg({ message: "Select start date and time" }),
                    )}
                    required={true}
                    valueFormat="LLL"
                    {...form.getInputProps(`exclude.${index}.start`)}
                  />
                  <Tooltip label={removeLabel}>
                    <ActionIcon
                      aria-label={removeLabel}
                      onClick={() => {
                        const before = form.getValues();

                        if (before.exclude && before.exclude.length > index)
                          form.removeListItem("exclude", index);

                        const after = form.getValues();

                        if (after.exclude?.length === 0)
                          form.setFieldValue("exclude", null);
                      }}
                    >
                      <TbX />
                    </ActionIcon>
                  </Tooltip>
                </Group>
              ))}
            </Stack>
          </InputWrapper>
        )}
      </Stack>
    </Panel>
  );
}
