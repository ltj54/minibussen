"use client";

import { type MouseEvent, type ReactNode, useEffect, useRef } from "react";

const dialogId = "kontakt";
const dialogAnker = `#${dialogId}`;

function aapneDialog(event: MouseEvent<HTMLAnchorElement>) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const dialog = document.getElementById(dialogId);
  if (!(dialog instanceof HTMLDialogElement)) return;

  event.preventDefault();
  if (!dialog.open) {
    event.currentTarget.focus({ preventScroll: true });
    dialog.showModal();
  }
}

function fjernAnker() {
  if (window.location.hash === dialogAnker) {
    window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
  }
}

export function ForesporselLenke() {
  return <a href={dialogAnker} aria-haspopup="dialog" onClick={aapneDialog}>Send en forespørsel</a>;
}

export function Foresporselsdialog({ children }: Readonly<{ children: ReactNode }>) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    function aapneFraAnker() {
      const dialog = dialogRef.current;
      if (dialog && !dialog.open && window.location.hash === dialogAnker) dialog.showModal();
    }

    aapneFraAnker();
    window.addEventListener("hashchange", aapneFraAnker);
    return () => window.removeEventListener("hashchange", aapneFraAnker);
  }, []);

  return (
    <dialog ref={dialogRef} id={dialogId} className="request-dialog" aria-labelledby="kontakt-tittel" onClose={fjernAnker}>
      <div className="request-dialog-header">
        <h2 id="kontakt-tittel">Send en forespørsel</h2>
        <button type="button" className="dialog-close" onClick={() => dialogRef.current?.close()}>Lukk</button>
      </div>
      <div className="request-dialog-body">{children}</div>
    </dialog>
  );
}
