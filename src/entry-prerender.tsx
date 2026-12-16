import React from "react";
import { renderToString } from "react-dom/server";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { routeTree } from "./routeTree.gen";
export { pages, pageInfo, structuredData, SITE, NAME, SOCIAL_IMAGE } from "./seo/site";

export async function renderPage(path:string) {
  const router=createRouter({routeTree,history:createMemoryHistory({initialEntries:[path]}),context:{queryClient:new QueryClient()},isServer:true});
  await router.load();
  return renderToString(<RouterProvider router={router}/>);
}
