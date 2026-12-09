import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { Suspense } from "react";

import type { LayoutViewInput } from "../../types";
import type { Schemas } from "./schemas";
import type { Keys } from "./types";

import { ShowsWidget } from "../../../client/core/components/shows-widget";
import { LoadingWidget } from "../../../common/core/components/generic/loading-widget";
import { MainLayout } from "../../../common/core/components/generic/main-layout";
import { Page } from "../../../common/core/components/generic/page";
import { Hydrated } from "../../../isomorphic/generic/components/hydrated";
import { orpcServerSideQueryClient } from "../../../server/orpc/vars/clients";
import { getQueryClient } from "../../../server/query/lib/get-query-client";

export async function MainLayoutView({
  children,
}: LayoutViewInput<typeof Schemas.Path, Keys.Slots>) {
  const { queryClient } = getQueryClient();

  const limit = 10 as const;
  const order = { title: "asc" } as const;

  void queryClient.prefetchQuery(
    orpcServerSideQueryClient.core.shows.list.queryOptions({
      input: { limit: limit, offset: 0, order: order },
    }),
  );

  return (
    <MainLayout>
      <Suspense fallback={<LoadingWidget color="ra-red" />}>
        <Hydrated fallback={<LoadingWidget color="ra-red" />}>
          <Page columns="1fr 3fr">
            <HydrationBoundary state={dehydrate(queryClient)}>
              <ShowsWidget limit={limit} order={order} />
            </HydrationBoundary>
            {children}
          </Page>
        </Hydrated>
      </Suspense>
    </MainLayout>
  );
}
