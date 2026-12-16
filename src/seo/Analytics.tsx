import { Analytics } from "@vercel/analytics/react";
import { track } from "@vercel/analytics";

const enabled = import.meta.env.PROD && import.meta.env.VITE_ENABLE_VERCEL_ANALYTICS === "true";
const customEvents = enabled && import.meta.env.VITE_ENABLE_VERCEL_CUSTOM_EVENTS === "true";

// Optional, after the site owner enables Analytics in Vercel. Never forward URL
// query parameters containing packaging briefs or other customer input.
export function WebsiteAnalytics() {
  if (!enabled) return null;
  return <Analytics beforeSend={event => {
    const url = new URL(event.url);
    url.search="";
    url.hash="";
    return {...event,url:url.href};
  }} />;
}

export function trackEnquiryAction(name: "Quote enquiry opened" | "Specification PDF downloaded") {
  if (customEvents) track(name);
}
