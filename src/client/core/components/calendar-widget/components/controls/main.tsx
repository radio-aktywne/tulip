import { msg } from "@lingui/core/macro";
import { ActionIcon, Button, Group, Text, Tooltip } from "@mantine/core";
import { TbChevronLeft, TbChevronRight } from "react-icons/tb";

import type { ControlsInput } from "./types";

import { useLocalization } from "../../../../../../isomorphic/localization/hooks/use-localization";
import { LocalizedLink } from "../../../../../../isomorphic/routing/components/localized-link";

export function Controls({ date }: ControlsInput) {
  const start = date.local().startOf("week");
  const end = date.local().endOf("week");

  const { localization } = useLocalization();

  const previousLabel = localization.localize(
    msg({ message: "Previous week" }),
  );
  const nextLabel = localization.localize(msg({ message: "Next week" }));

  return (
    <>
      <Group gap="xs" wrap="nowrap">
        <Tooltip label={previousLabel}>
          <ActionIcon
            aria-label={previousLabel}
            component={LocalizedLink}
            href={{
              pathname: "/",
              query: { date: date.subtract(1, "week").format("YYYY-MM-DD") },
            }}
          >
            <TbChevronLeft />
          </ActionIcon>
        </Tooltip>
        <Text fw="bold">
          {start.format("l")} – {end.format("l")}
        </Text>
        <Tooltip label={nextLabel}>
          <ActionIcon
            aria-label={nextLabel}
            component={LocalizedLink}
            href={{
              pathname: "/",
              query: { date: date.add(1, "week").format("YYYY-MM-DD") },
            }}
          >
            <TbChevronRight />
          </ActionIcon>
        </Tooltip>
      </Group>
      <Button component={LocalizedLink} href="/" variant="outline">
        {localization.localize(msg({ message: "Today" }))}
      </Button>
    </>
  );
}
