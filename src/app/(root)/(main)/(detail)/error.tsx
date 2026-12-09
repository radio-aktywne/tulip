"use client";

import { msg } from "@lingui/core/macro";

import type { ErrorInput, ErrorMetadataUtilityInput } from "../../../types";

import { Metadata } from "../../../../isomorphic/metadata/components/metadata";
import { MainDetailErrorView } from "./error.view";

function getTitle({}: ErrorMetadataUtilityInput = {}) {
  return msg({ message: "Error • Shows" });
}

export default function MainDetailError({ reset }: ErrorInput) {
  return (
    <>
      <Metadata title={getTitle()} />
      <MainDetailErrorView reset={reset} />
    </>
  );
}
