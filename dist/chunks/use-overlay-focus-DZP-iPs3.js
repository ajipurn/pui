import { useRef as c } from "react";
function s(o, u, r) {
  const n = c(null);
  return {
    onOpenAutoFocus(e) {
      const t = document.activeElement;
      n.current = t instanceof HTMLElement && t !== document.body ? t : null, u?.(e);
    },
    onCloseAutoFocus(e) {
      r?.(e), !e.defaultPrevented && o && n.current?.isConnected && (e.preventDefault(), n.current.focus({ preventScroll: !0 }));
    }
  };
}
export {
  s as u
};
