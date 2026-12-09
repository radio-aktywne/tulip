import { msg } from "@lingui/core/macro";
import {
  ColorSwatch,
  getThemeColor,
  Group,
  Text,
  useMantineTheme,
} from "@mantine/core";

import type { LegendInput } from "./types";

import { useLocalization } from "../../../../../../isomorphic/localization/hooks/use-localization";
import { constants } from "../../constants";

export function Legend({}: LegendInput) {
  const { localization } = useLocalization();
  const theme = useMantineTheme();

  return (
    <Group gap="md" wrap="nowrap">
      {constants.types.map((type) => {
        const label = {
          live: msg({ message: "Live" }),
          prerecorded: msg({ message: "Prerecorded" }),
          replay: msg({ message: "Replay" }),
        }[type];
        const color = {
          live: "ra-red",
          prerecorded: "ra-blue",
          replay: "ra-blue",
        }[type];
        const outline = constants.variants[type] === "outline";

        return (
          <Group gap="xs" key={type} wrap="nowrap">
            <ColorSwatch
              c={outline ? color : undefined}
              color={outline ? "transparent" : getThemeColor(color, theme)}
              withShadow={outline}
            />
            <Text variant="meta">{localization.localize(label)}</Text>
          </Group>
        );
      })}
    </Group>
  );
}
