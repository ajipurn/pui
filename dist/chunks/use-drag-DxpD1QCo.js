import { bindDrag as o } from "@ui-sdk/core";
import { useRef as a, useLayoutEffect as f } from "react";
function l() {
  const n = a(null);
  return f(() => () => n.current?.(), []), (r, e) => {
    const t = r.currentTarget;
    !(t instanceof HTMLElement) || n.current || (n.current = o(t, r.nativeEvent, {
      cancelOnEscape: !0,
      ...e,
      onEnd(u, c) {
        n.current = null, e.onEnd(u, c);
      }
    }));
  };
}
export {
  l as u
};
