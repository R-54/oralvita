import { useEffect, useRef, useState } from "react";

import ChatPanel from "../ChatPanel/ChatPanel";
import { ChatIcon, CloseIcon } from "../Icons/Icons";

/** Floating chat button (bottom-right) that opens the assistant panel. */
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  // Close with Escape
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Return focus to the button after the panel closes (not on first render)
  useEffect(() => {
    if (wasOpen.current && !open) buttonRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  return (
    <>
      <ChatPanel open={open} onClose={() => setOpen(false)} />

      {/* On phones the open panel is a full-width sheet with its own close button, so the toggle hides.
          Cream inner border + gold outer ring set it apart from the page's other buttons. */}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? "Cerrar chat" : "Abrir chat"}
        className={`${open ? "hidden sm:flex" : "flex"} fixed right-4 bottom-4 z-40 size-16 items-center justify-center rounded-full border-3 border-surface bg-primary text-on-primary shadow-float ring-2 ring-accent transition hover:scale-105 hover:bg-primary-hover hover:ring-accent-hover focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-focus motion-reduce:transition-none motion-reduce:hover:scale-100 sm:right-6 sm:bottom-6 sm:size-[4.5rem]`}
      >
        {open ? <CloseIcon className="size-7" /> : <ChatIcon className="size-8 sm:size-9" />}
      </button>
    </>
  );
}
