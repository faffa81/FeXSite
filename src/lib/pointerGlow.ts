import type { PointerEvent } from "react";

/**
 * Publishes the pointer position as `--mx`/`--my` on the element, so a CSS
 * radial gradient can follow the cursor. Touch is ignored: there is no hover.
 */
export function trackPointer(event: PointerEvent<HTMLElement>): void {
  if (event.pointerType === "touch") {
    return;
  }

  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty(
    "--mx",
    `${event.clientX - rect.left}px`,
  );
  event.currentTarget.style.setProperty(
    "--my",
    `${event.clientY - rect.top}px`,
  );
}
