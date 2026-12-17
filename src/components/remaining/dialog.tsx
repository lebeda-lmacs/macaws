"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { FiX } from "react-icons/fi";
import styles from "./pages.module.css";

// Native modal dialogs provide focus containment; cleanup restores the opener
// and the previous scroll state, including during client-side navigation.
export function PageDialog({ label, onClose, children, gallery = false, onKeyDown }: {
  label: string; onClose: () => void; children: ReactNode; gallery?: boolean;
  onKeyDown?: (event: React.KeyboardEvent<HTMLDialogElement>) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element?.close();
      document.body.style.overflow = overflow;
      if (opener?.isConnected) opener.focus();
    };
  }, []);
  return <dialog ref={dialog} aria-label={label} className={`${styles.dialog} ${gallery ? styles.lightbox : styles.contentDialog}`} onCancel={(event) => { event.preventDefault(); onClose(); }} onKeyDown={onKeyDown} onClick={(event) => {
    if (event.target !== event.currentTarget) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose();
  }}>
    <button className={styles.closeDialog} type="button" aria-label="Close popup" onClick={onClose} autoFocus><FiX aria-hidden="true" /></button>
    {children}
  </dialog>;
}
