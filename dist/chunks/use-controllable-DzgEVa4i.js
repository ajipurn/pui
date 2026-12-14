import { useState as i, useRef as c } from "react";
function d(r, s, e) {
  const [u, l] = i(s), t = r !== void 0, o = c({ controlled: t, onChange: e });
  o.current = { controlled: t, onChange: e };
  const f = c((n) => {
    o.current.controlled || l(n), o.current.onChange?.(n);
  }).current;
  return [t ? r : u, f];
}
export {
  d as u
};
