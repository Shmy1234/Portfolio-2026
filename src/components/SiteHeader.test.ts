import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";
import { setLive } from "@/lib/field-state";
import { SiteHeader } from "./SiteHeader";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("SiteHeader", () => {
  let host: HTMLDivElement | undefined;
  let root: ReturnType<typeof createRoot> | undefined;

  afterEach(() => {
    if (root) act(() => root?.unmount());
    host?.remove();
    root = undefined;
    host = undefined;
    setLive(false);
  });

  it("keeps the header free of display and claim-filter controls", () => {
    setLive(true);
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);

    act(() => root?.render(createElement(SiteHeader)));

    expect(host.querySelectorAll("button")).toHaveLength(0);
  });
});
