"use client";

import type { SetNonNullableDeep, SetRequiredDeep } from "type-fest";

import { msg } from "@lingui/core/macro";
import { Button } from "@mantine/core";
import { Calendar, PageHeader, Panel } from "@radio-aktywne/ui";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { TbPlus } from "react-icons/tb";

import type { CalendarWidgetInput } from "./types";

import { LoadingWidget } from "../../../../common/core/components/generic/loading-widget";
import { dayjs } from "../../../../common/dates/vars/dayjs";
import { useLocalization } from "../../../../isomorphic/localization/hooks/use-localization";
import { LocalizedLink } from "../../../../isomorphic/routing/components/localized-link";
import { useNow } from "../../../generic/hooks/use-now";
import { orpcClientSideQueryClient } from "../../../orpc/vars/clients";
import { Controls } from "./components/controls";
import { InstanceItem } from "./components/instance-item";
import { Legend } from "./components/legend";

export function CalendarWidget({ date }: CalendarWidgetInput) {
  const parsedDate = useMemo(
    () => (date ? dayjs(date, "YYYY-MM-DD") : dayjs()),
    [date],
  );

  const { localization } = useLocalization();
  const { timestamp } = useNow();

  const now = useMemo(
    () => dayjs.unix(timestamp).locale(localization.locale).local(),
    [localization.locale, timestamp],
  );

  const localDate = useMemo(
    () => parsedDate.locale(localization.locale).local(),
    [localization.locale, parsedDate],
  );

  const instancesListInput = useMemo(
    () => ({
      end: localDate
        .startOf("week")
        .add(1, "week")
        .add(1, "week")
        .add(26, "hours")
        .utc()
        .format("YYYY-MM-DDTHH:mm:ss[Z]"),
      include: { event: { include: { show: true } } },
      start: localDate
        .startOf("week")
        .subtract(1, "week")
        .subtract(26, "hours")
        .utc()
        .format("YYYY-MM-DDTHH:mm:ss[Z]"),
    }),
    [localDate],
  );

  const instancesListQuery = useQuery(
    orpcClientSideQueryClient.core.instances.list.queryOptions({
      input: instancesListInput,
    }),
  );

  const instancesList = instancesListQuery.data as SetRequiredDeep<
    SetNonNullableDeep<typeof instancesListQuery.data, "instances.0.event">,
    "instances.0.event.show"
  >;

  return (
    <>
      <PageHeader
        actions={
          <>
            <Controls date={localDate} />
            <Button
              color="ra-red"
              component={LocalizedLink}
              href="/events/new"
              leftSection={<TbPlus />}
            >
              {localization.localize(msg({ message: "Create event" }))}
            </Button>
          </>
        }
        title={localization.localize(msg({ message: "Shows" }))}
      />
      <Panel
        actions={<Legend />}
        color="ra-red"
        title={localization.localize(msg({ message: "Schedule" }))}
      >
        {instancesList ? (
          <Calendar current={localDate} now={now} p="md">
            {instancesList.instances.map((instance) => (
              <InstanceItem
                current={localDate}
                instance={instance}
                key={`${instance.event.id}-${instance.start}`}
                now={now}
              />
            ))}
          </Calendar>
        ) : (
          <LoadingWidget color="ra-red" />
        )}
      </Panel>
    </>
  );
}
