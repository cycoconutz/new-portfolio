import { useEffect, useRef } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), iframe, input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [contenteditable=""], [contenteditable="true"], [tabindex]:not([tabindex="-1"])';

export default function ResumeModal({ open, onClose, resumeHref }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    const dialog = dialogRef.current;
    const backdrop = dialog ? dialog.parentElement : null;
    const host = backdrop ? backdrop.parentElement : null;
    const siblings = host ? Array.from(host.children).filter((el) => el !== backdrop) : [];
    const previousInert = siblings.map((el) => el.inert);
    // Nothing behind the dialog should be reachable by keyboard or assistive tech.
    siblings.forEach((el) => { el.inert = true; });

    document.body.style.overflow = "hidden";
    if (closeRef.current) closeRef.current.focus();

    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !dialog) return;
      const items = Array.from(dialog.querySelectorAll(FOCUSABLE)).filter(
        (el) => el.getClientRects().length > 0
      );
      if (!items.length) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialog.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };
    const onFocusIn = (e) => {
      if (dialog && !dialog.contains(e.target) && closeRef.current) {
        closeRef.current.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocusIn);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocusIn);
      document.body.style.overflow = "";
      siblings.forEach((el, i) => { el.inert = previousInert[i]; });
      if (previous && previous.focus) previous.focus();
    };
  }, [open]);

  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div ref={dialogRef} className="modal" role="dialog" aria-modal="true" aria-label="Résumé preview" onClick={(e) => e.stopPropagation()}>
        <div className="modal-bar">
          <span className="modal-title">john-yates-resume.pdf</span>
          <div className="modal-actions">
            <a href={resumeHref} download="John_Yates_Resume.pdf" className="btn-ghost btn-sm">Download</a>
            <a href={resumeHref} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-sm">Open in new tab</a>
            <button ref={closeRef} type="button" className="btn-ghost btn-sm" onClick={onClose}>Close</button>
          </div>
        </div>
        <iframe src={`${resumeHref}#view=FitH`} title="John Yates résumé" className="modal-frame" />
      </div>
    </div>
  );
}
