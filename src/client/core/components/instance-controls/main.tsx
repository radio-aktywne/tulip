"use client";

import { msg } from "@lingui/core/macro";
import { Button } from "@mantine/core";
import { TbArrowsSplit, TbRepeat } from "react-icons/tb";

import type { InstanceControlsInput } from "./types";

import { HistoryLink } from "../../../../isomorphic/generic/components/history-link";
import { useLocalization } from "../../../../isomorphic/localization/hooks/use-localization";

export function InstanceControls({ event, start }: InstanceControlsInput) {
  const { localization } = useLocalization();

  return (
    <>
      <Button
        actions={[{ type: "pop" }]}
        component={HistoryLink}
        href={`/events/${event}/split?at=${encodeURIComponent(start)}`}
        leftSection={<TbArrowsSplit />}
        variant="outline"
      >
        {localization.localize(msg({ message: "Split event" }))}
      </Button>
      <Button
        actions={[{ type: "pop" }]}
        component={HistoryLink}
        href={`/events/${event}`}
        leftSection={<TbRepeat />}
        variant="outline"
      >
        {localization.localize(msg({ message: "Edit event" }))}
      </Button>
    </>
  );
}
