"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Current year, computed in the browser (keeps the footer fully static). */
export function FooterYear() {
  const year = useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => null);
  return <>{year ?? ""}</>;
}
