import { createTypeahead as o } from "@ui-sdk/core";
import { useMemo as a, useEffect as s } from "react";
function c(r, t = 500) {
  const e = a(() => o(t), [t]);
  return s(() => {
    r || e.reset();
  }, [r, e]), s(() => e.reset, [e]), e;
}
export {
  c as u
};
