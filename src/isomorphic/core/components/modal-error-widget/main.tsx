"use client";

import { msg } from "@lingui/core/macro";
import { Button, EmptyState, Modal, useMantineTheme } from "@mantine/core";
import { Panel } from "@radio-aktywne/ui";

import type { ModalErrorWidgetInput } from "./types";

import { useLocalization } from "../../../localization/hooks/use-localization";

export function ModalErrorWidget({ reset }: ModalErrorWidgetInput) {
  const { localization } = useLocalization();
  const theme = useMantineTheme();

  return (
    <Panel
      actions={
        <Modal.CloseButton
          aria-label={localization.localize(msg({ message: "Close" }))}
        />
      }
      color={theme.other.colors.error}
      title={localization.localize(msg({ message: "Error" }))}
    >
      <EmptyState
        description={localization.localize(
          msg({ message: "An unexpected error occurred" }),
        )}
        title={localization.localize(msg({ message: "Something went wrong" }))}
      >
        <EmptyState.Actions>
          <Button onClick={reset} variant="outline">
            {localization.localize(msg({ message: "Retry" }))}
          </Button>
        </EmptyState.Actions>
      </EmptyState>
    </Panel>
  );
}
