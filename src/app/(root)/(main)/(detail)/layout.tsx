import { connection } from "next/server";

import type { LayoutInput } from "../../../types";
import type { Keys } from "./types";

import { MainDetailLayoutView } from "./layout.view";

export default async function MainDetailLayout({
  children,
  main,
  modals,
}: LayoutInput<Keys.Path, Keys.Slots>) {
  await connection();

  return (
    <MainDetailLayoutView main={main} modals={modals}>
      {children}
    </MainDetailLayoutView>
  );
}
