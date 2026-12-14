import { bindLayer as o } from "@ui-sdk/core";
import { useRef as m, useLayoutEffect as f } from "react";
function D(r, s, i, e, t) {
  const u = m(i);
  f(() => {
    u.current = i;
  }), f(() => {
    const c = s.current;
    if (!(!r || !c))
      return o(c, {
        contains: (n) => !!(e && ("current" in e ? e.current : e))?.contains(n) || !!(t && n instanceof Element && n.closest(t)),
        onDismiss: (n) => u.current(n === "escape-key")
      });
  }, [r, s, e, t]);
}
export {
  D as u
};
