import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useIsMobile } from "../use-mobile";

type MqlListener = (event: MediaQueryListEvent) => void;

function installMatchMedia(matches: boolean): { fire: (next: boolean) => void } {
  const listeners = new Set<MqlListener>();
  const mql = {
    matches,
    media: "",
    onchange: null,
    addEventListener: (_: string, l: MqlListener) => listeners.add(l),
    removeEventListener: (_: string, l: MqlListener) => listeners.delete(l),
    addListener: (l: MqlListener) => listeners.add(l),
    removeListener: (l: MqlListener) => listeners.delete(l),
    dispatchEvent: () => true,
  };
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: vi.fn(() => mql),
  });
  return {
    fire: (next: boolean) => {
      mql.matches = next;
      for (const l of listeners) {
        l({ matches: next } as MediaQueryListEvent);
      }
    },
  };
}

describe("useIsMobile()", () => {
  const originalInnerWidth = window.innerWidth;

  beforeEach(() => {
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      configurable: true,
      value: 1280,
    });
  });

  afterEach(() => {
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      configurable: true,
      value: originalInnerWidth,
    });
  });

  it("returns false on desktop viewports", () => {
    installMatchMedia(false);
    Object.defineProperty(window, "innerWidth", { writable: true, value: 1280 });
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(false);
  });

  it("returns true when viewport width is below the mobile breakpoint", () => {
    installMatchMedia(true);
    Object.defineProperty(window, "innerWidth", { writable: true, value: 500 });
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(true);
  });

  it("reacts to media-query changes", () => {
    const { fire } = installMatchMedia(false);
    Object.defineProperty(window, "innerWidth", { writable: true, value: 1280 });
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(false);

    act(() => {
      Object.defineProperty(window, "innerWidth", { writable: true, value: 480 });
      fire(true);
    });
    expect(result.current).toBe(true);
  });
});
