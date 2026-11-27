import { useEffect } from "react";
import { useReducedMotion } from "framer-motion";

export default function OpenGate({ open, onOpen }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    document.documentElement.classList.toggle("gate-closed", open === false);
    document.body.classList.toggle("gate-closed", open === false);
    return () => {
      document.documentElement.classList.remove("gate-closed");
      document.body.classList.remove("gate-closed");
    };
  }, [open]);

  useEffect(() => {
    if (open !== true) return undefined;
    const timer = window.setTimeout(() => onOpen("gone"), reduce ? 0 : 1300);
    return () => window.clearTimeout(timer);
  }, [open, onOpen, reduce]);

  if (reduce || open === "gone") return null;

  return (
    <div className={open ? "gate is-open" : "gate"}>
      <div className="curtain curtain-left" />
      <div className="curtain curtain-right" />
      <svg className="envelope" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line x1="0" y1="0" x2="50" y2="50" />
        <line x1="100" y1="0" x2="50" y2="50" />
      </svg>
      <div className="gate-blooms">
        <img src="/bottom-flowers.jpg" alt="" />
      </div>
      {open ? null : (
        <button type="button" className="seal" onClick={() => onOpen(true)} aria-label="Tap to open">
          <span className="wax" aria-hidden="true" />
          <span className="initials">A & S</span>
        </button>
      )}
    </div>
  );
}
