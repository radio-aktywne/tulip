import { msg } from "@lingui/core/macro";
import { Text, UnstyledButton } from "@mantine/core";
import { CalendarItem } from "@radio-aktywne/ui";

import type { InstanceItemInput } from "./types";

import { dayjs } from "../../../../../../common/dates/vars/dayjs";
import { useLocalization } from "../../../../../../isomorphic/localization/hooks/use-localization";
import { LocalizedLink } from "../../../../../../isomorphic/routing/components/localized-link";
import { constants } from "../../constants";

export function InstanceItem({ instance, now, ...input }: InstanceItemInput) {
  const { localization } = useLocalization();

  const start = dayjs
    .tz(instance.start, instance.event.timezone)
    .locale(localization.locale)
    .local();
  const end = start.add(dayjs.duration(instance.duration));

  return (
    <UnstyledButton
      component={LocalizedLink}
      display="contents"
      href={
        !instance.event.recurrence
          ? `/events/${instance.event.id}`
          : `/instances/${instance.event.id}/${encodeURIComponent(instance.start)}`
      }
    >
      <CalendarItem
        active={now.isBetween(start, end, null, "[)")}
        color={
          {
            live: "ra-red",
            prerecorded: "ra-blue",
            replay: "ra-blue",
          }[instance.event.type]
        }
        end={end}
        start={start}
        variant={constants.variants[instance.event.type]}
        {...input}
      >
        <Text
          fw="bold"
          lineClamp={end.diff(start, "hours", true) > 1 ? 2 : 1}
          size="sm"
        >
          {instance.event.show?.title ??
            localization.localize(msg({ message: "No show" }))}
        </Text>
      </CalendarItem>
    </UnstyledButton>
  );
}
