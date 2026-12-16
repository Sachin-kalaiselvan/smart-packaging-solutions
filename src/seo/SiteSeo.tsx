import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { pageInfo, structuredData } from "./site";

// Static tags are emitted at build time. Update them after in-app navigation too.
export function SiteSeo() {
  const pathname = useRouterState({select: s => s.location.pathname});
  useEffect(() => {
    const p=pageInfo(pathname);
    document.title=p.title;
    for(const [selector,value] of [
      ['meta[name="description"]',p.description],
      ['meta[name="robots"]',p.robots],
      ['meta[property="og:title"]',p.title],
      ['meta[property="og:description"]',p.description],
      ['meta[property="og:url"]',p.url],
      ['meta[name="twitter:title"]',p.title],
      ['meta[name="twitter:description"]',p.description],
    ]) document.head.querySelector(selector)?.setAttribute("content",value);
    document.head.querySelector('link[rel="canonical"]')?.setAttribute("href",p.url);
    const script=document.getElementById("sps-structured-data");
    const schema=structuredData(pathname);
    if(script)script.textContent=JSON.stringify(schema ?? {});
  },[pathname]);
  return null;
}
