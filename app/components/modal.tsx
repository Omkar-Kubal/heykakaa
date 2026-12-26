"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Close } from "./icons";

/** Full-screen native dialog: the browser traps focus, closes on Escape and returns focus afterwards. */
export function Modal({ label, onClose, children }: { label: string; onClose: () => void; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      element?.close();
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <dialog className="modal" ref={dialog} aria-label={label} onCancel={(event) => { event.preventDefault(); onClose(); }}>
      <button type="button" className="x" onClick={onClose} aria-label="Close"><Close /></button>
      {children}
    </dialog>
  );
}
