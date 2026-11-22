"use client";
import { Analytics } from "@vercel/analytics/next";

// Page views only. Admin and login pages are never reported.
export default function SiteAnalytics() {
  return <Analytics beforeSend={(e) => (/\/(admin|login)(\/|$|\?)/.test(e.url) ? null : e)} />;
}
