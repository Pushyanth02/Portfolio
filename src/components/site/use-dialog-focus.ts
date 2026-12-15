import { useEffect, type RefObject } from "react";

// Close the tab loop in the two custom dialogs. The award viewer uses a
// native dialog, which handles this automatically.
export function useDialogFocus(
  ref: RefObject<HTMLElement | null>,
  open: boolean,
) {
  useEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;
    const trap = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const targets = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          "button:not(:disabled), a[href], input:not(:disabled), textarea, iframe",
        ),
      ).filter((el) => el.tabIndex >= 0 && el.getClientRects().length);
      const first = targets[0],
        last = targets.at(-1);
      if (!first || !last) return;
      if (
        !dialog.contains(document.activeElement) ||
        document.activeElement === (event.shiftKey ? first : last)
      ) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    };
    document.addEventListener("keydown", trap);
    return () => document.removeEventListener("keydown", trap);
  }, [ref, open]);
}
