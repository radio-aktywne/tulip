"use client";

import { msg } from "@lingui/core/macro";
import { EmptyState, Modal, useMantineTheme } from "@mantine/core";
import { Panel } from "@radio-aktywne/ui";

import type { ModalNotFoundWidgetInput } from "./types";

import { useLocalization } from "../../../localization/hooks/use-localization";

export function ModalNotFoundWidget({ message }: ModalNotFoundWidgetInput) {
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
          msg({ message: "This page doesn't exist" }),
        )}
        title={localization.localize(
          message ?? msg({ message: "Page not found" }),
        )}
      />
    </Panel>
  );
}
